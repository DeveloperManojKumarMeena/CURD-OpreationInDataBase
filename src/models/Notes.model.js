const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    Tiltle:String,
    Discripstion:String
})

const NoteModel= mongoose.model("Nodel",UserSchema)

module.exports = NoteModel;