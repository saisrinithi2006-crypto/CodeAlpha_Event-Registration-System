const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  date: String,
  location: String
});

module.exports = mongoose.model("Event", eventSchema);