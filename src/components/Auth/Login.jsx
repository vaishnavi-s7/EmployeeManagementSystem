import React, { useState } from "react";

const Login = ({handleLogin}) => {
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')

  const submitHandler = (e)=>{
    e.preventDefault()
    handleLogin(email,password)
    setEmail('')
    setPassword('')
  } 
  return (
    <>
      <div className="flex h-screen w-screen items-center justify-center ">
        <div className="border-2 border-emerald-600" id="outer-div">
          <form onSubmit={(e)=>submitHandler(e)} className="flex flex-col items-center justify-center gap-5">
            <input required
              className="border-2 border-emerald-600 rounded-full text-4xl outline-none text-gray-400 bg-transparent placeholder:text-gray-200"
              type="email" value={email}
              placeholder="Enter your email" onChange={(e)=>{setEmail(e.target.value)}}
            />
            <input required
              className="border-2 border-emerald-600 rounded-full text-4xl outline-none bg-transparent text-gray-400 placeholder:text-gray-200"
              type="password" value={password}
              placeholder="Enter your password" onChange={(e)=>{setPassword(e.target.value)}}
            />
            <button className="text-white rounded-full w-50 h-16 text-4xl outline-none bg-emerald-600">
              LOG IN
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
