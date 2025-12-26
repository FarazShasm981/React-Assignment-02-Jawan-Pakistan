import React from "react";
import "./Signup.css";
const Radiobtn = ({ btnlabel,name ,id}) => {
  return (
    <>
      <label htmlFor={id}>
        <input type="radio" name={name} id={id} value={btnlabel} />
        {btnlabel}
      </label>
    </>
  );
};

export default Radiobtn;
