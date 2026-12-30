import React, { useContext, useEffect, useState } from 'react'
import { FaRegUser } from 'react-icons/fa'
import { AuthContext } from '../contexts/AuthProvider'
import {Link} from 'react-router-dom'
const Profile = ({ user }) => {
  
  const {logout}=useContext(AuthContext);
  const photoURL = user?.photoURL
  const [photoError, setPhotoError] = useState(false)

  const handleLogout=()=>{
    logout().then((result)=>{
      alert("Logout Sucessful");
    })
  }
  useEffect(() => {
    setPhotoError(false)
  }, [photoURL])

  const fallback = user?.displayName?.trim()?.[0]?.toUpperCase() || <FaRegUser aria-hidden="true" />

  return (
    <div className="drawer drawer-end z-index-1">
      <input id="my-drawer-5" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content">
        <label htmlFor="my-drawer-5" className="drawer-button btn btn-ghost btn-circle">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
            <div className="w-10 rounded-full">
              {photoURL && !photoError ? (
                <img
                  alt={`${user?.displayName || 'Profile'} photo`}
                  src={photoURL}
                  onError={() => setPhotoError(true)}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-base-300">
                  {fallback}
                </div>
              )}
            </div>
          </div>
        </label>
      </div>
      <div className="drawer-side">
        <label htmlFor="my-drawer-5" aria-label="close sidebar" className="drawer-overlay"></label>
        <ul className="menu bg-base-200 min-h-full w-80 p-4">
          <li><a href="/update-profile">Profile</a></li>
          <li><a>Orders</a></li>
          
          <li><a href="/dashboard">Dashboard</a></li>
          <li><a>Settings</a></li>
          <li><a onClick={handleLogout}>Logout</a></li>
        </ul>
      </div>
    </div>
  )
}

export default Profile
