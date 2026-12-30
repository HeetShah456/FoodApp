const express=require('express');
const router=express.Router();
const menuController=require('../controllers/menuControllers')
//get all menu items
router.get('/',menuController.getAllMenuItems);

// delete  a menu item

router.delete('/:id',menuController.deleteMenuItems);

//post menu items
router.post('/',menuController.postMenuItem);

//get the single menu item
router.get('/:id',menuController.singleMenuItem);

//update single menu item
router.patch('/:id',menuController.updateMenuItem);
module.exports = router;