import { useState, useOptimistic } from "react";

export default function OptimisticDemo() {
    const [messages, setMessages] = useState(["Hello!"]);
    // optimisticMessages mirrors 'messages' until addOptimisticMessage is called
    const [optimisticMessages, addOptimisticMessage] = useOptimistic(
        messages,
        (currentState, newMessage) => [...currentState, newMessage]
    );

    const handleSend = async (formData) => {
        const text = formData.get("msg");
        if (!text) return;

        // 1. Show the message immediately in the UI
        addOptimisticMessage(`${text} (Sending...)`);

        // 2. Simulate a 1.5-second network save
        await new Promise((res) => setTimeout(res, 1500));

        // 3. Commit the real message once saved
        setMessages((prev) => [...prev, text]);
    };

    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h2>6. useOptimistic Example</h2>
            <form action={handleSend}>
                <input type="text" name="msg" placeholder="Type a message..." />
                <button type="submit" style={{ marginLeft: "8px" }}>Send</button>
            </form>
            <ul>
                {optimisticMessages.map((m, i) => (
                    <li key={i}>{m}</li>
                ))}
            </ul>
        </div>
    );
}