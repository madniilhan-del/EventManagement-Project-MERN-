import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import api from "../API/Axios";
import { Link, useNavigate } from "react-router-dom";
import { FaTicketAlt, FaTimesCircle, FaCalendarAlt } from "react-icons/fa";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    fetchBookings();
  }, [user, navigate]);

  const fetchBookings = async () => {
    try {
      const { data } = await api.get("/bookings/my");
      console.log(data);
      setBookings(data);
    } catch (error) {
      console.error("Error Fetching bookings", error);
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (id) => {
    if (
      window.confirm(
        "Are you sure you want to cancel this booking request?"
      )
    ) {
      try {
        await api.delete(`/bookings/${id}`);
        fetchBookings();
      } catch (error) {
        alert(
          error.response?.data?.message || "Error cancelling booking"
        );
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gray-700 border-t-white rounded-full animate-spin mx-auto mb-5"></div>

          <p className="text-gray-300 text-lg font-semibold">
            Loading Dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="max-w-7xl mx-auto">

        {/* ================= PROFILE HEADER ================= */}
        <div className="relative overflow-hidden rounded-3xl border border-gray-800 bg-gradient-to-br from-gray-950 via-black to-gray-900 p-6 sm:p-8 lg:p-10 mb-10 shadow-2xl">

          {/* Background Glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-32 -left-20 w-72 h-72 bg-gray-700/10 rounded-full blur-3xl"></div>

          <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-7">

            {/* Avatar */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-2xl bg-gradient-to-br from-white to-gray-400 text-black flex items-center justify-center text-3xl sm:text-4xl font-black uppercase shadow-xl">
              {user?.name?.charAt(0) || "U"}
            </div>

            {/* User Information */}
            <div className="text-center sm:text-left">
              <p className="text-gray-500 text-sm font-semibold uppercase tracking-widest mb-2">
                Welcome back
              </p>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
                {user?.name}
              </h1>

              <div className="flex items-center justify-center sm:justify-start gap-2 mt-3">
                <span className="w-2.5 h-2.5 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.7)]"></span>

                <span className="text-gray-400 text-sm">
                  User Dashboard
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* ================= SECTION HEADER ================= */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">

          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center">
                <FaTicketAlt />
              </div>

              <h2 className="text-2xl sm:text-3xl font-black">
                My Bookings
              </h2>
            </div>

            <p className="text-gray-500 text-sm mt-2 ml-0 sm:ml-13">
              Manage and track your event booking requests
            </p>
          </div>

          {/* Booking Count */}
          <div className="self-start sm:self-auto px-4 py-2 rounded-full border border-gray-800 bg-gray-950">
            <span className="text-gray-400 text-sm">
              Total Bookings{" "}
            </span>

            <span className="text-white font-bold">
              {bookings.length}
            </span>
          </div>

        </div>

        {/* ================= EMPTY STATE ================= */}
        {bookings.length === 0 ? (
          <div className="rounded-3xl border border-gray-800 bg-gradient-to-br from-gray-950 to-black p-10 sm:p-16 text-center shadow-xl">

            <div className="w-24 h-24 mx-auto rounded-3xl bg-gray-900 border border-gray-800 flex items-center justify-center mb-6">
              <FaTicketAlt className="text-gray-500 text-4xl" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-3">
              No bookings yet
            </h3>

            <p className="text-gray-500 max-w-md mx-auto mb-8">
              You haven't booked any events yet. Explore available events
              and reserve your spot.
            </p>

            <Link
              to="/"
              className="inline-flex items-center justify-center bg-white hover:bg-gray-200 text-black font-bold py-3 px-7 rounded-xl transition-all duration-300 shadow-lg hover:shadow-white/10 hover:-translate-y-0.5"
            >
              Browse Events
            </Link>

          </div>
        ) : (

          /* ================= BOOKING GRID ================= */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">

            {bookings.map((booking) => (

              <div
                key={booking._id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-800 bg-gray-950 hover:border-gray-600 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black"
              >

                {/* ================= CARD CONTENT ================= */}
                <div className="p-5 sm:p-6 flex-grow">

                  {booking.eventId ? (
                    <>

                      {/* Card Top */}
                      <div className="flex justify-between items-start gap-4 mb-5">

                        <div className="min-w-0">

                          <p className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-2">
                            Event
                          </p>

                          <h3 className="text-lg font-bold text-white leading-tight line-clamp-2">
                            {booking.eventId.title}
                          </h3>

                        </div>

                        {/* Status Badges */}
                        <div className="flex flex-col gap-2 items-end shrink-0">

                          {/* Booking Status */}
                          <span
                            className={`px-2.5 py-1 text-[10px] font-black rounded-full uppercase tracking-wider border ${
                              booking.status === "confirmed"
                                ? "bg-green-500/10 text-green-400 border-green-500/20"
                                : booking.status === "cancelled"
                                ? "bg-red-500/10 text-red-400 border-red-500/20"
                                : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
                            }`}
                          >
                            {booking.status}
                          </span>

                          {/* Payment Status */}
                          {booking.status !== "cancelled" && (
                            <span
                              className={`px-2.5 py-1 text-[10px] font-black rounded-full uppercase tracking-wider border ${
                                booking.paymentStatus === "paid"
                                  ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                                  : "bg-gray-800 text-gray-400 border-gray-700"
                              }`}
                            >
                              {booking.paymentStatus?.replace("_", " ")}
                            </span>
                          )}

                        </div>

                      </div>

                      {/* Divider */}
                      <div className="h-px bg-gray-800 mb-5"></div>

                      {/* Event Details */}
                      <div className="space-y-4 text-sm">

                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-2 text-gray-500">
                            <FaCalendarAlt />
                            <span>Date</span>
                          </div>

                          <span className="text-gray-200 font-medium text-right">
                            {new Date(
                              booking.eventId.date
                            ).toLocaleDateString()}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                          <span className="text-gray-500">
                            Amount
                          </span>

                          <span className="text-white font-bold">
                            {booking.amount === 0
                              ? "Free"
                              : `₹${booking.amount}`}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                          <span className="text-gray-500">
                            Requested
                          </span>

                          <span className="text-gray-300 text-right">
                            {new Date(
                              booking.bookedAt
                            ).toLocaleDateString()}
                          </span>
                        </div>

                      </div>

                    </>
                  ) : (

                    /* Deleted Event */
                    <div className="min-h-[180px] flex flex-col items-center justify-center text-center">

                      <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
                        <FaTimesCircle className="text-red-400 text-2xl" />
                      </div>

                      <p className="text-red-400 font-semibold mb-1">
                        Event unavailable
                      </p>

                      <p className="text-gray-600 text-sm">
                        This event might have been deleted.
                      </p>

                    </div>
                  )}

                </div>

                {/* ================= CARD FOOTER ================= */}
                <div className="border-t border-gray-800 bg-black/60 p-4">

                  {booking.eventId && booking.status !== "cancelled" ? (
                    <div className="flex items-center justify-between gap-3">

                      <Link
                        to={`/events/${booking.eventId._id}`}
                        className="flex-1 text-center bg-white hover:bg-gray-200 text-black font-bold text-sm py-2.5 px-4 rounded-lg transition-all duration-200"
                      >
                        View Event
                      </Link>

                      <button
                        onClick={() => cancelBooking(booking._id)}
                        className="flex items-center justify-center gap-1.5 text-red-400 hover:text-red-300 font-semibold text-sm px-3 py-2.5 rounded-lg hover:bg-red-500/10 transition-all duration-200"
                      >
                        <FaTimesCircle />
                        <span className="hidden sm:inline">
                          Cancel
                        </span>
                      </button>

                    </div>
                  ) : (

                    <div className="w-full text-center py-2 text-sm text-gray-600 italic">
                      Booking Cancelled
                    </div>

                  )}

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
};

export default Dashboard;