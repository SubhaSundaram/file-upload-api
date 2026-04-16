const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema({
    originalName: String,
    fileName: String,
    filePath: String,
    mimeType: String,
    size: Number,
    createdAt: {
    type: Date,
    default: Date.now,
  }
})

module.exports = mongoose.model("File", fileSchema)