const express=require("express");const routes=require("./routes");
const app=express();app.use(express.json());app.use((req,res,next)=>{res.setHeader("X-Powered-By","ClimateHub");next();});
app.get("/health",(req,res)=>res.json({success:true,service:"ClimateHub API",status:"healthy",timestamp:new Date().toISOString()}));
app.use("/api/v1",routes);app.use((req,res)=>res.status(404).json({success:false,message:"Endpoint tidak ditemukan."}));
module.exports=app;
