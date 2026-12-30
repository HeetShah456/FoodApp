import React, { useContext,useEffect,useRef,useState} from 'react'
import {Link, useLocation, useNavigate} from "react-router-dom"
import { FaGoogle } from "react-icons/fa";
import { FaMicrosoft } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { useForm } from "react-hook-form"
import { AuthContext } from '../contexts/AuthProvider';
import axios from 'axios';
import useAxiosPublic from '../hook/useAxiosPublic';
import useAuth from '../hook/useAuth';

const Modal = ({ openOnMount = false }) => {

    const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email: "" },
  })
    
  const{signUpWithGmail,login }=useAuth();
  const axiosPublic=useAxiosPublic();
  const modalRef = useRef(null);
  useEffect(() => {
    if (openOnMount) {
      modalRef.current?.showModal();
    }
  }, [openOnMount]);
       const location=useLocation();
       const navigate=useNavigate();
       const from=location.state?.from?.pathname || '/'
  const [errorMessage,setErrorMessage]=useState("");
  const onSubmit = (data) => {
    const email = data.email;
    const password = data.password;

    login(email, password)
        .then((result) => {
            const user = result.user;
            const userInfo = {
            name: data.name,
            email: data.email,
                      };
    axiosPublic.post("/users", userInfo).then((response) => {
            console.log("Logged in user:", user);
            alert("Login Successful");
            modalRef.current?.close();
            navigate('/',{replace:true})
            setErrorMessage("");
        });
            
        })
        .catch((error) => {
            console.log("Error code:", error.code);
            console.log("Error message:", error.message);
            setErrorMessage("Provide a correct Email and Password");
        });
        
};

    // login with google 
   const handleRegister = () => {
    signUpWithGmail()
      .then((result) => {
        const user = result.user;
        const userInfo = {
          name: result?.user?.displayName,
          email: result?.user?.email,
        };
        axiosPublic.post("/users", userInfo).then((response) => {
          // console.log(response);
          alert("Signin successful!");
          navigate("/");
        });
      })
      .catch((error) => console.log(error));
  };
   
  return (
   <dialog ref={modalRef} id="my_modal_5" className="modal modal-middle sm:modal-middle">
  <div className="modal-box">
    <div className="modal-action flex flex-col justify-center -mt-4">
      <div className="card-body ">
        <form onSubmit={handleSubmit(onSubmit)}>
          <h1 className='text-lg text-center font-bold'>Please Login</h1>
          <label className="label font-bold">Email</label>
          <input type="email" {...register("email", { required: "Email is required" })} className="input border border-black border-1" placeholder="Email" />
          <label className="label font-bold">Password</label>
          <input type="password" {...register("password", { required: " is required" })} className="input border border-black border-1" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <input type="submit" value="Login" className="btn btn-neutral mt-6 text-center text-4px w-full"/>
        </form>
        {
          errorMessage ? <p className='text-red text-xs'>{errorMessage}</p> :""
        }
        <p className='my-2'>
  Don't have an account?
  <Link
    to="/signup"
    onClick={() => modalRef.current?.close()}
    className='underline text-red font-bold'
  >
    SignUp
  </Link>
</p>
        <button htmlFor="my_modal_5" onClick={()=>{modalRef.current?.close(); navigate('/')}} className='btn btn-sm btn-circle btn-ghost absolute right-2 top-2'>X</button>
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
  </div>
       </dialog>
  )
}

export default Modal
