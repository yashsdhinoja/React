import React, { Component } from "react";

// Error Boundary Class Component
class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, errorMessage: "" };
    }

    // Update state so the next render shows the fallback UI
    static getDerivedStateFromError(error) {
        return { hasError: true, errorMessage: error.message };
    }

    // Log error details
    componentDidCatch(error, info) {
        console.error("Caught by Class ErrorBoundary:", error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{ color: "red", border: "1px solid red", padding: "10px" }}>
                    <h3>Something went wrong!</h3>
                    <p>{this.state.errorMessage}</p>
                </div>
            );
        }
        return this.props.children;
    }
}

// Component that intentionally crashes
function BuggyWidget() {
    throw new Error("Crash inside BuggyWidget!");
}

export default function ClassErrorDemo() {
    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h2>8. Error Boundary (Class Component)</h2>
            <ErrorBoundary>
                <BuggyWidget />
            </ErrorBoundary>
        </div>
    );
}