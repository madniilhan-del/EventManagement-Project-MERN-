
import React, { useState } from "react";
import { verifyEmail } from "../API/AuthAPI";

export default function VerifyEmail() {

  const [formData, setFormData] = useState({
    email: "",
    otp: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {

      const res = await verifyEmail(formData);

      setMessage(res.data.message);

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
        "Something Went Wrong."
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4 py-8">

      {/* Card */}

      <div className="
        w-full
        max-w-md
        bg-gray-950/90
        backdrop-blur-xl
        border border-gray-800
        rounded-2xl
        shadow-2xl
        p-6 sm:p-8
        transition-all duration-300
        hover:border-green-500/30
      ">

        {/* Header */}

        <div className="text-center mb-8">

          <div className="
            mx-auto
            w-16 h-16
            flex items-center justify-center
            rounded-2xl
            bg-green-500/10
            border border-green-500/20
            text-green-500
            text-2xl
            mb-5
            transition-all duration-300
            hover:scale-105
            hover:bg-green-500/20
          ">
            ✓
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            Verify Your Email
          </h1>

          <p className="text-sm text-gray-400 leading-relaxed">
            Enter the OTP sent to your email address to verify your account.
          </p>

        </div>


        {/* FORM */}

        <form onSubmit={handleVerify}>

          {/* Email */}

          <div className="mb-5">

            <label className="
              block
              mb-2
              text-sm
              font-medium
              text-gray-300
            ">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
              className="
                w-full
                bg-gray-900
                border border-gray-800
                text-white
                placeholder-gray-600
                rounded-xl
                px-4 py-3
                text-sm
                outline-none
                transition-all duration-300
                focus:border-green-500
                focus:ring-2
                focus:ring-green-500/20
                hover:border-gray-700
              "
              required
            />

          </div>


          {/* OTP */}

          <div className="mb-6">

            <div className="flex items-center justify-between mb-2">

              <label className="
                text-sm
                font-medium
                text-gray-300
              ">
                Verification Code
              </label>

              <span className="text-xs text-gray-500">
                6 digits
              </span>

            </div>

            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="Enter 6-digit OTP"
              value={formData.otp}
              onChange={(e) => {

                const value = e.target.value.replace(/\D/g, "");

                setFormData({
                  ...formData,
                  otp: value,
                });

              }}
              className="
                w-full
                bg-gray-900
                border border-gray-800
                text-white
                placeholder-gray-600
                rounded-xl
                px-4 py-4
                text-center
                text-xl
                font-semibold
                tracking-[0.5em]
                outline-none
                transition-all duration-300
                focus:border-green-500
                focus:ring-2
                focus:ring-green-500/20
                hover:border-gray-700
              "
              required
            />

          </div>


          {/* SUBMIT BUTTON */}

         <button type="submit" disabled={loading || formData.otp.length !== 6} 
         className=" w-full py-3.5 rounded-xl bg-green-600 hover:bg-green-700 active:scale-[0.98] text-white font-semibold transition-all duration-200 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed " >
          {loading ? (
            <>
             <span className="flex items-center justify-center gap-2">
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"/>
              Verifying ...
             </span>
            </>
          ):(
            "Verify Email"
          )}
           
         </button>
          {/* Message */}

          {message && (
            <div className="
              mt-5
              px-4 py-3
              rounded-xl
              bg-blue-500/10
              border border-blue-500/20
              text-blue-400
              text-sm
              text-center
            ">
              {message}
            </div>
          )}

        </form>


        {/* Help Text */}

        <p className="
          text-center
          text-xs
          text-gray-500
          mt-6
          leading-relaxed
        ">
          Didn't receive the OTP?
          <br />
          Check your spam folder or request a new code.
        </p>

      </div>

    </div>
  );
}

