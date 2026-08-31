import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../API/Axios";
import {FaCalendarAlt,FaArrowRight,FaMapMarkerAlt,} from "react-icons/fa";

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await api.get("/events");

      console.log("Events:", data);

      setEvents(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching events:", error);

      setError(
        error.response?.data?.message ||
          "Unable to fetch events. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gray-700 border-t-white rounded-full animate-spin mx-auto mb-5"></div>

          <p className="text-gray-400 font-medium">
            Loading events...
          </p>
        </div>
      </div>
    );
  }

  // ================= ERROR =================
  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h2 className="text-2xl font-bold text-red-400 mb-3">
            Something went wrong
          </h2>

          <p className="text-gray-500 mb-6">
            {error}
          </p>

          <button
            onClick={fetchEvents}
            className="bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-gray-200 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-7xl mx-auto">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-12">
          <p className="text-blue-400 text-sm font-bold uppercase tracking-[0.25em] mb-3">
            Discover
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
            Upcoming Events
          </h1>

          <p className="text-gray-500 max-w-2xl mx-auto">
            Discover exciting events, find something you love,
            and book your spot before it's too late.
          </p>
        </div>

        {/* ================= NO EVENTS ================= */}
        {events.length === 0 ? (
          <div className="border border-gray-800 bg-gray-950 rounded-3xl p-12 text-center">
            <div className="w-20 h-20 rounded-2xl bg-gray-900 border border-gray-800 flex items-center justify-center mx-auto mb-5">
              <FaCalendarAlt className="text-gray-500 text-3xl" />
            </div>

            <h2 className="text-2xl font-bold mb-3">
              No Events Available
            </h2>

            <p className="text-gray-500">
              There are currently no events available.
              Please check again later.
            </p>
          </div>
        ) : (

          /* ================= EVENTS GRID ================= */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {events.map((event) => (
              <div
                key={event._id}
                className="group bg-gray-950 border border-gray-800 rounded-2xl overflow-hidden hover:border-gray-600 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-2xl"
              >

                {/* ================= EVENT IMAGE ================= */}
                <div className="relative h-52 overflow-hidden bg-gray-900">

                  {event.image ? (
                    <img
                      src={event.image}
                      alt={event.title || "Event"}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <FaCalendarAlt className="text-gray-700 text-5xl" />
                    </div>
                  )}

                  {/* PRICE BADGE */}
                  <div className="absolute top-4 right-4">
                    <span className="bg-black/80 backdrop-blur-md border border-gray-700 px-3 py-1.5 rounded-full text-sm font-bold">
                      {event.ticketPrice === 0
                        ? "Free"
                        : `₹${event.ticketPrice}`}
                    </span>
                  </div>

                </div>

                {/* ================= CONTENT ================= */}
                <div className="p-5">

                  {/* TITLE */}
                  <h2 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-blue-400 transition-colors">
                    {event.title}
                  </h2>

                  {/* DESCRIPTION */}
                  <p className="text-gray-500 text-sm mb-5 line-clamp-2">
                    {event.description}
                  </p>

                  {/* DATE */}
                  <div className="flex items-center gap-3 text-sm text-gray-400 mb-3">
                    <FaCalendarAlt className="text-blue-400 shrink-0" />

                    <span>
                      {event.date
                        ? new Date(event.date).toLocaleDateString(
                            "en-IN",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }
                          )
                        : "Date not available"}
                    </span>
                  </div>

                  {/* LOCATION */}
                  <div className="flex items-center gap-3 text-sm text-gray-400 mb-5">
                    <FaMapMarkerAlt className="text-red-400 shrink-0" />

                    <span className="truncate">
                      {event.location || "Location not available"}
                    </span>
                  </div>

                  {/* VIEW DETAILS BUTTON */}
                  <Link
                    to={`/events/${event._id}`}
                    className="flex items-center justify-center gap-2 w-full bg-white hover:bg-gray-200 text-black font-bold py-3 rounded-xl transition-all duration-300"
                  >
                    View Details

                    <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                  </Link>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Events;