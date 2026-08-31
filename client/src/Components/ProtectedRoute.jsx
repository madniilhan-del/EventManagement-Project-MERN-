import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext.jsx'

const ProtectedRoute = ({children}) => {

  const {user,loading} = useAuth();

  if(loading){
    return <div className='text-center text-white font-bold'> <h1>Loading</h1></div>
  }
  if(!user){
    return<Navigate to="/login"/>

  }
  return children ;
}


export default ProtectedRoute