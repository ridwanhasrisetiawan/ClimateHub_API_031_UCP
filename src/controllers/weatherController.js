const pool=require("../config/db");
async function getWeather(req,res){
  const {city,condition,date_from,date_to,min_temp,max_temp,page=1,limit=20}=req.query;
  const p=Math.max(parseInt(page)||1,1), l=Math.min(Math.max(parseInt(limit)||20,1),100), offset=(p-1)*l;
  const values=[], where=[];
  if(city){values.push(`%${city}%`);where.push(`(city ILIKE $${values.length} OR country ILIKE $${values.length})`);}
  if(condition){values.push(condition);where.push(`condition=$${values.length}`);}
  if(date_from){values.push(date_from);where.push(`observed_at::date >= $${values.length}`);}
  if(date_to){values.push(date_to);where.push(`observed_at::date <= $${values.length}`);}
  if(min_temp!==undefined){values.push(Number(min_temp));where.push(`temperature_c >= $${values.length}`);}
  if(max_temp!==undefined){values.push(Number(max_temp));where.push(`temperature_c <= $${values.length}`);}
  const filter=where.length?`WHERE ${where.join(" AND ")}`:"";
  try{
    const count=await pool.query(`SELECT COUNT(*)::int total FROM weather_data ${filter}`,values);
    const dv=[...values,l,offset];
    const data=await pool.query(`SELECT id,city,country,region,latitude,longitude,timezone,elevation_m,observed_at,temperature_c,feels_like_c,humidity_pct,pressure_hpa,wind_speed_kmh,wind_direction_deg,precipitation_mm,cloud_cover_pct,uv_index,visibility_km,condition,air_quality_index,dew_point_c,description FROM weather_data ${filter} ORDER BY observed_at DESC,city ASC LIMIT $${dv.length-1} OFFSET $${dv.length}`,dv);
    res.json({success:true,service:"ClimateHub API",meta:{page:p,limit:l,total:count.rows[0].total,total_pages:Math.ceil(count.rows[0].total/l)},data:data.rows});
  }catch(e){console.error(e);res.status(500).json({success:false,message:"Gagal mengambil data cuaca."});}
}
async function getCities(req,res){try{const r=await pool.query(`SELECT city,country,region,COUNT(*)::int observations,MIN(temperature_c) min_temp,MAX(temperature_c) max_temp FROM weather_data GROUP BY city,country,region ORDER BY city`);res.json({success:true,data:r.rows});}catch(e){res.status(500).json({success:false,message:"Gagal mengambil daftar kota."});}}
async function getSummary(req,res){try{const r=await pool.query(`SELECT COUNT(*)::int total_records,COUNT(DISTINCT city)::int total_cities,ROUND(AVG(temperature_c),2) avg_temperature,ROUND(AVG(humidity_pct),2) avg_humidity,ROUND(AVG(wind_speed_kmh),2) avg_wind_speed,ROUND(AVG(air_quality_index),2) avg_aqi FROM weather_data`);res.json({success:true,data:r.rows[0]});}catch(e){res.status(500).json({success:false,message:"Gagal mengambil ringkasan."});}}
module.exports={getWeather,getCities,getSummary};
