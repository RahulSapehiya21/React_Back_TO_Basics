import { useDispatch, useSelector } from "react-redux";

export default function Counter() {
    const count = useSelector((state) => state.count);
    const dispatch = useDispatch(); 



    return (
        <div>
            <h2>Count : {count}</h2>
            <button onClick={() => dispatch({ type: "INC"})}>+</button>
            <button onClick={() => dispatch({ type: "DEC"})}>-</button>
        </div>
    )
}