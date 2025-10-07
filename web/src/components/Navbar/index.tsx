import React from "react";
import SignIn from "@/components/signin";

const Navbar = () => {
  return (
    <nav className="w-full flex justify-between p-4">
      <span>LOGO</span>
      <div className="flex gap-3">
        <span>Home</span>
        <span>Return book</span>
      </div>
      <SignIn />
    </nav>
  );
};

export default Navbar;
