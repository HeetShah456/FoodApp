const mongoose=require('mongoose');
const {Schema}=mongoose;


const cartSchema=new Schema({
    menuItemId : String,
    name : {
        type : String,
        required:true,
        trim: true,
        minlength : 3, 
    },

    recipe : String,
    image : String,
    category : String,
    price : Number,
    quantity : Number,
    email : {
        type : String ,
        required : true,
        
    }  
})

const Carts=mongoose.model('cart',cartSchema);

module.exports=Carts;