const mongoose=require('mongoose');
const {Schema}=mongoose;

//schema model
const userSchema=new Schema({
    name:String,
    email:{
        type : String,
        trim : true,
        lowercase : true,
        minLength : 3
    },
    photoUrl : String,
    role : {
        type : String ,
        enum : ['user','admin'],
        default : 'user'
    }
})


const User=mongoose.model('User',userSchema);

module.exports=User;