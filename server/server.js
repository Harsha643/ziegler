const express=require('express');
const cors=require('cors');
const mongoose=require('mongoose');
const dotenv=require("dotenv")
dotenv.config();
const app=express();
app.use(cors());
app.use(express.json());

const PORT=process.env.PORT || 5000;



app.use('/register',require('./routes/user'));
app.use('/login',require('./routes/user'));

mongoose.connect(process.env.MONGODB_URL,{
    useNewUrlParser:true,
    useUnifiedTopology:true,  
}).then(()=>{
    console.log("MongoDB connected");
}).catch((err)=>console.log(err));

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
}
);

