
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../API/Axios";

import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaSearch,
  FaRegClock,
  FaTicketAlt,
  FaShieldAlt,
  FaTimes,
  FaArrowRight,
  FaChevronRight,
} from "react-icons/fa";

const Home = () => {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  // Fetch events
  const fetchEvent = async () => {
    try {
      setLoading(true);

      const { data } = await api.get(
        `/events?search=${encodeURIComponent(search)}`
      );

      setEvents(data.events || data || []);
    } catch (error) {
      console.error("Error Fetching Events:", error);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  // Debounced search
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchEvent();
    }, 400);

    return () => clearTimeout(timeoutId);
  }, [search]);

  // Categories from events
  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(
        events
          .map((event) => event.category)
          .filter(Boolean)
      ),
    ];

    return ["All", ...uniqueCategories];
  }, [events]);

  // Category filtering
  const filteredEvents = useMemo(() => {
    if (category === "All") {
      return events;
    }

    return events.filter(
      (event) =>
        event.category?.toLowerCase() === category.toLowerCase()
    );
  }, [events, category]);

  const clearSearch = () => {
    setSearch("");
    setCategory("All");
  };

  const getSeatPercentage = (available, total) => {
    if (!total || total <= 0) return 0;

    return Math.min(
      100,
      Math.max(0, (available / total) * 100)
    );
  };

  return (
  <div className="min-h-screen mt-20 w-full bg-black text-white">

    {/* ================= HERO ================= */}
    <section className="w-full px-3 pt-3 sm:px-5 sm:pt-5 lg:px-8">

      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-[#080808] shadow-2xl sm:rounded-3xl">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 transition-transform duration-1000 hover:scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=3000&auto=format&fit=crop')",
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/80 to-black" />

        {/* Glow */}
        <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[100px]" />

        {/* Hero Content */}
        <div className="relative z-10 flex min-h-[500px] flex-col items-center justify-center px-4 py-14 text-center sm:min-h-[560px] sm:px-8 sm:py-16 md:px-12 lg:px-20">

          {/* Badge */}
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-300 backdrop-blur-md sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.9)]" />
            Welcome to Event Hub
          </span>

          {/* Heading */}
          <h1 className="max-w-5xl text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">

            Find Your Next
            <br />

            <span className="bg-gradient-to-r from-white via-gray-300 to-indigo-400 bg-clip-text text-transparent">
              Unforgettable
            </span>{" "}
            Experience

          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-sm leading-6 text-gray-400 sm:text-base md:text-lg">
            Discover the best tech conferences, late-night music
            festivals, and hands-on workshops happening directly in
            your area. Secure your spot today.
          </p>

          {/* Search */}
          <div className="group relative mt-8 w-full max-w-2xl">

            <FaSearch className="absolute left-5 top-1/2 z-10 -translate-y-1/2 text-gray-400 transition group-focus-within:text-black sm:left-6" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events by title..."
              className="w-full rounded-full border border-white/10 bg-white py-4 pl-12 pr-12 text-sm font-medium text-black shadow-2xl outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/20 sm:py-5 sm:pl-14 sm:text-base"
            />

            {search && (
              <button
                type="button"
                onClick={clearSearch}
                className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-gray-200 hover:text-black sm:right-4"
                aria-label="Clear search"
              >
                <FaTimes />
              </button>
            )}

          </div>

          {/* Hero Stats */}
          <div className="mt-10 grid w-full max-w-lg grid-cols-3 gap-2 sm:gap-4">

            <div className="rounded-xl border border-white/10 bg-white/5 px-2 py-3 backdrop-blur-md transition hover:-translate-y-1 hover:bg-white/10 sm:px-4 sm:py-4">
              <p className="text-lg font-black sm:text-2xl">
                {events.length}+
              </p>
              <p className="mt-1 text-[9px] font-medium uppercase tracking-wider text-gray-500 sm:text-xs">
                Events
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 px-2 py-3 backdrop-blur-md transition hover:-translate-y-1 hover:bg-white/10 sm:px-4 sm:py-4">
              <p className="text-lg font-black sm:text-2xl">
                24/7
              </p>
              <p className="mt-1 text-[9px] font-medium uppercase tracking-wider text-gray-500 sm:text-xs">
                Access
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 px-2 py-3 backdrop-blur-md transition hover:-translate-y-1 hover:bg-white/10 sm:px-4 sm:py-4">
              <p className="text-lg font-black sm:text-2xl">
                100%
              </p>
              <p className="mt-1 text-[9px] font-medium uppercase tracking-wider text-gray-500 sm:text-xs">
                Secure
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>


    {/* ================= FEATURES ================= */}
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">

      <div className="mb-8 text-center sm:mb-10">

        <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-400 sm:text-sm">
          Why Event-Hub ?
        </p>

        <h2 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">
          Everything you need
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm text-gray-500">
          Everything you need to discover, book and manage your
          event experience.
        </p>

      </div>


      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {/* Feature 1 */}
        <div className="group rounded-2xl border border-white/10 bg-[#0d0d0d] p-6 text-center shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500/30 hover:bg-[#111111] hover:shadow-indigo-500/10 sm:p-8">

          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-xl text-indigo-400 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:bg-indigo-500/10">
            <FaRegClock />
          </div>

          <h3 className="text-lg font-bold text-white sm:text-xl">
            Fast Booking
          </h3>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Secure your tickets instantly with our fast and
            streamlined booking infrastructure.
          </p>

        </div>


        {/* Feature 2 */}
        <div className="group rounded-2xl border border-white/10 bg-[#0d0d0d] p-6 text-center shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500/30 hover:bg-[#111111] hover:shadow-indigo-500/10 sm:p-8">

          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-xl text-indigo-400 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:bg-indigo-500/10">
            <FaTicketAlt />
          </div>

          <h3 className="text-lg font-bold text-white sm:text-xl">
            Seamless Access
          </h3>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Download tickets instantly and manage everything
            directly from your personal dashboard.
          </p>

        </div>


        {/* Feature 3 */}
        <div className="group rounded-2xl border border-white/10 bg-[#0d0d0d] p-6 text-center shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500/30 hover:bg-[#111111] hover:shadow-indigo-500/10 sm:p-8">

          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-xl text-indigo-400 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:bg-indigo-500/10">
            <FaShieldAlt />
          </div>

          <h3 className="text-lg font-bold text-white sm:text-xl">
            Secure Platform
          </h3>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Your registrations and transactions are protected
            with modern security and OTP verification.
          </p>

        </div>

      </div>
    </section>


    {/* ================= EVENTS ================= */}
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-400 sm:text-sm">
            Explore
          </p>

          <h2 className="mt-1 text-2xl font-black tracking-tight text-white sm:text-3xl">
            Upcoming Events
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Discover events that match your interests.
          </p>
        </div>

        <div className="w-fit rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-gray-400">
          {filteredEvents.length}{" "}
          {filteredEvents.length === 1 ? "result" : "results"}
        </div>

      </div>


      {/* Category Filter */}
      {categories.length > 1 && (
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">

          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                category === item
                  ? "border-white bg-white text-black shadow-lg"
                  : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}

        </div>
      )}


      {/* Loading */}
      {loading ? (

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="animate-pulse overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d] shadow-xl"
            >

              <div className="h-52 bg-white/5" />

              <div className="space-y-4 p-6">

                <div className="h-3 w-20 rounded bg-white/10" />

                <div className="h-5 w-3/4 rounded bg-white/10" />

                <div className="h-3 w-full rounded bg-white/10" />

                <div className="h-3 w-2/3 rounded bg-white/10" />

                <div className="h-10 w-full rounded bg-white/10" />

              </div>

            </div>
          ))}

        </div>

      ) : filteredEvents.length === 0 ? (

        /* Empty State */
        <div className="mt-10 rounded-2xl border border-dashed border-white/10 bg-[#080808] px-6 py-16 text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-500">
            <FaSearch className="text-xl" />
          </div>

          <h3 className="mt-5 text-xl font-bold text-white">
            No events found
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
            We couldn't find any events matching your search.
            Try another keyword or clear your filters.
          </p>

          <button
            type="button"
            onClick={clearSearch}
            className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition hover:bg-gray-200"
          >
            Clear Filters
          </button>

        </div>

      ) : (

        /* Event Cards */
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {filteredEvents.map((event) => {

            const seatPercentage = getSeatPercentage(
              event.availableSeats,
              event.totalSeats
            );

            return (
              <article
                key={event._id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d] shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-white/20 hover:bg-[#111111] hover:shadow-2xl"
              >

                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-[#111111] sm:h-56">

                  {event.image ? (

                    <img
                      src={event.image}
                      alt={event.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                  ) : (

                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#111111] to-[#222222] text-2xl font-bold text-gray-500">
                      {event.category || "Event"}
                    </div>

                  )}

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  {/* Price */}
                  <div className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/70 px-4 py-2 text-sm font-bold text-white shadow-lg backdrop-blur-md">

                    {event.ticketPrice === 0 ? (
                      <span className="text-emerald-400">
                        FREE
                      </span>
                    ) : (
                      <span>
                        ₹{event.ticketPrice}
                      </span>
                    )}

                  </div>

                  {/* Category */}
                  {event.category && (
                    <div className="absolute bottom-4 left-4 rounded-full border border-white/10 bg-black/70 px-3 py-1.5 text-xs font-semibold text-gray-200 backdrop-blur-md">
                      {event.category}
                    </div>
                  )}

                </div>


                {/* Content */}
                <div className="flex flex-grow flex-col p-5 sm:p-6">

                  <h3 className="line-clamp-2 text-xl font-bold text-white transition-colors group-hover:text-indigo-400">
                    {event.title}
                  </h3>


                  {/* Date */}
                  <div className="mt-4 flex items-start gap-3 text-sm text-gray-500">

                    <FaCalendarAlt className="mt-0.5 shrink-0 text-indigo-400" />

                    <span>
                      {event.date
                        ? new Date(event.date).toLocaleDateString(
                            undefined,
                            {
                              weekday: "short",
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            }
                          )
                        : "Date not available"}
                    </span>

                  </div>


                  {/* Location */}
                  <div className="mt-2 flex items-start gap-3 text-sm text-gray-500">

                    <FaMapMarkerAlt className="mt-0.5 shrink-0 text-indigo-400" />

                    <span className="line-clamp-1">
                      {event.location || "Location not available"}
                    </span>

                  </div>


                  {/* Seats */}
                  <div className="mt-5">

                    <div className="mb-2 flex items-center justify-between text-xs">

                      <span className="font-medium text-gray-500">
                        Seats available
                      </span>

                      <span className="font-bold text-gray-300">
                        {event.availableSeats ?? 0}/
                        {event.totalSeats ?? 0}
                      </span>

                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">

                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          seatPercentage <= 20
                            ? "bg-red-500"
                            : seatPercentage <= 50
                            ? "bg-yellow-500"
                            : "bg-emerald-500"
                        }`}
                        style={{
                          width: `${seatPercentage}%`,
                        }}
                      />

                    </div>

                  </div>


                  {/* Button */}
                  <div className="mt-6">

                    <Link
                      to={`/events/${event._id}`}
                      className="group/button flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-black transition-all duration-300 hover:bg-indigo-500 hover:text-white"
                    >
                      View Details

                      <FaArrowRight className="text-xs transition-transform duration-300 group-hover/button:translate-x-1" />

                    </Link>

                  </div>

                </div>

              </article>
            );
          })}

        </div>
      )}


      {/* Bottom CTA */}
      {!loading && filteredEvents.length > 0 && (
        <div className="mt-12 flex justify-center">

          <button
            type="button"
            className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#0d0d0d] px-6 py-3 text-sm font-bold text-gray-300 shadow-lg transition-all hover:border-white/20 hover:bg-white hover:text-black"
          >
            Explore More Events

            <FaChevronRight className="text-xs transition-transform group-hover:translate-x-1" />

          </button>

        </div>
      )}

    </section>
  </div>
);
};

export default Home;

