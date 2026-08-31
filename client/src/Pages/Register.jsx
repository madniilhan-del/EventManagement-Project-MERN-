import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaTicketAlt,
  FaCheckCircle,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { useAuth } from "../Context/AuthContext";

const Register = () => {
  
  const [showPassword,setShowPassword] = useState(false);
  const [showConfirmPassword,setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const{register} = useAuth();

    const [formData ,setFormData] = useState({
      username:"",
      email:"",
      password:"",
      confirmPassword:""
    })

    const handleSubmit = async (e)=>{
      e.preventDefault();
      if(formData.password != formData.confirmPassword)
        {
          alert("Password Didn't Match");
          return;
        }
        try {
          const res = await register(formData);
          console.log("Register Response :",res)
          alert(res.message || "Registration Sucessfull");
          navigate("/verify")
          
        } catch (error) {
          console.error("Registration Error: ",error)
          console.error("Status:",error.response?.status);
          console.error("Data:",error.response?.data);
          alert(error.response?.data?.message || error.message || "Registrtaion Failed") 
        }
    }





  return (
  <div className="min-h-screen ml-9 md:ml-70 flex items-center justify-center bg-black px-4 py-6 md:py-8">
      {/* Main Card */}
      <div
        className="
          w-full max-w-4xl
          grid md:grid-cols-2
          overflow-hidden
          rounded-2xl
          border border-gray-800
          bg-gray-950
          shadow-2xl shadow-blue-900/20
        "
      >

        {/* ================= LEFT SIDE ================= */}

        <div
          className="
            hidden md:flex
            flex-col justify-center
            px-8 lg:px-10
            py-10
            bg-gradient-to-br
            from-blue-950
            via-gray-950
            to-black
            text-white
            relative
            overflow-hidden
          "
        >

          {/* Decorative Glow */}

          <div
            className="
              absolute
              -top-20
              -left-20
              w-48 h-48
              bg-blue-600/20
              rounded-full
              blur-3xl
            "
          />

          <div
            className="
              absolute
              -bottom-20
              -right-20
              w-48 h-48
              bg-indigo-600/20
              rounded-full
              blur-3xl
            "
          />


          <div className="relative z-10">

            {/* Logo */}

            <div className="flex items-center gap-3 mb-8">

              <div
                className="
                  w-10 h-10
                  flex items-center justify-center
                  rounded-xl
                  bg-blue-600
                  shadow-lg shadow-blue-600/30
                "
              >
                <FaTicketAlt />
              </div>

              <span className="text-xl font-bold">
                Event<span className="text-blue-500">Hub</span>
              </span>

            </div>


            {/* Heading */}

            <p className="text-xs uppercase tracking-[0.25em] text-blue-400 mb-3">
              Join EventHub
            </p>

            <h1 className="text-3xl lg:text-4xl font-bold leading-tight mb-4">
              Your Next
              <br />
              <span className="text-blue-500">
                Experience Awaits.
              </span>
            </h1>

            <p className="text-sm lg:text-base text-gray-400 leading-relaxed max-w-sm mb-8">
              Create your account and discover exciting events,
              book tickets, and make unforgettable memories.
            </p>


            {/* Features */}

            <div className="space-y-4">

              <div className="flex items-center gap-3">

                <FaCheckCircle className="text-blue-500" />

                <span className="text-sm text-gray-300">
                  Discover exciting events
                </span>

              </div>


              <div className="flex items-center gap-3">

                <FaCheckCircle className="text-blue-500" />

                <span className="text-sm text-gray-300">
                  Simple and fast booking
                </span>

              </div>


              <div className="flex items-center gap-3">

                <FaCheckCircle className="text-blue-500" />

                <span className="text-sm text-gray-300">
                  Secure account & payments
                </span>

              </div>

            </div>

          </div>

        </div>


        {/* ================= RIGHT SIDE ================= */}

        <div className="px-6 py-8 sm:px-10 md:px-8 lg:px-10">

          {/* Header */}

          <div className="mb-6">

            {/* Mobile Logo */}

            <div className="flex md:hidden items-center gap-2 mb-5">

              <div
                className="
                  w-9 h-9
                  flex items-center justify-center
                  rounded-lg
                  bg-blue-600
                "
              >
                <FaTicketAlt className="text-white text-sm" />
              </div>

              <span className="text-lg font-bold text-white">
                Event<span className="text-blue-500">Hub</span>
              </span>

            </div>


            <p className="text-xs uppercase tracking-wider text-blue-500 font-semibold mb-2">
              Create Account
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Sign Up
            </h2>

            <p className="text-sm text-gray-500">
              Create your account to start booking events.
            </p>

          </div>


          {/* ================= FORM ================= */}

          <form>

            {/* Full Name */}

            <div className="mb-4">

              <label
                htmlFor="name"
                className="block mb-2 text-sm font-medium text-gray-300"
              >
                Full Name
              </label>

              <input
                type="text"
                id="name"
                placeholder="Enter your full name"
                value={formData.username}
                onChange={(e)=>{
                  setFormData({...formData,username:e.target.value})
                }}
                required
                className="
                  w-full
                  px-4 py-3
                  rounded-xl
                  bg-gray-900
                  border border-gray-800
                  text-white
                  text-sm
                  placeholder-gray-600
                  outline-none
                  transition-all duration-300
                  focus:border-blue-500
                  focus:ring-2
                  focus:ring-blue-500/20
                  hover:border-gray-700
                "
              />

            </div>


            {/* Email */}

            <div className="mb-4">

              <label
                htmlFor="email"
                className="block mb-2 text-sm font-medium text-gray-300"
              >
                Email Address
              </label>

              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e)=>{
                  setFormData({...formData,email:e.target.value})
                }}
                placeholder="example@gmail.com"
                required
                className="
                  w-full
                  px-4 py-3
                  rounded-xl
                  bg-gray-900
                  border border-gray-800
                  text-white
                  text-sm
                  placeholder-gray-600
                  outline-none
                  transition-all duration-300
                  focus:border-blue-500
                  focus:ring-2
                  focus:ring-blue-500/20
                  hover:border-gray-700
                "
              />

            </div>


            {/* Password */}

            <div className="mb-4">

              <label
                htmlFor="password"
                className="block mb-2 text-sm font-medium text-gray-300"
              >
                Password
              </label>

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  placeholder="Create a password"
                  required
                  value={formData.password}
                  onChange={(e)=>{
                    setFormData({...formData,password:e.target.value})
                  }}
                  className="
                    w-full
                    px-4 py-3 pr-11
                    rounded-xl
                    bg-gray-900
                    border border-gray-800
                    text-white
                    text-sm
                    placeholder-gray-600
                    outline-none
                    transition-all duration-300
                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-500/20
                    hover:border-gray-700
                  "
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="
                    absolute
                    right-3
                    top-1/2
                    -translate-y-1/2
                    text-gray-500
                    hover:text-white
                    transition
                  "
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>

              </div>

            </div>


            {/* Confirm Password */}

            <div className="mb-4">

              <label
                htmlFor="confirmPassword"
                className="block mb-2 text-sm font-medium text-gray-300"
              >
                Confirm Password
              </label>

              <div className="relative">

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={(e)=>{
                    setFormData({...formData,confirmPassword:e.target.value})
                  }}
                  placeholder="Confirm your password"
                  required
                  className="
                    w-full
                    px-4 py-3 pr-11
                    rounded-xl
                    bg-gray-900
                    border border-gray-800
                    text-white
                    text-sm
                    placeholder-gray-600
                    outline-none
                    transition-all duration-300
                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-500/20
                    hover:border-gray-700
                  "
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="
                    absolute
                    right-3
                    top-1/2
                    -translate-y-1/2
                    text-gray-500
                    hover:text-white
                    transition
                  "
                >
                  {showConfirmPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>

            </div>


            {/* Terms */}

            <div className="flex items-start gap-2 mb-5">

              <input
                type="checkbox"
                id="terms"
                required
                className="
                  mt-1
                  w-4 h-4
                  rounded
                  border-gray-700
                  bg-gray-900
                  accent-blue-600
                "
              />

              <label
                htmlFor="terms"
                className="text-xs sm:text-sm text-gray-500"
              >
                I agree to the{" "}

                <Link
                  to="/terms"
                  className="
                    text-blue-500
                    hover:text-blue-400
                    hover:underline
                  "
                >
                  Terms & Conditions
                </Link>

              </label>

            </div>


            {/* Create Account */}

            <button
              type="submit"
              onClick={handleSubmit}
              className="
                w-full
                py-3
                rounded-xl
                bg-blue-600
                hover:bg-blue-500
                text-white
                text-sm
                font-semibold
                shadow-lg
                shadow-blue-600/20
                hover:shadow-blue-600/40
                hover:-translate-y-0.5
                active:translate-y-0
                transition-all duration-300
              "
            >
              Create Account
            </button>


            {/* Login */}

            <p className="text-center text-sm text-gray-500 mt-5">

              Already have an account?{" "}

              <Link
                to="/login"
                className="
                  font-semibold
                  text-blue-500
                  hover:text-blue-400
                  hover:underline
                  transition
                "
              >
                Sign In
              </Link>

            </p>

          </form>

        </div>

      </div>

    </div>
  );
};

export default Register;