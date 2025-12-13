import { useApp } from "../context/AppContext";
// above line is using the useApp / useStore(in case of redux) for the global states access and update functions


export default function Counter() {
    const { count, increment , decrement } = useApp();   // values destructured from the global store : useApp() 
    return (
        <div>
            <h2>Count: {count}</h2>
            <button onClick={increment}>+</button>
            <button onClick={decrement}>-</button>
        </div>
    )
}