import React from 'react'
// import {login} from "../services/authService"
import { useState } from 'react';
import "../styles/style.css";
import {useNavigate} from "react-router-dom";
import API from "../services/api"


const Login = () => {
    const [form,setForm]=useState({
        email:"",
        password:""
    });
    const navigate = useNavigate()

    const handleSubmit=async(e)=>{
        e.preventDefault();
        const res=await API.post("/auth/login",form);
        localStorage.setItem("token",res.data.token);
        navigate("/dashboard");
        alert("login successful")
    };
  return (
    <form className="two"  onSubmit={handleSubmit}>
        <h2>login form</h2>
         <input type="text" placeholder='enter email'
        onChange={(e)=>setForm({...form,email:e.target.value})} />

         <input type="text" placeholder='enter password'
        onChange={(e)=>setForm({...form,password:e.target.value})} />

        <button>login</button>
    </form>
  )
}

export default Login;