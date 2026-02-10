import { useNavigate } from "react-router-dom";
import { logoutUser, getLoggedInUser } from "../../utils/localStorage";
import "./Navbar.scss";

const Navbar = () => {
    const navigate = useNavigate();
    const user = getLoggedInUser();

    const handleLogout = () => {
        logoutUser();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <h2 onClick={() => navigate("/dashboard")}>MovieHouse</h2>

            <div className="nav-right">
                <span>{user?.name}</span>
                <button onClick={handleLogout}>Logout</button>
            </div>
        </nav>
    );
};

export default Navbar;
