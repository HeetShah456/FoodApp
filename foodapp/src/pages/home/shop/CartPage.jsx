import React, { useContext, useEffect, useState } from 'react'
import { useReducer } from 'react';
import useCart from '../../../hook/useCart'
import {FaTrash} from 'react-icons/fa'
import Swal from 'sweetalert2'
import { AuthContext } from '../../../contexts/AuthProvider'
import { Link } from 'react-router-dom';
const CartPage = () => {
  const [cart,refetch]=useCart();
  const {user}=useContext(AuthContext)
  const [cartItems,setCartItems]=useState([]);
  useEffect(() => {
  setCartItems(cart);
}, [cart]);

  const calculatePrice=(item)=>{
    return item.price*item.quantity;
  }
  //handle increase

  const handleIncrease=async (item)=>{
       await fetch(`http://localhost:3001/carts/${item._id}`,{
        method : 'PUT',
        headers : {
          'Content-type' : "application/json; charset=UTF-8"
        },
        body: JSON.stringify({quantity:item.quantity+1})
       })
       await refetch();
  }
      //handle increase

  const handleDecrease=async (item)=>{
    if(item.quantity>1){
    await fetch(`http://localhost:3001/carts/${item._id}`,{
        method : 'PUT',
        headers : {
          'Content-type' : "application/json; charset=UTF-8"
        },
        body: JSON.stringify({quantity:item.quantity-1})
       })
       await refetch();
  }
    else {
    const response = await fetch(`http://localhost:3001/carts/${item._id}`, {
        method: "DELETE"
    });

    const data = await response.json();

    
    if (response.ok) {
        await refetch();

        Swal.fire({
            title: "Deleted",
            text: "Item has been deleted",
            icon: "success"
        });
    }
}
  }


  //handle delete
  const handleDelete = (item) => {
    console.log(item);
    Swal.fire({
        title: "Are you sure you want to delete?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then(async (result) => {
        if (result.isConfirmed) {
            const res = await fetch(
                `http://localhost:3001/carts/${item._id}`,
                { method: "DELETE" }
            );
           
            if (res.ok) {
                refetch();
                Swal.fire({
                    title: "Deleted",
                    text: "Item has been deleted",
                    icon: "success"
                });
            }
        }
    });
};

  // calculating the total amt 

  const cartSubTotal=cart.reduce((total,item)=>{
    return total+calculatePrice(item);
  },0);

  const orderTotal = cartSubTotal;
  return (
    <div className="section-container">
   <div className='section-container bg-gradient-to-r from-green-500 to-purple-500'>
      <div className='py-16 md:py-20 flex flex-col md:flex-row justify-center items-center gap-10'>

        {/* Left Section */}
        <div className="md:w-1/2 space-y-8 px-4">

          <h2 className='text-5xl md:text-6xl lg:text-7xl font-bold leading-tight'>
            Get the tastiest <span className='text-blue'>Food</span> ever
          </h2>

         

        </div>

     
      </div>
    </div>
       <div>
        {/* table for cart */}
        <div className="overflow-x-auto">
  <table className="table">
    {/* head */}
    <thead className='bg-red text-black font-bold'>
      <tr>
     
        <th>#</th>
        <th>Food</th>
        <th>Item Name</th>
        <th>Qty</th>
        <th>Price</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      {/* row 1 */}
      {cart.map((item,index)=>(
        <tr key={index}>
        <td>{index+1}</td>
        
        <td>
          <div className="flex items-center gap-3">
            <div className="avatar">
              <div className="mask mask-squircle h-12 w-12">
                <img
                  src={item.image}
                  />
              </div>
            </div>
            <div>
             
            </div>
          </div>
        </td>
       <td>{item.name}</td>
       <td>
       <button className='btn btn-xs' onClick={()=>handleDecrease(item)}>-</button>
       <input type="number" className='w-10 mx-2 text-center overflow-hidden appearance-none' value={item.quantity}/>
       <button className='btn btn-xs'  onClick={()=>handleIncrease(item)}>+</button>
       </td>
        <td>{item.quantity}</td>
        <td>{calculatePrice(item)}</td>
        <th>
          <button className="btn btn-ghost  text-black" onClick={()=>handleDelete(item)}><FaTrash/></button>
        </th>
      </tr>
      ))}
    </tbody>
    {/* foot */}
    <tfoot>
      <tr>
        <th></th>
        <th>Name</th>
        <th>Job</th>
        <th>Favorite Color</th>
        <th></th>
      </tr>
    </tfoot>
  </table>
</div>
          {/*customer details*/}
          <div className="my-12 flex flex-col md:flex-row justify-between items-start">
          <div className='md:w-1/2 space-y-3'>
            <h3 className='font-bold'>Customer Details</h3>
            <p>Name:{user?.displayName}</p>
            <p>Email:{user?.email}</p>
            <p>Email:{user?.uid}</p>
          </div>
           <div className='md:w-1/2 space-y-3'>  
           <h3 className='font-bold'>Shopping Details</h3>
            <p>Total Items: <span className='text-red'>{cart.length}</span></p>
            <p>Total Price: <span className='text-red'>{orderTotal}</span></p>
           <Link to="/process-checkout">  <button className='btn bg-red text-white'>Proceed to check out</button></Link>
           </div>
       </div>
       </div>
    </div>
    
  )
}

export default CartPage