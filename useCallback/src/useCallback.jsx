import React, { useState, useCallback } from "react";

const ActionButton = React.memo(function ActionButton({ onActive }){
    console.log("ActiveButton rendered!!")
    return <button onClick={onActive}>Click Child Action</button>;
});

function UseCallbackDemo() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState("");

    const handleIncrement = useCallback(() => {
        setCount((prevCount) => prevCount + 1);
    }, []);

    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif"}}>
            <h2>4. useCallback Hook</h2>
            <p>Count: <strong>{count}</strong></p>
            {/* Passing the memoized function to the memoized child */}
            <ActionButton onAction={handleIncrement}/>

            <br /><br />

            {/* Typing in this input re-renders UseCallbackDemo, but ActionButton does NOT re-render because handleIncrement's reference is unchanged */}
            <input 
            type="text"
            placeholder="Type here without re-rendering child..."
            value={text}
            onChange={(e) => setText(e.target.value)} />

        </div>
    )

}

export default UseCallbackDemo;