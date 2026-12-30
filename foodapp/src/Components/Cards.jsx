
import React, { useContext, useState } from 'react'
import {Link, useLocation, useNavigate} from "react-router-dom"
import {FaHeart} from "react-icons/fa"
import { AuthContext } from '../contexts/AuthProvider';
import Swal from 'sweetalert2'
import 'sweetalert2/themes/bootstrap-5.css'
import useCart from '../hook/useCart';


const simpleNextArrow=(props)=>{
  const {className,style,onClick}=props;
  return(
    <div className={className} style={{...style,display:"block",background:"red"}}
     onClick={onClick}>Next</div>    
  )
}


const simplePrevArrow=(props)=>{
  const {className,style,onClick}=props;
  return(
    <div className={className} style={{...style,display:"block",background:"green"}}
     onClick={onClick}>Prev</div>
    
  )
}
const showSuccessAlert = (data) => {
   console.log(data)

    return (
      <div role="alert" className="alert alert-success">
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
  <span>Your purchase has been confirmed!</span>
</div>
    );
};
const Cards = ({ item }) => {
    const [isHeartFilled, setHeartFilled] = useState(false);
    const user=useContext(AuthContext).user;
   const [cart, refetch] = useCart();
    const navigate=useNavigate();
    const location=useLocation();
const swalWithBootstrapButtons = Swal.mixin({
  customClass: {
    confirmButton: "btn btn-success",
    cancelButton: "btn btn-danger"
  },
  buttonsStyling: false
});
const handleHeartClick = () => {
    setHeartFilled(prev => !prev);
};
  const handleAddToCart=(item)=>{
   
   if(user && user?.email)  
   {
    
    const cartItem={category : item.category,menuItem:item.id,name:item.title,quantity:1,image:item.image,price:item.price,email:user.email,recipe:item.description}
    fetch('http://localhost:3001/carts',{
    method:"POST",
    headers:{
      'content-type' : 'application/json'
    },
    body : JSON.stringify(cartItem)
   }).then((res)=>res.json()).then((data)=>{
      
      if(data._id)
      {
        refetch();
        Swal.fire({title:"Item Added",theme:'dark'});
      }
      else  Swal.fire({title:"Item already in the cart",theme:'dark'});
   })
  }
  
else {
    swalWithBootstrapButtons.fire({
        title: "Are you sure?",
        text: "You need to login before adding items to cart.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Go to Signup",
        cancelButtonText: "No, cancel!",
        reverseButtons: true
    }).then((result) => {

        if (result.isConfirmed) {
            navigate('/signup', {
                state: { from: location }
            });
        }
        else if (result.dismiss === Swal.DismissReason.cancel) {
            swalWithBootstrapButtons.fire({
                title: "Cancelled",
                text: "You can continue browsing!",
                icon: "error"
            });
        }

    });
}

  
}
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
       <div
  className={`absolute right-3 top-3 z-10 cursor-pointer bg-secondary rounded-full p-3 ${
    isHeartFilled ? "text-rose-500" : "text-white"
  }`}
  onClick={handleHeartClick}
>
  <FaHeart className="h-5 w-5" />
</div>
        <Link to={`/menu/${item._id}`}>
      <figure>
       <img
  src={item.image || "/images/home/category/img2.png"}
  alt={item.title}
  onError={(e) => {
    e.target.onerror = null;
    e.target.src = "/images/home/category/img2.png";
  }}
  className="h-52 w-full object-cover hover:scale-105 transitioin-all duration-200 md:h-50"
/>
      </figure>
</Link>
      <div className="card-body">
        <h2 className="card-title">{item.title}</h2>
        <Link to={`/menu/${item._id}`}></Link>
        <p>{item.description}</p>

        <div className="card-actions justify-between items-center mt-2">
          <h5 className="font-semibold">
            <span className="text-sm text-red">$</span>
            {item.price}
          </h5>

          <button className="btn text-white bg-blue" onClick={()=>handleAddToCart(item)}>
            Buy Now
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cards
