import { useCounter } from "../../hooks/simple-hook/useCounter";

function Counter() {
  const { count, decrement, increment } = useCounter();

  return (
    <div>
      <h2 data-testid="count">{count}</h2>
      <button onClick={increment} data-testid="+">
        +
      </button>
      <button onClick={decrement} data-testid="-">
        -
      </button>
    </div>
  );
}

export default Counter;
