import { useAppStore } from "../store/useAppStore"

export default function ThemeToggle() {
    const { theme, toggleTheme } = useAppStore()
  return (
    <div  style={{ padding: "20px" }}>
      
      <button onClick={toggleTheme}>Toggle Theme:</button>
      <h2> {theme}</h2>
    </div>
  )
}
