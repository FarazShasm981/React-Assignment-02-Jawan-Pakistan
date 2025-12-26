import React from "react";
import './Login.css'
const Login = ({ inpLabel, inpType,logPlaceHold }) => {
  return (
    <div className="loginForm">
      <label htmlFor="">{inpLabel}</label>
      <input type={inpType} placeholder={logPlaceHold}/>
    </div>
  );
};

export default Login;
