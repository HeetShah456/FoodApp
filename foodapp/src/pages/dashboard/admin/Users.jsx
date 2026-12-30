import React from 'react'
import { useQuery } from '@tanstack/react-query';
import {FaTrashAlt, FaUser} from 'react-icons/fa'
import Modal from '../../../Components/Modal';
import Signup from '../../../Components/Signup';
import useAxiosSecure from '../../../hook/useAxiosSecure';

const Users = () => {
  const axiosSecure=useAxiosSecure();
 const {refetch,data:users=[]}=useQuery({
    queryKey : ['users'],
    queryFn: async () => {
     const res = await axiosSecure.get('/users');
     return res.data;
   },
   })

   const handleMakeAdmin=(user)=>{
      axiosSecure.patch(`/users/admin/${user._id}`).then((res)=>{
        alert(`${user.name} is now Admin`);
        refetch();
      })
   } 
  
   const handleDeleteUser=(user)=>{
    axiosSecure.delete(`/users/${user._id}`).then((res)=>{
      alert(`${user.name} is deleted`);
      refetch();
    })
   }
   
  return(
      <div>
         <div> <div className="flex items-center justify-between m-4">
          <h5>All Users</h5>
          <h5>Total users:{users.length}</h5>
        </div>
        {/* table */}
        <div>
          <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
  <table className="table table-zebra md:w-[870px]">
    {/* head */}
    <thead className='bg-red rounded-lg'>
      <tr className='text-bold text-black text-lg'>

        <th>#</th>
        <th>Name</th>
        <th>Email</th>
        <th>Role</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
        {
          users.map((user,index)=>(
            <tr key={index}>
              <th>{index+1}</th>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                {user.role==='admin' ?("Admin") : (<button onClick={()=>handleMakeAdmin(user)}><FaUser/></button>)}
              </td>
              <td><button onClick={()=>handleDeleteUser(user)}className='btn btn-xs bg-white border border-black'><FaTrashAlt/></button></td>
            </tr>
          ))
        }
    </tbody>
  </table>
</div>
        </div>
         </div>
      </div>
  )
}

export default Users
