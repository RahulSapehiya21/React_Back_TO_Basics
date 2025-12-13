import { legacy_createStore } from "redux";


const initialState = {
    count: 0,
    theme: "light"
};

function reducer(state = initialState, action) {
    switch (action.type) {
        case "INC":
            return { ...state, count: state.count + 1 };
        case "DEC":
            return { ...state, count: state.count - 1 };
        case "TOGGLE_THEME":
            return {
                ...state,
                theme: state.theme === "light" ? "dark" : "light",
            };
            default: 
             return state; 
    }
}

export const store = legacy_createStore(reducer); 