import React from 'react'
import { useState } from 'react';
// import  {register} from "../services/authService";
import API from "../services/api"
import "../styles/style.css";
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [form,setForm]=useState({
    name:"",
    email:"",
    password:""
});
const navigate = useNavigate();

const handleSubmit=async(e)=>{
    e.preventDefault();
    await API.post("/auth/register",form);
    alert("registered successfully");
}
  return (
    <form  className="two" onSubmit={handleSubmit}>
        <h2>Register form</h2>

        <input type="text" placeholder='enter name'
        onChange={(e)=>setForm({...form,name:e.target.value})} />

         <input type="text" placeholder='enter email'
        onChange={(e)=>setForm({...form,email:e.target.value})} />

         <input type="text" placeholder='enter password'
        onChange={(e)=>setForm({...form,password:e.target.value})} />

        <button>Register</button>
    </form>
  )
}

export default Register;