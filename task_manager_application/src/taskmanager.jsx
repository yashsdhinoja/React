// Import the useState hook from React to manage component-specific data[cite: 1, 2]
import { useState } from "react";

function TaskManager() {
    // State to store the current text typed into the input box (initialized as an empty string so it stays controlled)[cite: 1, 2]
    const [taskInput, setTaskInput] = useState("");
    
    // State to store the list of tasks as an array of objects[cite: 1]
    const [tasks, setTasks] = useState([]);
    
    // State to store validation error messages[cite: 1]
    const [error, setError] = useState("");

    // Event handler function triggered when the form is submitted[cite: 1]
    const handleAddTask = (e) => {
        // Prevent the browser's default behavior of refreshing the page on form submission[cite: 1, 2]
        e.preventDefault();

        // Validation: Check if the input is empty or contains only whitespace[cite: 1]
        if (taskInput.trim() === "") {
            setError("Please enter a task!"); // Set the error message state[cite: 1]
            return; // Stop the function from adding an empty task[cite: 1]
        }

        // Clear any previous error messages[cite: 1]
        setError("");

        // Create a new task object with a unique ID, the input text, and a default completion status[cite: 1]
        const newTask = {
            id: Date.now(),
            text: taskInput,
            completed: false
        };

        // Update the tasks array using the spread operator (...) to keep existing tasks and append the new one[cite: 1]
        setTasks([...tasks, newTask]);

        // Reset the input field back to an empty string after adding the task[cite: 1]
        setTaskInput("");
    };

    // Function to toggle a task's completed status based on its unique ID[cite: 1]
    const toggleTask = (id) => {
        // Use .map() to create a new array; flip the 'completed' boolean only for the matching task ID[cite: 1]
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };

    // Function to delete a task from the list based on its unique ID[cite: 1]
    const deleteTask = (id) => {
        // Use .filter() to return a new array excluding the task with the matching ID[cite: 1]
        setTasks(tasks.filter((task) => task.id !== id));
    };

    // Return the JSX (HTML-like syntax) to render the UI[cite: 2]
    return (
        // Inline styling in React uses an object with camelCase property names[cite: 2]
        <div style={{ padding: "20px", fontFamily: "sans-serif", maxWidth: "400px" }}>
            <h2>Task Manager</h2>

            {/* Attach the handleAddTask function to the form's onSubmit event[cite: 1] */}
            <form onSubmit={handleAddTask}>
                <input
                    type="text"
                    placeholder="Enter a new task..."
                    // Bind the input's value to the taskInput state[cite: 1]
                    value={taskInput}
                    // Update taskInput state every time the user types (e.target.value captures the text)[cite: 1, 2]
                    onChange={(e) => setTaskInput(e.target.value)}
                />
                <button type="submit" style={{ marginLeft: "8px" }}>
                    Add Task
                </button>
            </form>

            {/* Conditional rendering: Display the error paragraph only if 'error' is not empty[cite: 1] */}
            {error && <p style={{ color: "red" }}>{error}</p>}

            {/* Unordered list to display the dynamic array of tasks[cite: 1] */}
            <ul style={{ listStyleType: "none", padding: 0, marginTop: "20px" }}>
                {/* Iterate over the tasks array using .map() to render each item dynamically[cite: 1, 2] */}
                {tasks.map((task) => (
                    // Every list item must have a unique 'key' attribute so React can track changes efficiently[cite: 1, 2]
                    <li
                        key={task.id}
                        style={{
                            marginBottom: "10px",
                            // Dynamically apply a strikethrough if the task is marked as completed[cite: 1]
                            textDecoration: task.completed ? "line-through" : "none"
                        }}
                    >
                        <input
                            type="checkbox"
                            // Checkboxes bind their state to the 'checked' attribute rather than 'value'[cite: 1]
                            checked={task.completed}
                            // Trigger toggleTask when the checkbox is clicked[cite: 1]
                            onChange={() => toggleTask(task.id)}
                        />
                        
                        <span style={{ margin: "0 10px" }}>{task.text}</span>

                        {/* Button with an inline arrow function to pass the specific task ID on click[cite: 1] */}
                        <button onClick={() => deleteTask(task.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

// Export the component so it can be imported in main.jsx
export default TaskManager;