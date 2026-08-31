
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaTicketAlt,
  FaCheckCircle,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { useAuth } from "../Context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { Login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });


  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");


    if (!formData.email.trim()) {
      setError("Please enter your email");
      return;
    }

    if (!formData.password) {
      setError("Please enter your password");
      return;
    }

    try {
      setLoading(true);

      const data = await Login(
        formData.email,
        formData.password
      );

      console.log("Login Successfully");
      console.log("Login Response:", data);

      // =========================
      // Check user data
      // =========================

      if (!data?.user) {
        setError("User information not found");
        return;
      }

      console.log("User:", data.user);

      // =========================
      // Email Verification Check
      // =========================

      if (!data.user.isVerified) {
        setError("Please verify your email before logging in.");

        navigate("/verify-email", {
          state: {
            email: data.user.email,
          },
        });

        return;
      }

      // =========================
      // Role Based Navigation
      // =========================

      if (data.user.role === "admin") {
        console.log("Admin Login");
        navigate("/adminDash");
      } else {
        console.log("User Login");
        navigate("/dashboard");
      }
    } catch (error) {
      console.error("Login Error:", error);

      const status = error.response?.status;

      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Login failed";

      console.log("Status:", status);
      console.log("Backend Message:", message);

      // =========================
      // Email Verification Error
      // =========================

      if (
        message.toLowerCase().includes("verify") ||
        message.toLowerCase().includes("verification")
      ) {
        setError("Please verify your email before logging in.");

        navigate("/verify-email", {
          state: {
            email: formData.email,
          },
        });

        return;
      }

      // =========================
      // Other Backend Errors
      // =========================

      setError(message);
    } finally {
      setLoading(false);
    }
  };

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

          {/* Decorative glow */}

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

          {/* Logo */}

          <div className="relative z-10 mb-8">

            <div className="flex items-center gap-3 mb-6">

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

            <p className="text-xs uppercase tracking-[0.25em] text-blue-400 mb-3">
              Welcome Back
            </p>

            <h1 className="text-3xl lg:text-4xl font-bold leading-tight mb-4">
              Experience More.
              <br />

              <span className="text-blue-500">
                Book Better.
              </span>
            </h1>

            <p className="text-sm lg:text-base text-gray-400 leading-relaxed max-w-sm">
              Discover exciting events, book your tickets effortlessly,
              and create unforgettable memories.
            </p>

          </div>

          {/* Features */}

          <div className="relative z-10 space-y-4">

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-500" />

              <span className="text-sm text-gray-300">
                Easy and fast event booking
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-500" />

              <span className="text-sm text-gray-300">
                Discover events around you
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-500" />

              <span className="text-sm text-gray-300">
                Secure and reliable booking
              </span>
            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}

        <div className="px-6 py-8 sm:px-10 md:px-8 lg:px-10">

          {/* Header */}

          <div className="mb-7">

            {/* Mobile Logo */}

            <div className="flex md:hidden items-center gap-2 mb-6">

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
              Account Login
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Sign In
            </h2>

            <p className="text-sm text-gray-500">
              Enter your credentials to access your account.
            </p>

          </div>

          {/* ================= ERROR MESSAGE ================= */}

          {error && (
            <div
              className="
                mb-5
                p-3
                rounded-xl
                border border-red-500/30
                bg-red-500/10
                text-red-400
                text-sm
              "
            >
              {error}
            </div>
          )}

          {/* ================= FORM ================= */}

          <form onSubmit={handleLogin}>

            {/* Email */}

            <div className="mb-5">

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
                placeholder="example@gmail.com"
                required
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  });

                  setError("");
                }}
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

            <div className="mb-5">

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
                  placeholder="Enter your password"
                  required
                  value={formData.password}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      password: e.target.value,
                    });

                    setError("");
                  }}
                  className="
                    w-full
                    px-4 py-3
                    pr-12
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
                    setShowPassword(!showPassword)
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
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>

            </div>

            {/* Remember + Forgot */}

            <div className="flex items-center justify-between mb-6">

              <label className="flex items-center gap-2 cursor-pointer">

                <input
                  type="checkbox"
                  className="
                    w-4 h-4
                    rounded
                    border-gray-700
                    bg-gray-900
                    accent-blue-600
                  "
                />

                <span className="text-xs sm:text-sm text-gray-500">
                  Remember me
                </span>

              </label>

              <Link
                to="/forgotpass"
                className="
                  text-xs sm:text-sm
                  text-blue-500
                  hover:text-blue-400
                  transition
                "
              >
                Forgot password?
              </Link>

            </div>
             {/*Verify email*/}
             <div className="text-center mb-6">
              <Link to="/verify" 
               className="inline-block text-sm text-blue-500 hover:text-blue-400 hover:underline
               transition"
              >
                Verify Your Email

              
              </Link>


             </div>



            {/* Login Button */}

            <button
              type="submit"
              disabled={loading}
              className={`
                w-full
                py-3
                rounded-xl
                text-white
                text-sm
                font-semibold
                shadow-lg
                transition-all duration-300

                ${
                  loading
                    ? "bg-blue-800 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-500 shadow-blue-600/20 hover:shadow-blue-600/40 hover:-translate-y-0.5"
                }
              `}
            >
              {loading
                ? "Logging in..."
                : "Login to your account"}
            </button>

            {/* Register */}

            <p className="text-center text-sm text-gray-500 mt-6">

              Don't have an account?{" "}

              <Link
                to="/register"
                className="
                  font-semibold
                  text-blue-500
                  hover:text-blue-400
                  hover:underline
                  transition
                "
              >
                Create account
              </Link>

            </p>

          </form>

        </div>

      </div>

    </div>
  );
};

export default Login;

