import { useState } from "react";

export default function FunctionErrorDemo() {
    const [error, setError] = useState(null);
    const [data, setData] = useState(null);

    const fetchRiskyData = () => {
        try {
            setError(null);
            // Simulate a runtime error during an operation
            const responseOk = false;
            if (!responseOk) {
                throw new Error("Failed to fetch user records (500 Server Error)");
            }
            setData("User records loaded.");
        } catch (err) {
            // Capture the error in state to display a fallback UI
            setError(err.message);
        }
    };

    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h2>9. Error Handling (Function Component)</h2>
            <button onClick={fetchRiskyData}>Trigger Error</button>

            {error && (
                <div style={{ marginTop: "10px", color: "red", border: "1px solid red", padding: "10px" }}>
                    <strong>Error:</strong> {error}
                </div>
            )}
            {data && <p>{data}</p>}
        </div>
    );
}