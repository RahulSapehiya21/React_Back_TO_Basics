import { useAppStore } from "../store/useAppStore";

export default function Counter() {
  const { count, increment, decrement } = useAppStore();

  return (
    <div >
      <h2>Count: {count}</h2>
      <button  style={{ padding: "20px" }} onClick={increment}>+</button>
      <button  style={{ padding: "20px" }} onClick={decrement}>-</button>
    </div>
  );
}
