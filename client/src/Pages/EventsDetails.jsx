import React, { useContext, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../API/Axios";
import { AuthContext } from "../Context/AuthContext";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaChair,
  FaMoneyBillWave,
  FaArrowLeft,
  FaShieldAlt,
  FaTicketAlt,
} from "react-icons/fa";

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [showOTP, setShowOTP] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // ================= FETCH EVENT =================
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        setError("");

        const { data } = await api.get(`/events/${id}`);

        setEvent(data);
      } catch (err) {
        console.error("Error fetching event:", err);

        setError(
          err.response?.data?.message ||
            "Failed to load event details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  // ================= BOOKING =================
  const handleBooking = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    setBookingLoading(true);
    setError("");
    setSuccessMsg("");

    try {
      // STEP 1: SEND OTP
      if (!showOTP) {
        await api.post("/bookings/send-otp");

        setShowOTP(true);

        setSuccessMsg(
          "OTP sent to your email. Please verify to continue."
        );
      }

      // STEP 2: VERIFY OTP + BOOK
      else {
        await api.post("/bookings", {
          eventId: event._id,
          otp,
        });

        setSuccessMsg(
          "Booking requested successfully! Awaiting admin confirmation."
        );

        setShowOTP(false);
        setOtp("");

        // Update local seat count
        setEvent((prev) => ({
          ...prev,
          availableSeats: Math.max(
            0,
            prev.availableSeats - 1
          ),
        }));
      }
    } catch (err) {
      console.error("Booking error:", err);

      setError(
        err.response?.data?.message ||
          "Booking failed. Please try again."
      );
    } finally {
      setBookingLoading(false);
    }
  };

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="min-h-screen  bg-black text-white flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-gray-800 border-t-white rounded-full animate-spin mx-auto mb-5"></div>

          <p className="text-gray-400 font-medium">
            Loading event...
          </p>
        </div>
      </div>
    );
  }

  // ================= ERROR =================
  if (error && !event) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-6">
            <FaTicketAlt className="text-red-400 text-3xl" />
          </div>

          <h2 className="text-2xl font-bold mb-3">
            Event Not Found
          </h2>

          <p className="text-gray-500 mb-7">
            {error || "Unable to find this event."}
          </p>

          <button
            onClick={() => navigate("/events")}
            className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-gray-200 transition"
          >
            <FaArrowLeft />
            Back to Events
          </button>
        </div>
      </div>
    );
  }

  const isSoldOut = event.availableSeats <= 0;

  const isAlmostSoldOut =
    event.availableSeats > 0 &&
    event.availableSeats <= 10;

  return (
    <div className="min-h-screen bg-black text-white">

      {/* ================= BACK BUTTON ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <button
          onClick={() => navigate("/events")}
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-200 text-sm font-medium"
        >
          <FaArrowLeft className="text-xs" />
          Back to Events
        </button>
      </div>

      {/* ================= MAIN ================= */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">

        {/* ================= EVENT HERO ================= */}
        <div className="relative rounded-3xl overflow-hidden border border-gray-800 bg-gray-950 shadow-2xl">

          {/* IMAGE */}
          <div className="relative h-64 sm:h-80 md:h-[450px] overflow-hidden">

            {event.image ? (
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gray-900 via-black to-gray-950 flex items-center justify-center">
                <FaTicketAlt className="text-gray-800 text-7xl sm:text-9xl" />
              </div>
            )}

            {/* IMAGE OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

            {/* CATEGORY */}
            <div className="absolute top-5 left-5 sm:top-7 sm:left-7">
              <span className="inline-flex items-center gap-2 bg-black/70 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                <FaTicketAlt className="text-blue-400" />
                {event.category}
              </span>
            </div>

            {/* PRICE */}
            <div className="absolute top-5 right-5 sm:top-7 sm:right-7">
              <div className="bg-white text-black px-4 py-2 rounded-full shadow-lg font-black text-sm sm:text-base">
                {event.ticketPrice === 0
                  ? "FREE"
                  : `₹${event.ticketPrice}`}
              </div>
            </div>

            {/* HERO TITLE */}
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 md:p-10">

              <p className="text-blue-400 text-xs sm:text-sm font-bold uppercase tracking-[0.25em] mb-2">
                Upcoming Event
              </p>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight max-w-4xl">
                {event.title}
              </h1>

            </div>
          </div>
        </div>

        {/* ================= CONTENT GRID ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mt-6 lg:mt-8">

          {/* ================= LEFT CONTENT ================= */}
          <div className="lg:col-span-2 space-y-6">

            {/* DESCRIPTION */}
            <section className="bg-gray-950 border border-gray-800 rounded-3xl p-6 sm:p-8">

              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-gray-800 flex items-center justify-center">
                  <FaTicketAlt className="text-blue-400" />
                </div>

                <h2 className="text-xl sm:text-2xl font-bold">
                  About This Event
                </h2>
              </div>

              <p className="text-gray-400 leading-7 text-sm sm:text-base">
                {event.description}
              </p>
            </section>

            {/* EVENT INFORMATION */}
            <section className="bg-gray-950 border border-gray-800 rounded-3xl p-6 sm:p-8">

              <h2 className="text-xl sm:text-2xl font-bold mb-6">
                Event Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {/* DATE */}
                <div className="bg-black border border-gray-800 rounded-2xl p-5 hover:border-gray-600 transition">
                  <div className="flex items-center gap-4">

                    <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                      <FaCalendarAlt className="text-blue-400" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wider text-gray-600 font-bold mb-1">
                        Date
                      </p>

                      <p className="font-semibold text-gray-200">
                        {new Date(
                          event.date
                        ).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>

                  </div>
                </div>

                {/* LOCATION */}
                <div className="bg-black border border-gray-800 rounded-2xl p-5 hover:border-gray-600 transition">
                  <div className="flex items-center gap-4">

                    <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                      <FaMapMarkerAlt className="text-red-400" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wider text-gray-600 font-bold mb-1">
                        Location
                      </p>

                      <p className="font-semibold text-gray-200 truncate">
                        {event.location}
                      </p>
                    </div>

                  </div>
                </div>

                {/* TICKETS */}
                <div className="bg-black border border-gray-800 rounded-2xl p-5 hover:border-gray-600 transition">
                  <div className="flex items-center gap-4">

                    <div className="w-11 h-11 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                      <FaChair className="text-green-400" />
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-wider text-gray-600 font-bold mb-1">
                        Available Seats
                      </p>

                      <p
                        className={`font-bold ${
                          isAlmostSoldOut
                            ? "text-orange-400"
                            : "text-gray-200"
                        }`}
                      >
                        {event.availableSeats} /{" "}
                        {event.totalSeats}
                      </p>
                    </div>

                  </div>
                </div>

                {/* PRICE */}
                <div className="bg-black border border-gray-800 rounded-2xl p-5 hover:border-gray-600 transition">
                  <div className="flex items-center gap-4">

                    <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                      <FaMoneyBillWave className="text-purple-400" />
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-wider text-gray-600 font-bold mb-1">
                        Ticket Price
                      </p>

                      <p className="font-bold text-gray-200">
                        {event.ticketPrice === 0
                          ? "Free"
                          : `₹${event.ticketPrice}`}
                      </p>
                    </div>

                  </div>
                </div>

              </div>
            </section>

          </div>

          {/* ================= BOOKING CARD ================= */}
          <div className="lg:col-span-1">

            <div className="lg:sticky lg:top-6">

              <div className="bg-gray-950 border border-gray-800 rounded-3xl p-6 sm:p-7 shadow-2xl">

                {/* BOOKING HEADER */}
                <div className="mb-6">

                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xl font-bold">
                      Book Your Spot
                    </h2>

                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-gray-800 flex items-center justify-center">
                      <FaTicketAlt className="text-blue-400" />
                    </div>
                  </div>

                  <p className="text-sm text-gray-500">
                    Secure your place before tickets run out.
                  </p>

                </div>

                {/* PRICE */}
                <div className="bg-black border border-gray-800 rounded-2xl p-5 mb-5">

                  <p className="text-xs text-gray-600 uppercase tracking-wider font-bold mb-2">
                    Ticket Price
                  </p>

                  <div className="flex items-end justify-between">

                    <span className="text-3xl font-black">
                      {event.ticketPrice === 0
                        ? "Free"
                        : `₹${event.ticketPrice}`}
                    </span>

                    <span className="text-xs text-gray-500 mb-1">
                      per ticket
                    </span>

                  </div>

                </div>

                {/* AVAILABILITY */}
                <div className="mb-6">

                  <div className="flex items-center justify-between mb-2">

                    <span className="text-sm text-gray-400">
                      Availability
                    </span>

                    <span
                      className={`text-sm font-bold ${
                        isSoldOut
                          ? "text-red-400"
                          : isAlmostSoldOut
                          ? "text-orange-400"
                          : "text-green-400"
                      }`}
                    >
                      {isSoldOut
                        ? "Sold Out"
                        : `${event.availableSeats} seats left`}
                    </span>

                  </div>

                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">

                    <div
                      className={`h-full rounded-full transition-all ${
                        isSoldOut
                          ? "bg-red-500"
                          : isAlmostSoldOut
                          ? "bg-orange-500"
                          : "bg-green-500"
                      }`}
                      style={{
                        width: `${Math.min(
                          100,
                          Math.max(
                            0,
                            (event.availableSeats /
                              event.totalSeats) *
                              100
                          )
                        )}%`,
                      }}
                    ></div>

                  </div>

                </div>

                {/* OTP INPUT */}
                {showOTP && (
                  <div className="mb-5">

                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Enter OTP
                    </label>

                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      placeholder="Enter 6-digit OTP"
                      value={otp}
                      onChange={(e) =>
                        setOtp(
                          e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 6)
                        )
                      }
                      className="w-full bg-black border border-gray-700 text-white px-4 py-4 rounded-xl outline-none text-center text-xl font-bold tracking-[0.4em] placeholder:text-gray-700 focus:border-white focus:ring-1 focus:ring-white transition"
                    />

                    <p className="text-xs text-gray-600 mt-2 text-center">
                      Check your registered email for the OTP.
                    </p>

                  </div>
                )}

                {/* BOOK BUTTON */}
                <button
                  onClick={handleBooking}
                  disabled={
                    isSoldOut ||
                    bookingLoading ||
                    (showOTP && otp.length !== 6) ||
                    (successMsg && !showOTP)
                  }
                  className={`w-full py-4 rounded-xl font-bold text-base transition-all duration-300 ${
                    isSoldOut ||
                    bookingLoading ||
                    (showOTP && otp.length !== 6) ||
                    (successMsg && !showOTP)
                      ? "bg-gray-800 text-gray-600 cursor-not-allowed"
                      : "bg-white text-black hover:bg-gray-200 hover:-translate-y-0.5 shadow-lg"
                  }`}
                >
                  {bookingLoading
                    ? "Processing..."
                    : showOTP
                    ? "Verify OTP & Confirm"
                    : successMsg
                    ? "Request Sent"
                    : isSoldOut
                    ? "Sold Out"
                    : "Get Your Ticket"}
                </button>

                {/* ERROR */}
                {error && (
                  <div className="mt-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20">
                    <p className="text-red-400 text-sm text-center font-medium">
                      {error}
                    </p>
                  </div>
                )}

                {/* SUCCESS */}
                {successMsg && (
                  <div className="mt-4 p-3 rounded-xl bg-green-500/10 border border-green-500/20">
                    <p className="text-green-400 text-sm text-center font-medium">
                      {successMsg}
                    </p>
                  </div>
                )}

                {/* SECURITY */}
                <div className="flex items-center gap-3 mt-6 pt-5 border-t border-gray-800">

                  <FaShieldAlt className="text-green-400 shrink-0" />

                  <p className="text-xs text-gray-600 leading-relaxed">
                    Your booking is protected. OTP verification
                    is required to complete registration.
                  </p>

                </div>

              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default EventDetail;