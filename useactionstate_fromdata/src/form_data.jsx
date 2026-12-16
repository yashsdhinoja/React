import { useActionState } from "react";

async function loginAction(prevState, formData) {
    // Extract input values using the 'name' attribute
    const username = formData.get("username");
    await new Promise((res) => setTimeout(res, 800));

    if (!username || username.trim() === "") {
        return { error: "Username is required!", user: null };
    }
    return { error: null, user: username };
}

export default function ActionStateFormDataDemo() {
    const [state, formAction, isPending] = useActionState(loginAction, {
        error: null,
        user: null
    });

    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h2>5. useActionState (FormData)</h2>
            <form action={formAction}>
                <input type="text" name="username" placeholder="Enter username" />
                <button type="submit" disabled={isPending} style={{ marginLeft: "8px" }}>
                    {isPending ? "Submitting..." : "Submit"}
                </button>
            </form>

            {state.error && <p style={{ color: "red" }}>{state.error}</p>}
            {state.user && <p style={{ color: "green" }}>Welcome, {state.user}!</p>}
        </div>
    );
}