import { useSelector, useDispatch } from "react-redux"
import { toggleTheme } from "../store/store"

export default function theme() {
    const theme = useSelector((state) => state.theme);
    const dispatch = useDispatch();

    return (
        <button onClick={() => dispatch(toggleTheme())}>Theme: {theme}</button>
    )
}