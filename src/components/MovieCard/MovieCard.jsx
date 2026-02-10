import { useNavigate } from "react-router-dom";
import "./MovieCard.scss";

const MovieCard = ({ movie, city }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        if (!city) {
            alert("Please select a city first");
            return;
        }
        navigate(`/cinemas/${movie.id}`, {
            state: { movie, city },
        });
    };

    return (
        <div className="movie-card" onClick={handleClick}>
            <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
            />

            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>⭐ {movie.vote_average}</p>
                <p>Language: {movie.original_language.toUpperCase()}</p>
                <p>Year: {movie.release_date?.slice(0, 4)}</p>
            </div>
        </div>
    );
};

export default MovieCard;
