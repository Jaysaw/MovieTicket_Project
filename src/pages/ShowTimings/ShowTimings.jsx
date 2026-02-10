import { useLocation, useNavigate } from "react-router-dom";
import { getLoggedInUser } from "../../utils/localStorage";
import "./ShowTimings.scss";

const timeSlots = ["10:00 AM", "1:00 PM", "4:00 PM", "7:00 PM"];

const ShowTimings = () => {
    const { state } = useLocation();
    const navigate = useNavigate();

    const { movie, cinema, city } = state;
    const user = getLoggedInUser();

    const today = new Date().toISOString().split("T")[0];

    const bookTicket = (time) => {
        const booking = {
            user: user.email,
            movie: movie.title,
            city,
            cinema: cinema.name,
            date: today,
            time,
        };

        const bookings =
            JSON.parse(localStorage.getItem("bookings")) || [];
        bookings.push(booking);
        localStorage.setItem("bookings", JSON.stringify(bookings));

        navigate("/success");
    };

    return (
        <div className="show-container">
            <h2>{movie.title}</h2>
            <p>{cinema.name} • {city}</p>

            <div className="date-box">
                <label>Show Date</label>
                <input type="date" value={today} disabled />
            </div>

            <h3>Select Time</h3>

            <div className="time-slots">
                {timeSlots.map((time) => (
                    <button key={time} onClick={() => bookTicket(time)}>
                        {time}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ShowTimings;
