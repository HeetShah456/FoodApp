import React, { useContext } from 'react'
import { useForm } from "react-hook-form"
import { AuthContext } from '../../contexts/AuthProvider'
import { useLocation, useNavigate } from 'react-router-dom';
const UpdateProfile = () => {
  const {updateUserProfile}=useContext(AuthContext);
   const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email: "" },
  })
   const location=useLocation();
   const navigate=useNavigate();
   const from=location.state?.from?.pathname || "/";
   const onSubmit = (data) => {
    const name=data.name;
    const photo=data.photoURL
    updateUserProfile(name,photo).then(()=>{
       navigate(from,{replace:true})
    }).catch((error)=>{

    })
   }
  return (
    <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="text-center lg:text-left">
      <h1 className="text-5xl font-bold">Update Profile</h1>
      <p className="py-6">
        You can update or modify your profile anytime , feel free to visit this website !
        <br /><span className='font-bold text-red'>Make sure you remember the details</span>
      </p>
    </div>
    <div className="card bg-base-100 w-full max-w-lg shrink-0 border border-black border-2 shadow-2xl">
      <div className="card-body">
        <form  onSubmit={handleSubmit(onSubmit)}>
          <label className="label">Name</label>
          <input type="text" className="input border border-black border-2 " placeholder="name" required {...register("name")}/>
          <label className="label">Upload Photo</label>
          <input type="text" className="input border border-black border-2 " placeholder="photoURL" required {...register("photoURL")}/>
          <br />
          <button className="btn btn-primary mt-4 text-white">Login</button>
        </form>
      </div>
    </div>
  </div>
</div>
  )
}

export default UpdateProfile
