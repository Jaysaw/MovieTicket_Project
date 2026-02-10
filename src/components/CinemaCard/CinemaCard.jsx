import "./CinemaCard.scss";

const CinemaCard = ({ cinema, onSelect }) => {
    return (
        <div className="cinema-card neon-pulse" onClick={onSelect}>
            <h3>{cinema.name}</h3>
            <p>{cinema.location}</p>
        </div>
    );
};

export default CinemaCard;
