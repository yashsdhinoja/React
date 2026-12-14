// Import createContext to create the global state container, 
// useContext to read that state, and useState to make it dynamic[cite: 1, 2]
import { createContext, useContext, useState } from "react";

// STEP 1: Create the Context object
// You can pass a default value (e.g., 'light') as a fallback
const ThemeContext = createContext();

// STEP 2: Create a deeply nested child component that needs the shared data
function Toolbar() {
    // Renders a child button without passing any props to it
    return (
        <div style={{ marginTop: "15px" }}>
            <ThemeButton />
        </div>
    );
}

// STEP 3: Consume the Context inside the target child component
function ThemeButton() {
    // Use the useContext hook to directly access the values provided by ThemeContext
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        // Dynamically style the button based on the current context theme
        <button
            onClick={toggleTheme}
            style={{
                padding: "10px 15px",
                cursor: "pointer",
                backgroundColor: theme === "light" ? "#222" : "#fff",
                color: theme === "light" ? "#fff" : "#222",
                border: "1px solid #888"
            }}
        >
            Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>
    );
}

// Main Parent Component
function ThemeApp() {
    // Manage the actual theme state in the top-level parent component
    const [theme, setTheme] = useState("light");

    // Function to flip the theme between 'light' and 'dark'
    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
    };

    // Define styles for the main container based on the current theme
    const appStyle = {
        padding: "30px",
        fontFamily: "sans-serif",
        backgroundColor: theme === "light" ? "#f4f4f4" : "#1e1e1e",
        color: theme === "light" ? "#000000" : "#ffffff",
        minHeight: "200px"
    };

    return (
        // STEP 4: Wrap the component tree in <ThemeContext.Provider>[cite: 1]
        // Pass both the 'theme' state and 'toggleTheme' function in the 'value' prop[cite: 1]
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <div style={appStyle}>
                <h2>Context API Theme Switcher</h2>
                <p>Current Active Theme: <strong>{theme.toUpperCase()}</strong></p>
                
                {/* Toolbar does not receive any props, yet its child ThemeButton accesses the theme[cite: 1] */}
                <Toolbar />
            </div>
        </ThemeContext.Provider>
    );
}

// Export the component so it can be rendered in main.jsx
export default ThemeApp;