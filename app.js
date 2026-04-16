const express = require("express")
const mongoose =  require("mongoose")
const dotenv = require("dotenv")
const fs = require("fs");
const path = require("path")
const  fileRoutes = require("./routes/fileRoutes")
dotenv.config()
const app = express();
// ensure folder exists
const uploadPath = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}
app.use(express.json())
app.use("/api/files", fileRoutes)

// db connection
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("Mongo DB connected"))
.catch((err)=>{console.log(err)})

//server connection
const PORT = process.env.PORT || 500
app.listen(PORT,()=>{console.log(`Server running on port- ${PORT}`)})