import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function About() {
    const { username } = useContext(useContext);
    return (
        <div>
            <h2>About Us</h2>
            <h3>Welcome {username || "Guest"}!</h3>
            <p>This is React Application developed using Context API and React Router.</p>
        </div>
    );
}

export default About;