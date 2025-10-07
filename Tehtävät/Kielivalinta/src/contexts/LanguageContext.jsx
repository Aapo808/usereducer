import { createContext, useContext, useReducer } from 'react';

// Translations object
const translations = {
  fi: {
    title: "Tervetuloa",
    label: "Valitse kieli:",
    current: "Nykyinen kieli:"
  },
  en: {
    title: "Welcome",
    label: "Select language:",
    current: "Current language:"
  },
  sv: {
    title: "Välkommen",
    label: "Välj språk:",
    current: "Aktuellt språk:"
  }
};

// Initial state
const initialState = {
  language: 'fi',
  translations: translations
};

// Action types
const ActionTypes = {
  SET_LANGUAGE: 'SET_LANGUAGE'
};

// Reducer function
const languageReducer = (state, action) => {
  switch (action.type) {
    case ActionTypes.SET_LANGUAGE:
      return {
        ...state,
        language: action.payload
      };
    default:
      return state;
  }
};

// Context
const LanguageContext = createContext();

// Provider component
export const LanguageProvider = ({ children }) => {
  const [state, dispatch] = useReducer(languageReducer, initialState);

  const setLanguage = (language) => {
    dispatch({
      type: ActionTypes.SET_LANGUAGE,
      payload: language
    });
  };

  const value = {
    ...state,
    setLanguage
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to use the language context
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
