
import React,{useContext} from 'react'
import {Link, useLocation, useNavigate} from "react-router-dom"
import { FaGoogle } from "react-icons/fa";
import { FaMicrosoft } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { useForm } from "react-hook-form"
import Modal from "./Modal.jsx"
import { AuthContext } from '../contexts/AuthProvider.js';
import axios from 'axios';
import useAxiosPublic from '../hook/useAxiosPublic.jsx';

const Signup = () => {
     const {
        register,
        reset,
        handleSubmit,
        formState: { errors },
      } = useForm({
        defaultValues: { email: "" },
      })
    
       const{createUser,login,updateUserProfile,signUpWithGmail}=useContext(AuthContext);
       const axiosPublic=useAxiosPublic();
       const location=useLocation();
       const navigate=useNavigate();
       const from=location.state?.from?.pathname || '/'

      const onSubmit = (data) => {
    const email = data.email.trim().toLowerCase();
    const password = data.password;
    createUser(email, password)
        .then((result) => {
            const user = result.user;
            console.log("User created:", user);
            updateUserProfile(data.name,data.photoURL).then(()=>{
              const userInfo={
                name : data.name,
                email
              }
              console.log(userInfo);
                axiosPublic.post('/users',userInfo).then((response)=>{
                alert("Account Created");
                navigate('/');
            })
            })
           
            
        })
        .catch((error) => {
            const errorCode=error.code;
            const errorMessage=error.message;
            console.log(errorCode, errorMessage);
        });
          
      }
      
       //signup with google
  const handleRegister = () => {
    signUpWithGmail()
      .then((result) => {
        const user = result.user;
        console.log(user);
        const userInfo = {
          name: result?.user?.displayName,
          email: result?.user?.email,
        };
        axiosPublic.post("/users", userInfo).then((response) => {
          // console.log(response);
          alert("Signin successful!");
          navigate('/',{replace:true});
        });
      })
      .catch((error) => console.log(error));
  };
  return (
    
    <div className="max-w-md bg-white shadow w-full mx-auto  justify-center mt-20 ">
        <div className="modal-action flex flex-col justify-center -mt-4 bg-white  border border-black border-3 ">
          <Link
     to="/"
    className="btn btn-sm btn-circle absolute right-2 top-2"
  >
    ✕
  </Link>
          <div className="card-body ">
            <form onSubmit={handleSubmit(onSubmit)}>
              <h1 className='text-lg text-center font-bold'>Please Signup</h1>
              <label className="label font-bold">Name</label>
              <input type="text" {...register("name", { required: "Name is required" })} className="input border border-black border-1" placeholder="Name" />
              <label className="label font-bold">Email</label>
              <input type="email" {...register("email", { required: "Email is required" })} className="input border border-black border-1" placeholder="Email" />
              <label className="label font-bold">Password</label>
              <input type="password" placeholder="atleast 6 charaters" {...register("password", { required: " is required" })} className="input border border-black border-1"  />
              <div><a className="link link-hover">Forgot password?</a></div>
              <input type="submit" value="Signup" className="btn btn-neutral mt-6 text-center text-4px w-full"/>
    
            </form>
             Already have an account?<button onClick={()=>document.getElementById('my_modal_5').showModal()} className='underline text-white bg-black font-bold btn  rounded-1xl px-6 flex items-center gap-2'>Login</button>
            
           
            <div className='flex flex-row justify-center gap-5'>
               <button className="btn btn-4px btn-circle btn-ghost border border-black hover:text-white border-2" onClick={handleRegister}>
     <FaGoogle />
                </button>
               <button className="btn btn-4px btn-circle btn-ghost border border-black hover:text-white  border-2">
    <FaMicrosoft />
                </button>
               <button className="btn btn-4px btn-circle btn-ghost border border-black hover:text-white  border-2">
      <FaFacebook />
                </button>
            </div>
            
           
          </div>
           
        </div>
        <Modal/>
      </div>
   
  )
}

export default Signup
