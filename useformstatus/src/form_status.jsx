import { useFormStatus } from "react-dom";

// Child component rendered INSIDE the <form>
function SubmitButton() {
    // Automatically reads the submission status of the nearest parent <form>
    const { pending } = useFormStatus();

    return (
        <button type="submit" disabled={pending}>
            {pending ? "Saving Data..." : "Save"}
        </button>
    );
}

export default function FormStatusDemo() {
    async function saveForm() {
        await new Promise((res) => setTimeout(res, 1500));
        alert("Form saved!");
    }

    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h2>7. useFormStatus Example</h2>
            <form action={saveForm}>
                <input type="text" placeholder="Project Title" required style={{ marginRight: "8px" }} />
                <SubmitButton />
            </form>
        </div>
    );
}