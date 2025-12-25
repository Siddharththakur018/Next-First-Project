import { Lock, Mail } from "lucide-react";
import React from "react";

interface SignInModalProps {
  switchToSignUp: () => void;
}

const SignInModal:React.FC<SignInModalProps> = ({switchToSignUp}) => {
  return (
    <div className="px-4 py-8">
      <h1 className="text-2xl font-bold text-center">Welcome back</h1>
      <p className="mt-2 text-gray-500 text-center text-sm">
        Sign in to continue and access your account
      </p>

      <form className="mt-8 flex flex-col gap-4">
        {/* Email */}
        <div className="flex items-center bg-gray-100 px-4 py-3 rounded-lg gap-3">
          <Mail className="text-gray-400" size={18} />
          <input
            type="email"
            placeholder="Email address"
            className="bg-transparent w-full outline-none text-sm"
          />
        </div>

        {/* Password */}
        <div className="flex items-center bg-gray-100 px-4 py-3 rounded-lg gap-3">
          <Lock className="text-gray-400" size={18} />
          <input
            type="password"
            placeholder="Password"
            className="bg-transparent w-full outline-none text-sm"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="cursor-pointer mt-2 py-3 bg-black text-white font-semibold rounded-lg transition duration-300 hover:bg-white hover:text-black hover:border hover:border-black"
        >
          Sign In
        </button>
      </form>

      {/* Extra links */}
      <p className="text-center text-sm text-gray-500 mt-4">
        Don’t have an account?{" "}
        <span onClick={switchToSignUp} className="text-indigo-600 hover:underline cursor-pointer">
          Create one
        </span>
      </p>
    </div>
  );
};

export default SignInModal;
