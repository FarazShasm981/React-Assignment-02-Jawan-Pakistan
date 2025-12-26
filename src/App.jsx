import React from "react";
import Signup from "./components/Signup";
import "./App.css";
import Radiobtn from "./components/Radiobtn";
import Login from "./components/Login";
import Button from "./components/Button";

const App = () => {
  let obj1 = {
    backgroundColor:'green',
    color:'white'
  }
  let obj2 ={
    backgroundColor:'red',
    color:'white'
  }
  return (
    <div>
      <h1>SignUp Form</h1>
      <Signup label="Enter Your Name :" placeholder="First Name" type="text" />
      <Signup
        label="Enter Your Last Name :"
        placeholder="Last Name"
        type="text"
      />
      <Signup
        label="Enter Your Email :"
        placeholder="Email Address"
        type="email"
      />
      <Signup
        label="Phone Number :"
        placeholder="Enter Your Phone Number"
        type="number"
      />
      <h5>Select Your Gender :</h5>
      <div className="checked">
        <Radiobtn btnlabel="Male" name="gender" id="check" />
        <Radiobtn btnlabel="Female" name="gender" id="check" />
        <Radiobtn btnlabel="Other" name="gender" id="check" />
      </div>
      <div className="btn-group">
        <Button text="Submit" style={obj1} />
        <Button text="Cancel" style={obj2}/>
      </div>
      <h1 className="loginHeading">Login Form</h1>
      <Login inpType="text" inpLabel="Enter Your Name :" logPlaceHold="Enter Your Full Name"/>
      <Login inpType="email" inpLabel="Enter Your Email :" logPlaceHold="Enter Your Email Address"/>
      <Login inpType="password" inpLabel="Enter Your Password :" logPlaceHold="Enter Your Password"/>
      <a className="href" href="#">Don't Have An Account?</a>
       <div className="btn-group login-btn">
        <Button text="Login" style={obj1} />
        <Button text="Signup" style={obj2}/>
      </div>
    </div>
  );
};

export default App;
