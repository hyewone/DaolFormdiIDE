const express = require("express");
const cors = require("cors");
const fs = require("node:fs/promises");
const path = require("node:path");
const app = express();
const PORT = process.env.PORT || 3001;
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json({ limit: "10mb" }));
const roots = new Map();
const rootFor = id => roots.get(id);
function resolveInside(root, relative = "") {
  const full = path.resolve(root, relative);
  if (full !== root && !full.startsWith(root + path.sep)) throw new Error("Path is outside workspace");
  return full;
}
app.post("/api/workspaces/open", async (req,res) => {
  try {
    const folder = path.resolve(String(req.body.path || ""));
    if (!(await fs.stat(folder)).isDirectory()) return res.status(400).json({error:"폴더가 아닙니다."});
    const id = "ws-" + Date.now() + "-" + Math.random().toString(36).slice(2,7);
    roots.set(id,folder); res.json({id,name:path.basename(folder),path:folder});
  } catch(e) { res.status(400).json({error:e.message}); }
});
app.get("/api/workspaces/:id/tree", async (req,res) => {
  try {
    const root=rootFor(req.params.id); if(!root)return res.status(404).json({error:"워크스페이스를 열어 주세요."});
    const walk=async(dir,rel="")=>{const entries=await fs.readdir(dir,{withFileTypes:true});const out=[];
      for(const ent of entries.sort((a,b)=>Number(b.isDirectory())-Number(a.isDirectory())||a.name.localeCompare(b.name))){
        if(["node_modules",".git",".DS_Store"].includes(ent.name))continue;
        const p=path.posix.join(rel,ent.name);out.push({name:ent.name,path:p,type:ent.isDirectory()?"directory":"file"});
        if(ent.isDirectory())out.push(...await walk(path.join(dir,ent.name),p));
      }return out;};res.json(await walk(root));
  }catch(e){res.status(500).json({error:e.message});}
});
app.get("/api/workspaces/:id/file",async(req,res)=>{
  try{const root=rootFor(req.params.id);if(!root)return res.status(404).json({error:"워크스페이스를 열어 주세요."});
    const file=resolveInside(root,req.query.path);if(!(await fs.stat(file)).isFile())return res.status(400).json({error:"파일이 아닙니다."});
    res.json({path:req.query.path,content:await fs.readFile(file,"utf8")});
  }catch(e){res.status(400).json({error:e.message});}
});
app.put("/api/workspaces/:id/file",async(req,res)=>{
  try{const root=rootFor(req.params.id);if(!root)return res.status(404).json({error:"워크스페이스를 열어 주세요."});
    const file=resolveInside(root,req.body.path);await fs.writeFile(file,String(req.body.content??""),"utf8");res.json({success:true,path:req.body.path});
  }catch(e){res.status(400).json({error:e.message});}
});
app.post("/api/compare",async(req,res)=>{
  try{const a=path.resolve(String(req.body.a||"")),b=path.resolve(String(req.body.b||""));
    const collect=async(root,rel="")=>{const map=new Map();for(const ent of await fs.readdir(path.join(root,rel),{withFileTypes:true})){
      if(["node_modules",".git",".DS_Store"].includes(ent.name))continue;const p=path.posix.join(rel,ent.name);
      if(ent.isDirectory()){for(const[k,v]of await collect(root,p))map.set(k,v);}else map.set(p,await fs.readFile(path.join(root,p)));
    }return map;};const [left,right]=await Promise.all([collect(a),collect(b)]);
    res.json([...new Set([...left.keys(),...right.keys()])].sort().map(p=>({path:p,status:!left.has(p)?"B_ONLY":!right.has(p)?"A_ONLY":left.get(p).equals(right.get(p))?"SAME":"MODIFIED"})));
  }catch(e){res.status(400).json({error:e.message});}
});
app.listen(PORT,()=>console.log("DaolFormdiIDE API at http://localhost:"+PORT));