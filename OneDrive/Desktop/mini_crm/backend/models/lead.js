const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
{
  name:String,
  email:String,
  phone:String,
  source:String,

  status:{
    type:String,
    default:"New"
  },

  notes:String,

  followUpDate:Date
},
{
  timestamps:true
}
);

module.exports =
mongoose.model("Lead",leadSchema);