import React from "react";
import SignIn from "@/components/signin";

const Navbar = () => {
  return (
    <div className="fixed w-full px-4 sm:px-12 ">
    <nav className="flex justify-between items-center rounded-lg p-4  sm:p-12 sm:py-8 bg-white/30 backdrop-blur-md z-10">
      <span className="font-bold ">LOGO</span>
      <div className="flex gap-3">
        <span>Home</span>
        <span>Return book</span>
      </div>
      <SignIn />
    </nav>
    </div>
  );
};

export default Navbar;
