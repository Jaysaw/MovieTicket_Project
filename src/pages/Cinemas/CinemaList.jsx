import { useLocation, useNavigate } from "react-router-dom";
import { cinemaData } from "../../utils/cinemaData";
import CinemaCard from "../../components/CinemaCard/CinemaCard";
import "./CinemaList.scss";

const CinemaList = () => {
    const { state } = useLocation();
    const navigate = useNavigate();

    const { movie, city } = state;
    const cinemas = cinemaData[city] || [];

    return (
        <div className="cinema-list">
            <h2>{movie.title} 🎬</h2>
            <p>Select a cinema in {city}</p>

            <div className="cinema-grid">
                {cinemas.map((cinema, index) => (
                    <CinemaCard
                        key={index}
                        cinema={cinema}
                        onSelect={() =>
                            navigate(`/show/${movie.id}/${cinema.name}`, {
                                state: { movie, cinema, city },
                            })
                        }
                    />
                ))}
            </div>
        </div>
    );
};

export default CinemaList;
