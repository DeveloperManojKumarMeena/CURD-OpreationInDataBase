const mongoose = require('mongoose');

const connectToDb = ()=>{
    mongoose.connect("mongodb+srv://mm74903:kYeyF8qKeqNKD7Tj@cluster0.6smo1k0.mongodb.net/Demo")
    .then(()=>{
        console.log("MongoDb conneted with your Express Server...")
    })
    .catch((err)=>{
        console.log(err)
    })
}

module.exports = connectToDb;