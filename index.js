const express = require('express');
const mongoose = require('mongoose');
const env =  require('dotenv')
const app  = express();
app.use(express.json())
env.config();

mongoose.connect(
    process.env.MONGO_URL, {useNewUrlParser: true, useUnifiedTopology: true}
)
const db = mongoose.connection;

db.on('error', console.log.bind(console, 'Connetion has an error'));
db.once('open', function (){
    console.log('Mongo db connceted succesfully')
})

const UserSchema = new mongoose.Schema({
    name: String,
    email: String
})
const User = mongoose.model('User', UserSchema)

app.get('/show-details', (req , res) =>{
    res.send('<b>hello<b>');
})


app.post('/add-user', async (req, res) => {
    try{
            const {name, email} = req.body;
             

            if(!name){
                res.status(400).json({
                    message: "Name is required"
                })    
            }
          
            const newUser = new User({name, email});
            await newUser.save();
        res.status(200).json({message: "User Info have been stored successfully", data: newUser})



    }catch(error){
        console.log(error)
              console.log(req.body)
        res.status(500).json({error: "error adding user"})
    }

})


app.listen(5000, () =>{
    console.log('Server is running on port 5000')
})