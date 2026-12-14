import { useState } from "react";

// Custom Hook: Always starts with "use" so React can enforce Hook rules
function useToggle(initialValue = false) {
    // Manage the boolean state internally
    const [state, setState] = useState(initialValue);

    // Function to flip the boolean value between true and false
    const toggle = () => {
        setState((prev) => !prev);
    };

    // Return the current state and the toggle function
    return [state, toggle];
}

// Component consuming the Custom Hook
function CustomHookDemo() {
    // Call the custom hook just like useState
    const [isVisible, toggleVisibility] = useToggle(false);

    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h2>1. Custom Hook (useToggle)</h2>
            <button onClick={toggleVisibility}>
                {isVisible ? "Hide Details" : "Show Details"}
            </button>

            {/* Conditionally render the text based on the custom hook's state[cite: 2] */}
            {isVisible && <p>This content is toggled using a reusable Custom Hook!</p>}
        </div>
    );
}

export default CustomHookDemo;