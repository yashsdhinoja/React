// Import the useReducer hook from React to manage structured state transitions
import { useReducer } from "react";

// STEP 1: Define the initial state object
const initialState = { count: 0 };

// STEP 2: Define the reducer function
// It takes the current 'state' and an 'action' object, and returns a brand-new state
function counterReducer(state, action) {
    // Evaluate the action's 'type' property to decide how to update the state[cite: 1]
    switch (action.type) {
        case "INCREMENT":
            // Return a new state object with 'count' increased by 1 (never mutate state directly)[cite: 1]
            return { count: state.count + 1 };

        case "DECREMENT":
            // Return a new state object with 'count' decreased by 1[cite: 1]
            return { count: state.count - 1 };

        case "RESET":
            // Return the state back to its original initial value[cite: 1]
            return initialState;

        default:
            // Always return the existing state in the default case to prevent undefined errors[cite: 1]
            return state;
    }
}

// Main Functional Component
function CounterReducer() {
    // STEP 3: Initialize useReducer[cite: 1]
    // 'state' holds the current state object ({ count: 0 })[cite: 1]
    // 'dispatch' is the function used to send action objects to the reducer[cite: 1]
    const [state, dispatch] = useReducer(counterReducer, initialState);

    // Return the JSX structure to render the UI[cite: 1, 2]
    return (
        // Inline styles in React use a JavaScript object with camelCase property names[cite: 2]
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h2>Counter Using useReducer</h2>

            {/* Display the current count value from the state object[cite: 1] */}
            <p style={{ fontSize: "20px" }}>
                Current Count: <strong>{state.count}</strong>
            </p>

            {/* React events use camelCase (onClick) and pass an arrow function to dispatch actions[cite: 1, 2] */}
            <button 
                onClick={() => dispatch({ type: "INCREMENT" })}
                style={{ marginRight: "8px", padding: "6px 12px" }}
            >
                Increment (+)
            </button>

            <button 
                onClick={() => dispatch({ type: "DECREMENT" })}
                style={{ marginRight: "8px", padding: "6px 12px" }}
            >
                Decrement (-)
            </button>

            <button 
                onClick={() => dispatch({ type: "RESET" })}
                style={{ padding: "6px 12px" }}
            >
                Reset
            </button>
        </div>
    );
}

// Export the component so it can be imported in main.jsx
export default CounterReducer;