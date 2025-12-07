import { createContext, useContext, useState } from "react";


// you can think of the AppContext as same as the useStore() in the redux
const AppContext = createContext();   


// AppProvider is the wrapper component here passing the values to the children components and the two states (count and theme) defined here are the global states 
export const AppProvider = ({ children }) => {
    // global states 
    const [count, setCount] = useState(0);
    const [theme, setTheme] = useState("light")

    // global state updating functions 
    const increment = () => setCount((c) => c + 1);
    const decrement = () => setCount((c) => c - 1); 
    const toggleTheme = () => 
        setTheme((t) => (t === 'light' ? 'dark' : 'light' )); 

  return (
    // wrapped values passed to the children through AppContextProvider / store
    <AppContext.Provider
        value={{ count, theme , increment , decrement, toggleTheme }} >
            {children}  
              {/* these children props are coming from the App.jsx , whatever components in the app.jsx can use the above values  */}
        </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext);  
