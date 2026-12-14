import { useState, useTransition } from "react";

export default function TransitionDemo() {
    const [input, setInput] = useState("");
    const [list, setList] = useState([]);
    const [isPending, startTransition] = useTransition();
    const handleChange = (e) => {
        const value = e.target.value;
        setInput(value);
        startTransition(() => {
            const items = [];
            for (let i = 0; i < 5000; i++) {
                items.push(`${value} - Item ${i + 1}`);
            }
            setList(items);
        });
    };

    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h2>3. useTransition Example</h2>
            <input type="text" value={input} onChange={handleChange} placeholder="Type fast to test..."/>
            {isPending ? (
                <p>Updating list...</p>
            ) : (
                <ul>
                    {list.slice(0, 5).map((item, idx) => (
                        <li key={idx}>{item}</li>
                    ))}
                </ul>
            )}
        </div>
    );

}