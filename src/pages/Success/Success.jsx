import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getLoggedInUser } from "../../utils/localStorage";
import "./Success.scss";

const Success = () => {
    const navigate = useNavigate();
    const [booking, setBooking] = useState(null);

    useEffect(() => {
        const bookings =
            JSON.parse(localStorage.getItem("bookings")) || [];

        if (bookings.length > 0) {
            setBooking(bookings[bookings.length - 1]);
        }

        const timer = setTimeout(() => {
            navigate("/dashboard");
        }, 6000);

        return () => clearTimeout(timer);
    }, [navigate]);

    if (!booking) return null;

    return (
        <div className="success-container">
            <div className="success-card">
                <h1>🎉 Booking Confirmed!</h1>

                <div className="details">
                    <p><span>User:</span> {booking.user}</p>
                    <p><span>Movie:</span> {booking.movie}</p>
                    <p><span>City:</span> {booking.city}</p>
                    <p><span>Cinema:</span> {booking.cinema}</p>
                    <p><span>Date:</span> {booking.date}</p>
                    <p><span>Time:</span> {booking.time}</p>
                </div>

                <p className="redirect">
                    Redirecting to Dashboard...
                </p>
            </div>
        </div>
    );
};

export default Success;
