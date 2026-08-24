const pool = require("../config/db");
const { hashApiKey } = require("../utils/auth");
module.exports = async function requireApiKey(req, res, next) {
  const raw = req.headers["x-api-key"] || req.query.api_key;
  if (!raw) return res.status(401).json({ success:false, message:"x-api-key wajib disertakan." });
  try {
    const result = await pool.query(`SELECT id, name, email, api_key_quota, api_key_active FROM users WHERE api_key_hash = $1`, [hashApiKey(raw)]);
    const user = result.rows[0];
    if (!user || !user.api_key_active) return res.status(401).json({ success:false, message:"API key tidak valid atau tidak aktif." });
    req.apiUser = user;
    next();
  } catch (e) { console.error(e); res.status(500).json({ success:false, message:"Gagal memvalidasi API key." }); }
};
