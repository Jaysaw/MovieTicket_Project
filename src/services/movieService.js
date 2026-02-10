const API_KEY = "ccb32db6e7c4e75822e95eba17875d4f";
const BASE_URL = "https://api.themoviedb.org/3";

export const fetchMovies = async () => {
    const res = await fetch(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`
    );
    const data = await res.json();
    return data.results;
};
