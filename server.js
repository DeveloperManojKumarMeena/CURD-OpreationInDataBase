const express = require('express');
const connectToDb = require('./src/db/db')
const NoteModel = require("./src/models/Notes.model")

const app = express();
app.use(express.json())
connectToDb()



// Create Operation In Data Base
app.post('/notes',(req,res)=>{
    const note=req.body
    NoteModel.create(note)

    res.json({
        message:"Note Added Successfully",
        note
    })
})

//Read Operation Api In Data Base
app.get('/notes',async(req,res)=>{
    const note = await NoteModel.find()

    res.json({
        note
    })
})

//Data Update Operation In Data Base
app.patch("/notes/:id",async(req,res)=>{

    const NoteId = req.params.id
    const {Tiltle, Discripstion} = req.body

    await NoteModel.findOneAndUpdate({
        _id:NoteId
    },{
        Tiltle:Tiltle,
        Discripstion:Discripstion
    })


    res.json({
        Message:"Data Updated Successfully"
    })
})

//Data Delete Operation In Data Base
app.delete("/notes/:id",async(req,res)=>{
    const NoteId= req.params.id

   await NoteModel.findByIdAndDelete(
        { _id : NoteId }
    )
    res.json({
        Message:NoteId + " Id Data Deleted Successfully..."
    })
})

app.listen(3000, ()=>{
    console.log("server started on port 3000")
})