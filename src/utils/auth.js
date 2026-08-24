const crypto = require("crypto");
const jwt = require("jsonwebtoken");
function signToken(user) { return jwt.sign({ id: user.id, email: user.email, name: user.name }, process.env.JWT_SECRET, { expiresIn: "2h" }); }
function generateApiKey() { return `ch_live_${crypto.randomBytes(24).toString("hex")}`; }
function hashApiKey(key) { return crypto.createHash("sha256").update(key).digest("hex"); }
module.exports = { signToken, generateApiKey, hashApiKey };
