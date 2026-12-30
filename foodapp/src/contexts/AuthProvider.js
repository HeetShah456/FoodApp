import React,{createContext,useEffect,useState}from 'react'
import {GoogleAuthProvider, onAuthStateChanged,createUserWithEmailAndPassword,getAuth, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile} from 'firebase/auth'
import app from "../firebase/firebase.config";
import axios from 'axios'
export const AuthContext=createContext();
const auth= getAuth(app);
const googleProvider = new GoogleAuthProvider();
const AuthProvider = ({children}) => {
    const[user,setUser]=useState(null)
    const [loading,setLoading]=useState(true);
     //create an account
     const  createUser=(email,password)=>
     {
        return createUserWithEmailAndPassword(auth, email, password);
     }
     
      //sign up with gmail
      const signUpWithGmail=()=>{
        setLoading(true);
        return signInWithPopup(auth, googleProvider)
      }

      // login 
      const login=(email,password)=>{
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
      }

      //signout
      const logout=()=>{
       
        return signOut(auth);
      }
      //update
      const updateUserProfile=(name,photoURL)=>{
        setLoading(true);
   return     updateProfile(auth.currentUser, {
  displayName:name, photoURL: photoURL
});
 }
 
      //check if the user is signed in
      useEffect(()=>{
       const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
        if (currentUser) {
    const userInfo={email : currentUser.email}
    axios.post('http://localhost:3001/jwt',userInfo).then((response)=>{
      if(response.data.token)
      {
        localStorage.setItem('access-token',response.data.token);
      }
    })
    setLoading(false);
  } else {
      localStorage.removeItem('access-token'); 
      setUser(null);
    setLoading(false);
  }
});
return ()=>{
    return unsubscribe;
}
      },[])
    const authInfo={
      user,
      createUser,
      signUpWithGmail,
      login,
      logout,
      updateUserProfile,
      loading
    }
   
  return (
    <div>
      <AuthContext.Provider value={authInfo}>
        {children}
      </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider;
