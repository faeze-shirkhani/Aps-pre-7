import { useDispatch, useSelector } from "react-redux";
import { INCREMENT, DECREMENT, RESET } from "./redux/actions/actionTypes";
function App() {
  const store = useSelector((state) => state.count);
  const dispatch = useDispatch();
  return (
    <div
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <h1>{store}</h1>
      <button
        onClick={() => dispatch({ type: INCREMENT })}
        style={{
          marginBottom: "12px",
          background: "lightGreen",
          border: "none",
          padding: "6px",
        }}
      >
        Increment
      </button>
      <button
        onClick={() => dispatch({ type: DECREMENT })}
        style={{
          marginBottom: "12px",
          background: "Red",
          border: "none",
          padding: "6px",
        }}
      >
        Decrement
      </button>
      <button
        onClick={() => dispatch({ type: RESET })}
        style={{ marginBottom: "12px", border: "none", padding: "6px" }}
      >
        Reset
      </button>
    </div>
  );
}

export default App;
