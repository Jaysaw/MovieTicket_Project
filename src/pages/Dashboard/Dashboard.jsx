import { useEffect, useState } from "react";
import { fetchMovies } from "../../services/movieService";
import MovieCard from "../../components/MovieCard/MovieCard";
import "./Dashboard.scss";

const cities = ["Delhi", "Mumbai", "Bangalore", "Chennai", "Hyderabad"];

const Dashboard = () => {
    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState("");
    const [city, setCity] = useState("");

    useEffect(() => {
        fetchMovies().then(setMovies);
    }, []);

    const filteredMovies = movies.filter((movie) =>
        movie.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="dashboard">
            <h1 className="now-showing">Now Showing 🎥</h1>


            <div className="filters">
                <input
                    type="text"
                    placeholder="Search Movie..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select value={city} onChange={(e) => setCity(e.target.value)}>
                    <option value="">Select City</option>
                    {cities.map((c) => (
                        <option key={c}>{c}</option>
                    ))}
                </select>
            </div>

            <div className="movie-grid">
                {filteredMovies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} city={city} />
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
