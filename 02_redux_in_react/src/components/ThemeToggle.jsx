import { useDispatch , useSelector} from "react-redux";

export default function ThemeToggle() {
    const theme = useSelector((state) => state.theme);
    const dispatch = useDispatch();

    return (
        <div>
            <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}>
                Theme: {theme}
            </button>
        </div>
    )
}