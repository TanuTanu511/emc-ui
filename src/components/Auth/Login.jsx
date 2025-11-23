import React, { useState } from "react";

function Login({handleLogin}) {
  const [email, setEmail]= useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email , password);
    setEmail("");
    setPassword("");
  };
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="bg-white h-[70%] w-[25%] p-4">
        <h1 className="text-[#000] text-xl font-bold text-center">Log-In</h1>
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex flex-col"
        >
          <label htmlFor="email" className="text-[#000] mt-5 font-semibold">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            id="email"
            required
            type="email"
            placeholder="Enter your email"
            className="my-1 text-md px-4 py-2 placeholder:text-gray-600 border-2 border-gray-400 text-black"
          ></input>
           <label htmlFor="password" className="text-[#000] mt-5 font-semibold">Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            id="password"
            required
            type="password"
            placeholder="Enter password"
            className="my-1 text-md px-4 py-2 placeholder:text-gray-600 border-2 border-gray-400 text-black"
          ></input>
          <button className="outlined-none border-none border-2 mt-5 bg-emerald-600 px-6 py-2 w-full placeholder:text-white">
            Log in
          </button>
          <p className="text-[#000] mt-2 text-md">You are agree to above terms and policies.</p>
        </form>
      </div>
    </div>
  );
}

export default Login;
