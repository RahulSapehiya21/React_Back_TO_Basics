import { useApp } from "../context/AppContext";
// above line is using the useApp / useStore(in case of redux) for the global states access and update functions


export default function ThemeToggle() {
    const {theme, toggleTheme } = useApp();   // values destructured from the global store : useApp() 

    return (
        <button onClick={toggleTheme}>
            Theme: {theme}
        </button>
    )
}