"use client";

import { useState } from "react";
import AuthModal from "@/app/auth";

const Navbar = () => {
  const [showModal, setShowModal] = useState<boolean>(false);
  return (
    <>
      <div className="flex justify-between items-center max-w-7xl mx-auto 2xl:max-w-[1600px] py-4">
        <div>
          <h1 className="text-3xl font-bold">Promptopia</h1>
        </div>
        <div className="bg-black text-white px-4 py-3 rounded-full w-30 text-center cursor-pointer hover:text-black hover:border-black hover:border hover:bg-white hover:border transition duration-500 shadow-md border-transparent border">
          <p
            onClick={() => setShowModal(true)}
            className="font-semibold text-lg"
          >
            Sign In
          </p>
        </div>
      </div>
      <AuthModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </>
  );
};

export default Navbar;
