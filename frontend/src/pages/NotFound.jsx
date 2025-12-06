import React from "react";
import error404 from "../assets/corrupted.jpg";

const NotFound = () => {
  return (
    <div className="min-screen bg-white flex flex-col items-center justify-center font-bold text-black text-9xl">
      <img src={error404} element="404" className="w-80 h-auto"></img>
      <p>404</p>
      <p>PAGE NOT FOUND</p>
    </div>
  );
};

export default NotFound;
