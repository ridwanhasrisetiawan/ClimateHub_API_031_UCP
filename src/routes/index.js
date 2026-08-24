const express=require("express");const router=express.Router();
const auth=require("../controllers/authController");const weather=require("../controllers/weatherController");
const jwt=require("../middleware/jwt");const apiKey=require("../middleware/apiKey");
router.get("/",(req,res)=>res.json({service:"ClimateHub API",version:"2.0.0",description:"SaaS penyedia data cuaca untuk aplikasi pihak ketiga.",authentication:{jwt:"Untuk akun/dashboard",api_key:"Untuk mengakses data cuaca"},endpoints:{register:"POST /api/v1/auth/register",login:"POST /api/v1/auth/login",profile:"GET /api/v1/profile",regenerate_key:"POST /api/v1/auth/regenerate-key",revoke_key:"POST /api/v1/auth/revoke-key",weather:"GET /api/v1/weather",cities:"GET /api/v1/cities",summary:"GET /api/v1/weather/summary"}}));
router.post("/auth/register",auth.register);router.post("/auth/login",auth.login);router.get("/profile",jwt,auth.profile);router.post("/auth/regenerate-key",jwt,auth.regenerateKey);router.post("/auth/revoke-key",jwt,auth.revokeKey);
router.get("/weather",apiKey,weather.getWeather);router.get("/cities",apiKey,weather.getCities);router.get("/weather/summary",apiKey,weather.getSummary);
module.exports=router;
