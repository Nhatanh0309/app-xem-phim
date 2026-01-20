const mongoose = require("mongoose");

const LocalMovieSchema = new mongoose.Schema({
  title: String,
  description: String,
  year: Number,
  genres: [String],
  thumbnailUrl: String,
  videoUrl: String,
  country: String,
  type: String,
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model("LocalMovie", LocalMovieSchema);
