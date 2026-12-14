import { configureStore, createSlice } from "@reduxjs/toolkit";
import { Provider, useSelector, useDispatch } from "react-redux";

// STEP 1: Create a Slice (combines initial state, reducers, and auto-generated actions)[cite: 1]
const counterSlice = createSlice({
    name: "counter",
    initialState: { value: 0 },
    reducers: {
        // Redux Toolkit uses Immer internally, allowing safe "mutating" syntax[cite: 1]
        increment: (state) => {
            state.value += 1;
        },
        decrement: (state) => {
            state.value -= 1;
        },
        incrementByAmount: (state, action) => {
            state.value += action.payload;
        }
    }
});

// Export the auto-generated action creators[cite: 1]
const { increment, decrement, incrementByAmount } = counterSlice.actions;

// STEP 2: Configure the central Redux Store[cite: 1]
const store = configureStore({
    reducer: {
        counter: counterSlice.reducer
    }
});

// STEP 3: Component reading and updating global Redux state[cite: 1]
function CounterView() {
    // useSelector extracts data from the Redux store state[cite: 1]
    const count = useSelector((state) => state.counter.value);
    // useDispatch gives access to the store's dispatch method[cite: 1]
    const dispatch = useDispatch();

    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h2>5. Redux Toolkit Counter</h2>
            <p>Global Store Count: <strong>{count}</strong></p>

            {/* Dispatch actions to modify the global state[cite: 1] */}
            <button onClick={() => dispatch(increment())} style={{ marginRight: "8px" }}>
                +1
            </button>
            <button onClick={() => dispatch(decrement())} style={{ marginRight: "8px" }}>
                -1
            </button>
            <button onClick={() => dispatch(incrementByAmount(5))}>
                +5 (Payload)
            </button>
        </div>
    );
}

// STEP 4: Wrap the root component in <Provider> so all child components can access the store[cite: 1]
export default function ReduxToolkitDemo() {
    return (
        <Provider store={store}>
            <CounterView />
        </Provider>
    );
}