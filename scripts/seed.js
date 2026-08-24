require("dotenv").config();
const fs=require("fs");const path=require("path");const bcrypt=require("bcryptjs");
const pool=require("../src/config/db");const {generateApiKey,hashApiKey}=require("../src/utils/auth");
(async()=>{try{
  await pool.query(fs.readFileSync(path.join(__dirname,"../sql/schema.sql"),"utf8"));
  const passwordHash=await bcrypt.hash("Password123!",12); const key="ch_live_demo_climatehub_2026";
  await pool.query(`INSERT INTO users(id,name,email,password_hash,api_key_prefix,api_key_hash,api_key_quota,api_key_active) VALUES(1,$1,$2,$3,$4,$5,1000,TRUE) ON CONFLICT(id) DO UPDATE SET name=EXCLUDED.name,email=EXCLUDED.email,password_hash=EXCLUDED.password_hash,api_key_prefix=EXCLUDED.api_key_prefix,api_key_hash=EXCLUDED.api_key_hash,api_key_quota=1000,api_key_active=TRUE`,["ClimateHub Demo","demo@climatehub.test",passwordHash,key.slice(0,13),hashApiKey(key)]);
  await pool.query("DELETE FROM weather_data");
  await pool.query(fs.readFileSync(path.join(__dirname,"../sql/seed.sql"),"utf8"));
  console.log("Seed selesai: 2 tabel, 1 akun demo, 120 data cuaca.");
  console.log("Login: demo@climatehub.test / Password123!");
  console.log("API Key: ch_live_demo_climatehub_2026");
}catch(e){console.error(e);process.exitCode=1;}finally{await pool.end();}})();
