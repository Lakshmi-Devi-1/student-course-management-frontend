import "./Navbar.css";
import {Link} from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">

            <div className="logo">
                Student Course Management
            </div>

            <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/students">Student</Link>
            <Link to="/courses">Course</Link>
            <Link to="/enrollments">Enrollment</Link>
            </div>

        </nav>
    );
}

export default Navbar;