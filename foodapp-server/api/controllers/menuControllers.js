const Menu = require("../model/Menu");

const getAllMenuItems=async(req,res)=>{
    try{
        const menus=await Menu.find({});
        res.status(200).json(menus);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
}

//post a new menu item
const postMenuItem=async(req,res)=>{
    const {name,image,recipe,category,price}=req.body;
    try{
       const result=await Menu.create({title : name,image,description:recipe,category,price});
       res.status(200).json(result);
    }
    catch(error){
         res.send(500).json({error:message});
    }
}

// delete an item
 
const deleteMenuItems=async(req,res)=>{
    const menuId=req.params.id;
    try{
        
        const deletedItem=await Menu.findByIdAndDelete(menuId);
        if(!deletedItem)
        {
            
            return res.status(404).json({message:'Menu Item not found'});
        }
        res.status(200).json({message:"Menu item deleted"});
 
    }
    catch{
        res.status(500).json({message : error.message});
    }
}

// to get a single menu item

const singleMenuItem=async(req,res)=>{
    const menuId=req.params.id;
    try{
          const menu=await Menu.findById(menuId); 
          res.status(200).json(menu);
    }
    catch(error)
    {
        res.status(500).json({message : error.message});
    }
}

// update single menu item
const updateMenuItem=async(req,res)=>{
    const menuId=req.params.id;
    const {name,image,recipe,category,price}=req.body;
    try{
       const updatedMenu=await Menu.findByIdAndUpdate(menuId,{
        title : name,image,description: recipe,category,price
       },{new:true,runValidator:true})

       if(!updatedMenu){
             return res.status(404).json({message : 'Menu not found'});
       }
      res.status(200).json(updatedMenu);
    }
       catch(error)
    {
        res.status(500).json({message : error.message});
    }
}

module.exports={
    getAllMenuItems,
    postMenuItem,
    deleteMenuItems,
    singleMenuItem,
    updateMenuItem
}