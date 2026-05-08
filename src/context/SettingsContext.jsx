import { createContext, useReducer } from "react";

export const SettingsContext = createContext();

const initialState = {
  darkMode: false,
};

function settingsReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_THEME":
      return {
        ...state,
        darkMode: !state.darkMode,
      };

    default:
      return state;
  }
}

function SettingsProvider({ children }) {
  const [state, dispatch] = useReducer(
    settingsReducer,
    initialState
  );

  return (
    <SettingsContext.Provider
      value={{ state, dispatch }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export default SettingsProvider;