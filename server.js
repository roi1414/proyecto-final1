const express=require('express');
const fs=require('fs');
const cors=require('cors');
const app=express();
app.use(cors()); app.use(express.json()); app.use(express.static('public'));
const DB='./data.json';
const read=()=>JSON.parse(fs.readFileSync(DB,'utf8'));
const save=d=>fs.writeFileSync(DB,JSON.stringify(d,null,2));
app.post('/login',(req,res)=>{const{user,password}=req.body; user==='admin'&&password==='1234'?res.json({ok:true}):res.status(401).json({ok:false});});
app.get('/products',(req,res)=>res.json(read()));
app.post('/products',(req,res)=>{let d=read();let{name,price,stock=0,min=5}=req.body; if(!name)return res.status(400).json({msg:'Nombre obligatorio'}); if(price<=0)return res.status(400).json({msg:'Precio inválido'}); let p={id:Date.now(),name,price:+price,stock:+stock,min:+min}; d.push(p); save(d); res.json(p);});
app.put('/products/:id',(req,res)=>{let d=read();let i=d.findIndex(x=>x.id==req.params.id); if(i<0)return res.sendStatus(404); d[i]={...d[i],...req.body}; save(d); res.json(d[i]);});
app.delete('/products/:id',(req,res)=>{let d=read().filter(x=>x.id!=req.params.id); save(d); res.json({ok:true});});
app.get('/search/:q',(req,res)=>res.json(read().filter(x=>x.name.toLowerCase().includes(req.params.q.toLowerCase()))));
app.post('/stock/in/:id',(req,res)=>{let d=read();let p=d.find(x=>x.id==req.params.id); p.stock+=+req.body.qty; save(d); res.json(p);});
app.post('/stock/out/:id',(req,res)=>{let d=read();let p=d.find(x=>x.id==req.params.id); let q=+req.body.qty; if(p.stock-q<0)return res.status(400).json({msg:'Sin stock'}); p.stock-=q; save(d); res.json(p);});
app.get('/alerts',(req,res)=>res.json(read().filter(x=>x.stock<x.min)));
app.get('/report',(req,res)=>{let d=read(); res.json({totalProductos:d.length,productosBajos:d.filter(x=>x.stock<x.min).length,stockTotal:d.reduce((a,b)=>a+b.stock,0)});});
module.exports=app; if(require.main===module){app.listen(3000,()=>console.log('http://localhost:3000'));}