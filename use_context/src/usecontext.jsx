import { createContext, use } from "react";

// 1. Create a Context
const UserContext = createContext("Guest");

function Greeting({ isLoggedIn }) {
    // Unlike useContext(), use() CAN be called inside conditional statements
    if (isLoggedIn) {
        const username = use(UserContext);
        return <h3>Welcome back, {username}!</h3>;
    }

    return <h3>Please log in to continue.</h3>;
}

export default function UseContextDemo() {
    return (
        <UserContext.Provider value="Yash_Soni">
            <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
                <h2>11. use(Context) Example</h2>
                <Greeting isLoggedIn={true} />
                <Greeting isLoggedIn={false} />
            </div>
        </UserContext.Provider>
    );
}