import { Lock, Mail, User } from "lucide-react";

interface SignUpModalProps {
  switchToSignIn: () => void;
}

const SignUpModal:React.FC<SignUpModalProps> = ({switchToSignIn}) => {
  return (
    <div className="px-4 py-8">
      <h1 className="text-2xl font-bold text-center">Create your account</h1>
      <p className="mt-2 text-gray-500 text-center text-sm">
        Join our amazing community and unlock new features!
      </p>

      <form className="mt-8 flex flex-col gap-4">
        {/* Name */}
        <div className="flex items-center bg-gray-100 px-4 py-3 rounded-lg gap-3">
          <User className="text-gray-400" size={18}/>
          <input 
            type="text"
            placeholder="Name"
            className="bg-transparent w-full outline-none text-sm"
          />
        </div>

        {/* Email */}
        <div className="flex items-center bg-gray-100 px-4 py-3 rounded-lg gap-3">
          <Mail className="text-gray-400" size={18}/>
          <input 
            type="email"
            placeholder="Email"
            className="bg-transparent w-full outline-none text-sm"
          />
        </div>

        {/* Password */}
        <div className="flex items-center bg-gray-100 px-4 py-3 rounded-lg gap-3">
          <Lock className="text-gray-400" size={18}/>
          <input 
            type="password"
            placeholder="Password"
            className="bg-transparent w-full outline-none text-sm"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="mt-2 py-3 border border-transparent transition duration-300 bg-black hover:border hover:border-black hover:text-black hover:bg-white cursor-pointer text-white font-semibold rounded-lg transition"
        >
          Sign Up
        </button>
      </form>

      {/* Extra links */}
      <p className="text-center text-sm text-gray-500 mt-4">
        Already have an account?{" "}
        <span onClick={switchToSignIn} className="text-indigo-600 hover:underline cursor-pointer">
          Sign In
        </span>
      </p>
    </div>
  );
};

export default SignUpModal;
