import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../Context/AuthContext';
import api from '../API/Axios';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const { user,loading:authLoading } = useContext(AuthContext);
    const navigate = useNavigate();

    const [events, setEvents] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const [showEventForm, setShowEventForm] = useState(true);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        category: '',
        totalSeats: '',
        ticketPrice: '',
        image: ''
    });

  

    useEffect(() => {
            
         if(authLoading){
            return;
         }
         if(!user || user.role !== 'admin'){
            navigate('/login');
            return
         }

         fetchData()
    }, [user, authLoading ,navigate]);



    const fetchData = async () => {
      console.log(`New Fetch Data Running`)
        try {
            const [eventRes, bookingRes] = await Promise.all([
                api.get('/events'),
                api.get('/bookings/my')
            ]);

            setEvents(eventRes.data);
            console.log("Event data " ,eventRes.data)
            setBookings(bookingRes.data);
            console.log("Bookings data",bookingRes.data);

        } catch (error) {
            console.error(
                'Server Error:',
                error.response?.data || error.message
            );
        } finally {
            setLoading(false);
        }
    };



    const handleCreateEvent = async (e) => {
            e.preventDefault();
            console.log(`sumbit button Clicked`)

        try {
            const eventData = {
                ...formData,
                totalSeats: Number(formData.totalSeats),
                ticketPrice: Number(formData.ticketPrice)
            };

            await api.post('/events', eventData);
            console.log(`${eventData}`)
            alert('Event created successfully!');

            setShowEventForm(false);

            setFormData({
                title: '',
                description: '',
                date: '',
                location: '',
                category: '',
                totalSeats: '',
                ticketPrice: '',
                image: ''
            });

            await fetchData();

        } catch (error) {
            console.error('Create Event Error:', error);

            alert(
                error.response?.data?.message ||
                'Error Creating Event'
            );
        }
    };



    const handleDeleteEvent = async (id) => {
        if (!window.confirm('Are you sure you want to delete this event?')) {
            return;
        }

        try {
            await api.delete(`/events/${id}`);

            alert('Event deleted successfully!');

            await fetchData();

        } catch (error) {
            console.error('Delete Event Error:', error);

            alert(
                error.response?.data?.message ||
                'Error deleting event'
            );
        }
    };




    const handleConfirmBooking = async (id, paymentStatus) => {
        try {
            await api.put(
                `/bookings/${id}/confirm`,
                { paymentStatus }
            );

            alert('Booking updated successfully!');

            await fetchData();

        } catch (error) {
            console.error('Confirm Booking Error:', error);

            alert(
                error.response?.data?.message ||
                'Error confirming booking'
            );
        }
    };


 

    const handleCancelBooking = async (id) => {
        if (
            !window.confirm(
                "Cancel this user's booking request?"
            )
        ) {
            return;
        }

        try {
            await api.delete(`/bookings/${id}`);

            alert('Booking cancelled successfully!');

            await fetchData();

        } catch (error) {
            console.error('Cancel Booking Error:', error);

            alert(
                error.response?.data?.message ||
                'Error cancelling booking'
            );
        }
    };



    if (loading) {
        return (
            <div className="text-center  text-white py-20 ">
                <h1 className='text-xl font-bold' > Loading Admin Panel......</h1>
            </div>
        );
    }



    const totalRevenue = bookings.reduce((sum, booking) => {
        if (
            booking.paymentStatus === 'paid' &&
            booking.status === 'confirmed'
        ) {
            return sum + Number(booking.amount || 0);
        }

        return sum;
    }, 0);


    const paidClients = new Set(
        bookings
            .filter(
                booking =>
                    booking.paymentStatus === 'paid' &&
                    booking.status === 'confirmed'
            )
            .map(booking => booking.userId?._id)
            .filter(Boolean)
    ).size;


    const pendingRequests = bookings.filter(
        booking => booking.status === 'pending'
    ).length;
      
    const statCards = [
        {
            label:'Total Revenue',
            value:`₹${totalRevenue.toLocaleString('en-In')}`,
            icon:'₹',
            iconClass:'bg-emerald-100 text-emerald-700',
            valueClass:'text-emerald-600'
        },
        {
            label:'Paid Clients',
            value:paidClients,
            icon:'👤',
            iconClass:'bg-blue-100 text-blue-700',
            valueClass:'text-blue-600'
        },
        {
            label: 'Pending Requests',
            value: pendingRequests,
            icon: '⏳',
            iconClass: 'bg-amber-100 text-amber-700',
            valueClass: 'text-amber-600',
        }
    ] ; 


    return (
        <main className="min-h-screen mt-20 ml-0 sm:ml-60 lg:ml-70 mr-0 sm:mr-10 bg-black text-white">
            <div className="mx-auto max-w-7xl px-3 py-4 sm:px-5 sm:py-6 lg:px-8">

                {/* HERO */}
                <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0d] px-5 py-7 shadow-2xl sm:px-8 sm:py-9">
                    <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl" />
                    <div className="absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-purple-600/10 blur-3xl" />

                    <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <div>
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold text-gray-300">
                                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                                ADMIN CONTROL CENTER
                            </div>

                            <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                                Welcome back, {user?.name || 'Admin'}
                            </h1>

                            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400 sm:text-base">
                                Manage your events, monitor bookings and keep everything
                                running smoothly from one place.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => setShowEventForm(!showEventForm)}
                            className="w-full rounded-xl bg-white px-5 py-3.5 text-sm font-extrabold text-black shadow-lg transition hover:-translate-y-0.5 hover:bg-gray-200 active:translate-y-0 md:w-auto"
                        >
                            {showEventForm ? 'Close Event Form' : '+ Create New Event'}
                        </button>
                    </div>
                </section>

                {/* STATS */}
                <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {statCards.map(card => (
                        <div
                            key={card.label}
                            className="group rounded-2xl border border-white/10 bg-[#0d0d0d] p-5 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-[#111111] sm:p-6"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-gray-500">
                                        {card.label}
                                    </p>
                                    <p className={`mt-2 text-3xl font-black ${card.valueClass}`}>
                                        {card.value}
                                    </p>
                                </div>

                                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg font-black ${card.iconClass}`}>
                                    {card.icon}
                                </div>
                            </div>
                        </div>
                    ))}
                </section>

                {/* CREATE EVENT */}
                {showEventForm && (
                    <section className="mt-5 rounded-3xl border border-white/10 bg-[#0d0d0d] p-5 shadow-2xl sm:p-7">
                        <div className="mb-6">
                            <p className="text-xs font-bold uppercase tracking-widest text-indigo-400">
                                Event Management
                            </p>
                            <h2 className="mt-1 text-2xl font-black tracking-tight text-white">
                                Create New Event
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                Add the details attendees will see on your event page.
                            </p>
                        </div>

                        <form
                            onSubmit={handleCreateEvent}
                            className="grid grid-cols-1 gap-5 md:grid-cols-2"
                        >
                            {[
                                ['title', 'Event Title', 'text', 'e.g. React Developer Meetup'],
                                ['category', 'Category', 'text', 'e.g. Tech, Music, Workshop'],
                                ['date', 'Event Date', 'date', ''],
                                ['location', 'Location', 'text', 'e.g. Nagpur, Maharashtra'],
                                ['totalSeats', 'Total Seats', 'number', 'e.g. 100'],
                                ['ticketPrice', 'Ticket Price', 'number', '0 for free'],
                            ].map(([name, label, type, placeholder]) => (
                                <label key={name} className="block">
                                    <span className="mb-2 block text-sm font-bold text-gray-300">
                                        {label}
                                    </span>
                                    <input
                                        required
                                        type={type}
                                        min={type === 'number' ? '0' : undefined}
                                        placeholder={placeholder}
                                        value={formData[name]}
                                        onChange={e =>
                                            setFormData({
                                                ...formData,
                                                [name]: e.target.value,
                                            })
                                        }
                                        className="w-full rounded-xl border border-white/10 bg-black px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-indigo-500 focus:bg-[#080808] focus:ring-4 focus:ring-indigo-500/10"
                                    />
                                </label>
                            ))}

                            <label className="block md:col-span-2">
                                <span className="mb-2 block text-sm font-bold text-gray-300">
                                    Image URL <span className="font-normal text-gray-600">(optional)</span>
                                </span>
                                <input
                                    type="text"
                                    placeholder="https://example.com/event-image.jpg"
                                    value={formData.image}
                                    onChange={e =>
                                        setFormData({
                                            ...formData,
                                            image: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border border-white/10 bg-black px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                                />
                            </label>

                            <label className="block md:col-span-2">
                                <span className="mb-2 block text-sm font-bold text-gray-300">
                                    Description
                                </span>
                                <textarea
                                    required
                                    rows="5"
                                    placeholder="Tell attendees what makes this event special..."
                                    value={formData.description}
                                    onChange={e =>
                                        setFormData({
                                            ...formData,
                                            description: e.target.value,
                                        })
                                    }
                                    className="w-full resize-none rounded-xl border border-white/10 bg-black px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                                />
                            </label>

                            <button
                                type="submit"
                                className="md:col-span-2 w-full rounded-xl bg-white py-3.5 text-sm font-extrabold text-black shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-500 hover:text-white active:translate-y-0"
                            >
                                Publish Event →
                            </button>
                        </form>
                    </section>
                )}

                {/* EVENTS + BOOKINGS */}
                <section className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-2">

                    {/* EVENTS */}
                    <div className="min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0d] shadow-2xl">
                        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5 sm:px-6">
                            <div>
                                <h2 className="text-xl font-black text-white">All Events</h2>
                                <p className="mt-1 text-xs text-gray-500">Manage published events</p>
                            </div>

                            <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-sm font-black text-indigo-400">
                                {events.length}
                            </span>
                        </div>

                        <div className="max-h-[650px] overflow-y-auto">
                            {events.length === 0 ? (
                                <div className="px-6 py-14 text-center">
                                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black text-2xl">
                                        📅
                                    </div>
                                    <p className="font-bold text-gray-300">No events yet</p>
                                    <p className="mt-1 text-sm text-gray-600">
                                        Create your first event above.
                                    </p>
                                </div>
                            ) : (
                                <ul className="divide-y divide-white/5">
                                    {events.map(event => (
                                        <li
                                            key={event._id}
                                            className="p-5 transition hover:bg-white/[0.02] sm:p-6"
                                        >
                                            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                                <div className="min-w-0">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <h4 className="truncate text-base font-extrabold text-white">
                                                            {event.title}
                                                        </h4>

                                                        <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                                                            {event.category}
                                                        </span>
                                                    </div>

                                                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-gray-500">
                                                        <span>📅 {new Date(event.date).toLocaleDateString()}</span>
                                                        <span>
                                                            <span
                                                                className={`mr-1.5 inline-block h-2 w-2 rounded-full ${
                                                                    event.availableSeats > 0
                                                                        ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]'
                                                                        : 'bg-red-500'
                                                                }`}
                                                            />
                                                            {event.availableSeats}/{event.totalSeats} seats
                                                        </span>
                                                        <span>📍 {event.location}</span>
                                                    </div>
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={() => handleDeleteEvent(event._id)}
                                                    className="w-full shrink-0 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-2.5 text-sm font-bold text-red-400 transition hover:bg-red-500 hover:text-white sm:w-auto"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>

                    {/* BOOKINGS */}
                    <div className="min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0d] shadow-2xl">
                        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5 sm:px-6">
                            <div>
                                <h2 className="text-xl font-black text-white">Booking Requests</h2>
                                <p className="mt-1 text-xs text-gray-500">Review and approve attendees</p>
                            </div>

                            <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-sm font-black text-amber-400">
                                {bookings.length}
                            </span>
                        </div>

                        <div className="max-h-[650px] overflow-y-auto">
                            {bookings.length === 0 ? (
                                <div className="px-6 py-14 text-center">
                                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black text-2xl">
                                        🎟️
                                    </div>
                                    <p className="font-bold text-gray-300">No bookings yet</p>
                                    <p className="mt-1 text-sm text-gray-600">
                                        Booking requests will appear here.
                                    </p>
                                </div>
                            ) : (
                                <ul className="divide-y divide-white/5">
                                    {bookings.map(booking => {
                                        const statusClass =
                                            booking.status === 'confirmed'
                                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                                : booking.status === 'cancelled'
                                                ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                                                : 'bg-amber-500/10 text-amber-400 border border-amber-500/20';

                                        const borderClass =
                                            booking.status === 'confirmed'
                                                ? 'border-l-emerald-400'
                                                : booking.status === 'cancelled'
                                                ? 'border-l-red-400'
                                                : 'border-l-amber-400';

                                        return (
                                            <li
                                                key={booking._id}
                                                className={`border-l-4 ${borderClass} p-5 transition hover:bg-white/[0.02] sm:p-6`}
                                            >
                                                <div className="flex flex-col gap-3">
                                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                                        <div className="min-w-0">
                                                            <p className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                                                                {booking.eventId?.title || 'Deleted Event'}
                                                            </p>

                                                            <h4 className="mt-1 break-words text-base font-extrabold text-white">
                                                                {booking.userId?.name || 'Unknown User'}
                                                            </h4>

                                                            <p className="mt-1 break-all text-xs text-gray-600">
                                                                {booking.userId?.email || 'No email'}
                                                            </p>
                                                        </div>

                                                        <div className="flex flex-wrap gap-2 sm:justify-end">
                                                            <span className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${statusClass}`}>
                                                                {booking.status}
                                                            </span>

                                                            {booking.status !== 'cancelled' && (
                                                                <span
                                                                    className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${
                                                                        booking.paymentStatus === 'paid'
                                                                            ? 'border border-indigo-500/20 bg-indigo-500/10 text-indigo-400'
                                                                            : 'border border-white/10 bg-white/5 text-gray-500'
                                                                    }`}
                                                                >
                                                                    {(booking.paymentStatus || 'not_paid').replace('_', ' ')}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/5 bg-black p-3 text-xs sm:grid-cols-3">
                                                        <div>
                                                            <p className="font-bold uppercase tracking-wider text-gray-600">Amount</p>
                                                            <p className={`mt-1 font-extrabold ${
                                                                Number(booking.amount || 0) === 0
                                                                    ? 'text-emerald-400'
                                                                    : 'text-white'
                                                            }`}>
                                                                {Number(booking.amount || 0) === 0
                                                                    ? 'Free'
                                                                    : `₹${Number(booking.amount).toLocaleString('en-IN')}`}
                                                            </p>
                                                        </div>

                                                        <div>
                                                            <p className="font-bold uppercase tracking-wider text-gray-600">Booked</p>
                                                            <p className="mt-1 font-semibold text-gray-300">
                                                                {booking.bookedAt
                                                                    ? new Date(booking.bookedAt).toLocaleDateString()
                                                                    : 'N/A'}
                                                            </p>
                                                        </div>

                                                        <div>
                                                            <p className="font-bold uppercase tracking-wider text-gray-600">Seats Left</p>
                                                            <p className={`mt-1 font-extrabold ${
                                                                booking.eventId?.availableSeats > 0
                                                                    ? 'text-emerald-400'
                                                                    : 'text-red-400'
                                                            }`}>
                                                                {booking.eventId
                                                                    ? `${booking.eventId.availableSeats}/${booking.eventId.totalSeats}`
                                                                    : 'N/A'}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    {booking.status === 'pending' && (
                                                        <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-3">
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleConfirmBooking(booking._id, 'paid')
                                                                }
                                                                className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-2.5 text-xs font-extrabold text-emerald-400 transition hover:bg-emerald-500 hover:text-black"
                                                            >
                                                                ✓ Approve Paid
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleConfirmBooking(booking._id, 'not_paid')
                                                                }
                                                                className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs font-extrabold text-gray-300 transition hover:bg-white hover:text-black"
                                                            >
                                                                ✓ Approve
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleCancelBooking(booking._id)
                                                                }
                                                                className="rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2.5 text-xs font-extrabold text-red-400 transition hover:bg-red-500 hover:text-white"
                                                            >
                                                                ✕ Reject
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default AdminDashboard;