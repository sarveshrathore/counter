import useCounter from "../hooks/useCounter";

function Counter({ title, initialValue }) {
  const { count, increment, decrement, reset } = useCounter(initialValue);

  return (
    <div className="card">
      <h2>{title}</h2>

      <p className="count-display">{count}</p>

      <div className="controls">
        <button onClick={increment}>➕ Add</button>
        <button onClick={decrement}>➖ Remove</button>
        <button onClick={reset}>🔄 Reset</button>
      </div>
    </div>
  );
}

export default Counter;