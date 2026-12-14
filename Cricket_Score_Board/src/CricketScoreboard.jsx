// Import the useState hook from React to manage live match data[cite: 1, 2]
import { useState } from "react";
// Import the external CSS file to style the scoreboard
import "./CricketScoreboard.css";

function CricketScoreboard() {
    // State variables to track total runs, wickets fallen, and legal balls bowled[cite: 1, 3]
    const [runs, setRuns] = useState(0);
    const [wickets, setWickets] = useState(0);
    const [balls, setBalls] = useState(0);

    // Check if the innings is over (maximum 10 wickets in cricket)
    const isAllOut = wickets >= 10;

    // Function to add runs (1, 2, 3, 4, or 6) and increment the legal ball count
    const handleAddRuns = (runValue) => {
        if (isAllOut) return; // Stop updating if the team is already all out
        setRuns(runs + runValue);
        setBalls(balls + 1);
    };

    // Function to record a dot ball (0 runs, 1 legal ball bowled)
    const handleDotBall = () => {
        if (isAllOut) return;
        setBalls(balls + 1);
    };

    // Function to record a wicket (increments wickets by 1 and counts as a legal delivery)
    const handleWicket = () => {
        if (isAllOut) return;
        setWickets(wickets + 1);
        setBalls(balls + 1);
    };

    // Function to record Extras (Wide or No-Ball: adds 1 run WITHOUT counting as a legal ball)
    const handleExtra = () => {
        if (isAllOut) return;
        setRuns(runs + 1);
    };

    // Function to reset all state variables back to 0 for a new match
    const handleReset = () => {
        setRuns(0);
        setWickets(0);
        setBalls(0);
    };

    // Calculate completed overs and remaining balls (e.g., 8 balls = 1.2 overs)
    const completedOvers = Math.floor(balls / 6);
    const remainingBalls = balls % 6;

    // Return the JSX structure using 'className' to bind external CSS rules[cite: 2]
    return (
        <div className="scoreboard-container">
            <h2 className="title">Live Cricket Scoreboard</h2>

            {/* Main Score Display Card */}
            <div className="score-display">
                <div className="main-score">
                    {runs} / {wickets}
                </div>
                <div className="overs-text">
                    Overs: <strong>{completedOvers}.{remainingBalls}</strong>
                </div>
            </div>

            {/* Conditional rendering: Show 'ALL OUT' banner only when wickets reach 10 */}
            {isAllOut && <p className="all-out-banner">INNINGS OVER - ALL OUT!</p>}

            {/* Control Buttons Panel */}
            <div className="controls">
                {/* Run scoring buttons using camelCase onClick events[cite: 3] */}
                <button className="btn run-btn" onClick={handleDotBall} disabled={isAllOut}>0 (Dot)</button>
                <button className="btn run-btn" onClick={() => handleAddRuns(1)} disabled={isAllOut}>+1</button>
                <button className="btn run-btn" onClick={() => handleAddRuns(2)} disabled={isAllOut}>+2</button>
                <button className="btn run-btn" onClick={() => handleAddRuns(3)} disabled={isAllOut}>+3</button>
                <button className="btn boundary-btn" onClick={() => handleAddRuns(4)} disabled={isAllOut}>4 (Four)</button>
                <button className="btn boundary-btn" onClick={() => handleAddRuns(6)} disabled={isAllOut}>6 (Six)</button>

                {/* Extras & Wicket buttons */}
                <button className="btn extra-btn" onClick={handleExtra} disabled={isAllOut}>Wide / NB (+1)</button>
                <button className="btn wicket-btn" onClick={handleWicket} disabled={isAllOut}>Wicket</button>
            </div>

            {/* Reset Match Button */}
            <button className="btn reset-btn" onClick={handleReset}>Reset Match</button>
        </div>
    );
}

// Export the component so it can be imported in main.jsx
export default CricketScoreboard;