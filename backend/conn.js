const mongoose = require('mongoose')
const URL = process.env.MONGO_URI

const dns = require("dns");
dns.setServers(["8.8.8.8"]);

mongoose.connect(URL)
  .then(() => {
    console.log("✅ MongoDB Atlas Connected");
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err);
  });
  
mongoose.Promise = global.Promise

const db = mongoose.connection
db.on('error', console.error.bind(console, 'DB ERROR: '))

module.exports = {db, mongoose}