require("dotenv").config();
const app = require("./src/app");
const PORT = process.env.PORT || 3000;
if (require.main === module) app.listen(PORT, () => console.log(`ClimateHub API berjalan di http://localhost:${PORT}`));
module.exports = app;
