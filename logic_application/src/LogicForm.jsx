import { useState } from "react";

function LoginForm() {
    // State hooks to store user inputs and feedback messages
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    // Function to handle form submission
    const handleSubmit = (e) => {
        // Prevents the browser from refreshing the page on submit
        e.preventDefault(); 

        // Basic credential validation
        if (username === "admin" && password === "123") {
            setMessage("Login Successful");
        } else {
            setMessage("Invalid Username or Password");
        }
    };

    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h1>Login Form</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Username: </label>
                    <input 
                        type="text" 
                        placeholder="Enter Username" 
                        value={username}
                        onChange={(e) => setUsername(e.target.value)} 
                    />
                </div>
                <br />
                
                <div>
                    <label>Password: </label>
                    <input 
                        type="password" 
                        placeholder="Enter Password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)} 
                    />
                </div>
                <br />
                
                <button type="submit">Login</button>
            </form>
            
            <br />
            {/* Displays the success or error message dynamically */}
            {message && <p><strong>{message}</strong></p>}
        </div>
    );
}

export default LoginForm;