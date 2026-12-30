import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { TbBrandBooking } from "react-icons/tb";
import { RiMenuAddFill } from "react-icons/ri";
import { MdManageAccounts } from "react-icons/md";
import { CiLogout } from "react-icons/ci";
import { TbReorder } from "react-icons/tb";
import Modal from '../Components/Modal';
import LoadingSpinner from '../Components/LoadingSpinner';
import useAuth from '../hook/useAuth';
import useAdmin from '../hook/useAdmin';
const sharedLinks=(
    <>
    <li className='mt-3'>
        <Link to='/dashboard'>
        <MdOutlineSpaceDashboard/>Dashboard
        </Link>
    </li>
    
    <li className='mt-3'>
        <Link to='/menu'>
       <RiMenuAddFill />Menu
        </Link>
    </li>
    <li className='mt-3'>
        <Link to='/menu'>
       <TbReorder />Order Tracking
        </Link>
    </li>
    </>
)
const DashboardLayout = () => {
  const {loading}=useAuth();
  const [isAdmin,isAdminLoading]=useAdmin();
  if (loading || isAdminLoading) {
    return <LoadingSpinner />;
  }

  return (
     <div>
        {
          isAdmin ? (<div> 
             <div className="drawer lg:drawer-open">
  <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
  <div className="drawer-content flex flex-col sm:items-start  sm:justify-start my-2">
    {/* Page content here */}
    <div className='flex flex-col items-center sm:items-center sm:justify-center'> 
        <label htmlFor="my-drawer-3" className="btn drawer-button lg:hidden">
      Open drawer
    </label>
    <button className='btn rounded-full px-6 flex items-center gap-2 bg-green text-black sm-hidden'>
      <CiLogout />
  Logout 
    </button>
    </div>
   <div className='mt-5 md:mt-2 mx-4'>
     <Outlet/>
   </div>
  </div>
  <div className="drawer-side">
    <label htmlFor="my-drawer-3" aria-label="close sidebar" className="drawer-overlay"></label>
    <ul className="menu p-4 w-80 min-h-full bg-base-200 text-base-content">
      {/* Sidebar content here */}
      <li className='text-bold text-lg'><Link to='/dashboard' className='flex justify-start mb-3'><div className=' badge badge-primary text-lg'>ADMIN</div></Link></li>
      <hr/><hr /><hr />
      <li className='text-bold text-lg'><Link to='/dashboard'><MdOutlineSpaceDashboard />Dashboard</Link></li>
      <li className='text-bold text-lg'><Link to='/dashboard/users'><FaUser />Users</Link></li>
      <li className='text-bold text-lg'><Link to='/dashboard/users'><TbBrandBooking />Manage Bookings</Link></li>
      <li className='text-bold text-lg'><Link to='/dashboard/add-menu'><RiMenuAddFill />Add Menu</Link></li>
      <li className='text-bold text-lg'><Link to='/dashboard/manage-items'><MdManageAccounts />Manage Items</Link></li>
      {/* shared links*/}
        {sharedLinks}
    </ul>
  </div>
</div>
          </div>) : (<Modal openOnMount/>)
        }
     </div>
  )
}

export default DashboardLayout
