import React from 'react'
import './Signup.css'
const Signup = ({label,placeholder,type}) => {
  console.log(label,placeholder);
  
  return (
    <>
    <label htmlFor="">{label}</label>
    <input type={type} placeholder={placeholder}/>
      
    </>
  )
}

export default Signup
