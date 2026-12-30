// get carts according to email id

const Carts = require("../model/Cart");

const getCartByEmail=async(req,res)=>{
    try{
         const email=req.query.email;
         const query={email:email};
         const result=await Carts.find(query).exec();
         res.status(200).json(result);
    }

    catch(error){
        res.status(500).json({message : error.message})
    }
}

const addToCart=async(req,res)=>{
    const {menuItem,name,category,price,image,email,recipe,quantity}=req.body;

    try{
        const existingCartItem=await Carts.findOne({menuItemId:menuItem});
       
        if(existingCartItem)
        {
            return res.status(400).json({message : 'Product alrady exist in the cart'});
        }
        const cartItem=await Carts.create({
            menuItemId:menuItem,name,category,price,image,email,recipe,quantity
        })
        
        res.status(201).json(cartItem);
    }

    catch(error)
    {
        res.status(500).json({message : error.message});
    }
   
}


    //deleting a cart item

    const deleteCart=async(req,res)=>{
        const cartId=req.params.id;
        try{
            const deletedCart=await Carts.findByIdAndDelete(cartId);
            if(!deletedCart)
            {
                return res.status(401).json({message:'Cart Item Not Found'});
            }
            return res.status(200).json({message:"Cart item deleted successfully"});
        }
        catch(error)
        {
           res.status(500).json({message:error.message});
        }
    }

   //update cart
   const updateCart=async(req,res)=>{
    const cartId=req.params.id;
    const {menuItemId,name,recipe,image,price,quantity,email}=req.body;
    try{
       const updatedCart=await Carts.findByIdAndUpdate(cartId,{
        menuItemId,name,recipe,image,price,quantity,email
       },{new:true,runValidators:true})
      
       if(!updatedCart)
       {
        return res.status(404).json({message:'Cart item not found'});
       }
       return res.status(200).json(updatedCart);
    }
    catch(error)
    {
        res.status(500).json({message:error.message});
    }
   }

   //get a single cart
   const getSingleCart=async(req,res)=>{
    const cartId=req.params.id;
    try{
       const cartItem=await Carts.findById(cartId);
         res.status(200).json(cartItem);
    }
    catch(error)
    {
      res.status(500).json({message:error.message});
    }
   }
module.exports={
    getCartByEmail,
    addToCart,
    deleteCart,
    updateCart,
    getSingleCart
}