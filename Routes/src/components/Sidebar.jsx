import { NavLink } from "react-router-dom";

function sidebar() {
    return(
        <div className="sidebar">
            <h3>Menu</h3>

            <NavLink to="/login">Login</NavLink>
            <NavLink to="/radio">Radio</NavLink>
            <NavLink to="/about">About Us</NavLink>
        
        </div>
    );
}

export default sidebar;