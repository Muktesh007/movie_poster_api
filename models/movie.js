const mongoose = require("mongoose")

const movieSchema = new mongoose.Schema({
  title: {
    type: String
  },
  director: {
    type: String
  },
  hero: {
    type: String
  },
  genre: {
    type: String
  },
  poster: {
    type: String
  }
})

module.exports = mongoose.model("Movie", movieSchema)