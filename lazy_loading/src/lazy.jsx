import { useState, lazy, Suspense } from "react";

// Dynamically import the component only when needed
// Note: In a real project, HeavyChart would be in a separate file (e.g., './HeavyChart.jsx')
const HeavyChart = lazy(() =>
    new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                default: () => <h3>Heavy Analytics Chart Loaded!</h3>
            });
        }, 1500); // Simulated 1.5s network delay
    })
);

export default function LazyDemo() {
    const [showChart, setShowChart] = useState(false);

    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h2>2. Lazy Loading Example</h2>
            <button onClick={() => setShowChart(true)}>Load Chart</button>

            {/* Lazy components MUST be wrapped inside <Suspense> */}
            {showChart && (
                <Suspense fallback={<p>Downloading chart component...</p>}>
                    <HeavyChart />
                </Suspense>
            )}
        </div>
    );
}