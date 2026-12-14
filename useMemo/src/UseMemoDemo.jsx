import { useState, useMemo } from "react";

function UseMemoDemo() {
    const [number, setNumber] = useState(5);
    const [darkTheme, setDarkTheme] = useState(false);

    const slowDoubleNumber = (num) => {
        console.log("Running Expensive Calculation...");
        for (let i = 0; i < 100000000; i++) {}
        return num * 2;
    };

    const doubledNumber = useMemo(() => {
        return slowDoubleNumber(number);
    }, [number]);

    const themeStyles = {
        padding: "20px",
        fontFamily: "sans-serif",
        backgroundColor: darkTheme ? "#222" : "#fff",
        color: darkTheme ? "#fff" : "#000"
    };

    return (
        <div style={themeStyles}>
            <h2>2. useMemo Hook</h2>
            <input
                type="number"
                value={number}
                onChange={(e) => setNumber(parseInt(e.target.value) || 0)}
            />
            <p>Doubled Result: <strong>{doubledNumber}</strong></p>

            {/* Toggling the theme re-renders the component instantly without re-running the slow loop */}
            <button onClick={() => setDarkTheme((prev) => !prev)}>
                Toggle Theme
            </button>
        </div>
    );

}

export default UseMemoDemo;