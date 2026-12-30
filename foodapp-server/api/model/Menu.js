const mongoose=require('mongoose');
const {Schema} = mongoose;


//create schema object for menu items
const menuSchema=new Schema({
    title:{
        type:String,
        trim:true,
        requiref:true,
        minlength:3
    },
    description : String,
    image :  String,
    category : String,
    price : Number,
    
});

// creating a model
const Menu=mongoose.model('Menu',menuSchema);
module.exports=Menu;
