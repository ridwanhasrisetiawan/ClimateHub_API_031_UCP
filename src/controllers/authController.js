const bcrypt = require("bcryptjs");
const pool = require("../config/db");
const { signToken, generateApiKey, hashApiKey } = require("../utils/auth");

async function register(req,res){
  const {name,email,password}=req.body;
  if(!name||!email||!password) return res.status(400).json({success:false,message:"name, email, password wajib diisi."});
  if(password.length<8) return res.status(400).json({success:false,message:"Password minimal 8 karakter."});
  try{
    const exists=await pool.query("SELECT id FROM users WHERE email=$1",[email.toLowerCase().trim()]);
    if(exists.rows.length) return res.status(409).json({success:false,message:"Email sudah terdaftar."});
    const hash=await bcrypt.hash(password,12);
    const key=generateApiKey();
    const result=await pool.query(`INSERT INTO users(name,email,password_hash,api_key_prefix,api_key_hash) VALUES($1,$2,$3,$4,$5) RETURNING id,name,email,api_key_prefix,api_key_quota,created_at`,[name.trim(),email.toLowerCase().trim(),hash,key.slice(0,13),hashApiKey(key)]);
    res.status(201).json({success:true,message:"Registrasi berhasil. API key dibuat dan hanya ditampilkan sekali.",data:result.rows[0],api_key:key});
  }catch(e){console.error(e);res.status(500).json({success:false,message:"Gagal membuat akun."});}
}
async function login(req,res){
  const {email,password}=req.body;
  if(!email||!password) return res.status(400).json({success:false,message:"email dan password wajib diisi."});
  try{
    const r=await pool.query("SELECT id,name,email,password_hash,api_key_prefix,api_key_active,api_key_quota FROM users WHERE email=$1",[email.toLowerCase().trim()]);
    const u=r.rows[0];
    if(!u||!(await bcrypt.compare(password,u.password_hash))) return res.status(401).json({success:false,message:"Email atau password salah."});
    res.json({success:true,message:"Login berhasil.",token:signToken(u),user:{id:u.id,name:u.name,email:u.email,api_key_prefix:u.api_key_prefix,api_key_active:u.api_key_active,api_key_quota:u.api_key_quota}});
  }catch(e){console.error(e);res.status(500).json({success:false,message:"Gagal login."});}
}
async function regenerateKey(req,res){
  const key=generateApiKey();
  try{const r=await pool.query(`UPDATE users SET api_key_prefix=$1,api_key_hash=$2,api_key_active=TRUE WHERE id=$3 RETURNING id,api_key_prefix,api_key_quota,api_key_active`,[key.slice(0,13),hashApiKey(key),req.user.id]);res.json({success:true,message:"API key berhasil diganti.",api_key:key,data:r.rows[0]});}
  catch(e){console.error(e);res.status(500).json({success:false,message:"Gagal mengganti API key."});}
}
async function revokeKey(req,res){try{const r=await pool.query(`UPDATE users SET api_key_active=FALSE WHERE id=$1 RETURNING id,api_key_prefix,api_key_active`,[req.user.id]);res.json({success:true,message:"API key dinonaktifkan.",data:r.rows[0]});}catch(e){res.status(500).json({success:false,message:"Gagal menonaktifkan API key."});}}
async function profile(req,res){try{const r=await pool.query(`SELECT id,name,email,api_key_prefix,api_key_quota,api_key_active,created_at FROM users WHERE id=$1`,[req.user.id]);res.json({success:true,data:r.rows[0]});}catch(e){res.status(500).json({success:false,message:"Gagal mengambil profil."});}}
module.exports={register,login,regenerateKey,revokeKey,profile};
