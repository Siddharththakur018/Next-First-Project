"use client";

import SearchBar from "@/components/SearchBar";
import React from "react";

const Dashboard = () => {
  return (
    <>
      <div className="flex items-center justify-center flex-col h-[calc(100vh-100px)]">
        <h1 className="text-7xl font-bold">Discover & Share</h1>
        <h1 className="text-7xl font-bold text-orange-400">
          AI-Powered Prompts
        </h1>

        <p className="text-3xl w-4xl text-center text-gray-400 mt-3">
          Promptopia is an open source AI prompting tool for modern world to
          discover, create and share creative prompts
        </p>

        <SearchBar
          className="w-2xl shadow-lg mt-10 rounded-lg px-4 py-2 cursor-pointer outline-none text-lg border"
          placeholder="Search for a tag or username...."
        />
      </div>
    </>
  );
};

export default Dashboard;
