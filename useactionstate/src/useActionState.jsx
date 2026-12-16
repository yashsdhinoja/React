import { useActionState } from "react";

// Action function receives previous state and optional payload
async function incrementCounter(prevState) {
    await new Promise((res) => setTimeout(res, 800)); // Simulate server delay
    return prevState + 1;
}

export default function ActionStateDemo() {
    // [currentState, dispatchAction, isPending]
    const [count, formAction, isPending] = useActionState(incrementCounter, 0);

    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h2>4. useActionState Example</h2>
            <p>Count: <strong>{count}</strong></p>
            {/* Pass formAction directly to the form's action attribute */}
            <form action={formAction}>
                <button type="submit" disabled={isPending}>
                    {isPending ? "Incrementing..." : "Increment Async"}
                </button>
            </form>
        </div>
    );
}