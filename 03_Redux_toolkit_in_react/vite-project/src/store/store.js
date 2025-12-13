import { applyMiddleware, configureStore, createSlice } from "@reduxjs/toolkit"

const appSlice = createSlice({ 
    name: "app",
    initialState: {
        count: 0,
        theme: "light",
    },

    reducers: {
        increment: (state) => { state.count++ },
        decrement: (state) => { state.count-- },
        toggleTheme: (state) =>
            { state.theme = state.theme === "light" ? "dark" : "light" 
            },
    },
})

export const  { increment, decrement, toggleTheme } = appSlice.actions;

export const store = configureStore({ 
    reducer: appSlice.reducer,
})
