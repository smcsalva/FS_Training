import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "../components/Header";

const Signup = () => {
  return (
    <div className="max-w-lg container mx-auto mt-32 px-4 py-10 bg-white rounded-xl shadow-xl">
      <div className="text-primary text-4xl font-bold">Sign Up</div>
      <div className="text-lg font-bold mt-8 mb-4">Username</div>
      <input
        type="username"
        id="username"
        className="w-full px-4 py-2 border border-black rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-black"
      ></input>
      <div className="text-lg font-bold mt-8 mb-4">Email</div>
      <input
        type="email"
        id="email"
        className="w-full px-4 py-2 border border-black rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-black"
      ></input>
      <div className="text-lg font-bold mt-8 mb-4">Password</div>
      <input
        type="password"
        id="password2"
        className="w-full px-4 py-2 border border-black rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-black"
      ></input>
      <div className="text-lg font-bold mt-8 mb-4">Confirm Password</div>
      <input
        type="password"
        id="password2"
        className="w-full px-4 py-2 border border-black rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-black"
      ></input>

      <button
        className="w-full mt-8 mb-4 px-4 py-2 border border-black rounded-2xl bg-primary text-white font-bold hover:bg-primary/80 
             transform transition duration-300 ease-in-out 
             hover:translate-y-1 active:scale-95 hover:shadow-inner"
      >
        Register
      </button>
    </div>
  );
};

export default Signup;
