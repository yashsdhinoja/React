// Import useRef from React to create references to DOM elements or mutable values
import { useRef } from "react";

function FocusInput() {
    // STEP 1: Initialize a ref object with 'null'
    // React will assign the actual DOM element to inputRef.current once rendered
    const inputRef = useRef(null);

    // Event handler function triggered when the button is clicked[cite: 1, 2]
    const handleFocus = () => {
        // STEP 3: Access the underlying HTML <input> node via '.current'
        // Call the native browser DOM method .focus() to place the cursor inside the box
        inputRef.current.focus();
    };

    // Return the JSX structure to render the UI[cite: 1, 2]
    return (
        // Inline styling uses a JavaScript object with camelCase property names[cite: 2]
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h2>useRef Hook Example</h2>

            {/* STEP 2: Attach the 'inputRef' to this specific input element using the 'ref' attribute */}
            <input 
                ref={inputRef} 
                type="text" 
                placeholder="Click the button to focus me..." 
                style={{ padding: "8px", marginRight: "10px" }}
            />

            {/* Attach the handleFocus function to the camelCase onClick event[cite: 1, 2] */}
            <button onClick={handleFocus} style={{ padding: "8px 12px" }}>
                Focus the Input
            </button>
        </div>
    );
}

// Export the component so it can be imported into main.jsx
export default FocusInput;