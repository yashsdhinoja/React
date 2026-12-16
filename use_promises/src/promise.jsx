import { use, Suspense } from "react";

// Create a promise outside the component so it isn't recreated on every render
const messagePromise = new Promise((resolve) => {
    setTimeout(() => {
        resolve("Data resolved from Promise using use()!");
    }, 1500);
});

function MessageDisplay({ promise }) {
    // use() suspends this component until the promise resolves
    const message = use(promise);
    return <p><strong>{message}</strong></p>;
}

export default function UsePromiseDemo() {
    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h2>10. use(Promise) Example</h2>
            <Suspense fallback={<p>Waiting for promise to resolve...</p>}>
                <MessageDisplay promise={messagePromise} />
            </Suspense>
        </div>
    );
}