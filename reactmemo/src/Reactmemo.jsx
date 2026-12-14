import React, { useState } from "react";

// Wrap the child component in React.memo
// It will ONLY re-render if the 'name' prop changes
const ChildGreeting = React.memo(function ChildGreeting({ name }) {
    console.log("ChildGreeting rendered!");
    return <h3>Hello, {name}! (Check console for render logs)</h3>;
});

function ReactMemoDemo() {
    const [count, setCount] = useState(0);
    const [userName, setUserName] = useState("Student");

    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h2>3. React.memo</h2>

            {/* Updating 'count' re-renders Parent, but ChildGreeting is skipped because 'name' didn't change */}
            <button onClick={() => setCount(count + 1)}>
                Increment Parent Count: {count}
            </button>

            <br /><br />

            {/* Updating 'userName' changes the prop passed to ChildGreeting, triggering a child re-render */}
            <button onClick={() => setUserName(userName === "Student" ? "Developer" : "Student")}>
                Change Name Prop
            </button>

            <ChildGreeting name={userName} />
        </div>
    );
}

export default ReactMemoDemo;