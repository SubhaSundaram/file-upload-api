const express = require("express");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const mime = require("mime");
const {v4:uuidv4} = require("uuid");
const File = require("../models/file");
const router = express.Router();

const allowedTypes = ["image/jpeg","image/jpg","image/png","application/pdf","application/octet-stream"];
const allowedExtensions = [".jpg", ".jpeg", ".png", ".pdf"];
const uploadPath = path.join(__dirname, "..", "uploads");
const storage = multer.diskStorage({
    destination:((req,file,cb)=>{
        cb(null,uploadPath)
    }),
    fileName:((req,file,cb)=>{
        let uniqueName = uuidv4()+path.extname(file.originalName)
        cb(null,uniqueName)
    })
})
const fileFilter = (req, file, cb)=>{  
    console.log("Uploaded MIME type:", file.mimetype);
    if (
  allowedTypes.includes(file.mimetype) &&
  allowedExtensions.includes(path.extname(file.originalname).toLowerCase())
){
        cb(null,true)
    } else{
        cb(new Error("Invalid File type"), false)
    }
}
const upload = multer({storage, fileFilter})
router.post("/upload",upload.single("file"),async(req,res)=>{
    try{
 const file = req.file;
    const newFile = new File({
        orginalName: file.originalname,
        fileName: file.filename,
        filePath: file.path,
        mimeType: file.mimetype,
        size: file.size
    })
    await newFile.save();
    res.json({
        message:"File uploaded successfully",
        data: newFile
    })
    } catch(err) {
        res.status(500).json({error: err.message})
    }
})
router.get("/download/:id",async(req,res)=>{
    try{
 const file = await File.findById(req.params.id);
    if(!file) res.status(404).json({error:"File not found"})
    res.download(file.filePath,file.originalName)
res.json({message:"File downloaded successfully"})
    } catch(err) {
        res.status(500).json({error:err.message})
    }
})

router.delete("/delete/:id", async(req,res)=>{
    try{
const file =await File.findById(req.params.id);
     if(!file) res.status(404).json({error:"File not found"})
        //unsync file from fs
    fs.unlinkSync(file.filePath);
    //delete from db
    
     await File.findByIdAndDelete(req.params.id);
    res.json({message:"File deleted successfully"})
    } catch(err) {
        res.status(500).json({error: err.message})
    }
})

module.exports =  router