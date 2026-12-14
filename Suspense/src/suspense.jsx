import { Suspense } from "react";

// A simulated slow-loading component
function ProfileDetails() {
    return <p>User Profile Loaded: Meet (React Developer)</p>;
}

export default function SuspenseDemo() {
    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h2>1. Suspense Example</h2>
            {/* Suspense catches loading states of children and renders 'fallback' until ready */}
            <Suspense fallback={<p>Loading profile details...</p>}>
                <ProfileDetails />
            </Suspense>
        </div>
    );
}

