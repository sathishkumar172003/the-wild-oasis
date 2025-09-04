/* eslint-disable react/prop-types */
import { createContext, useContext, useEffect } from "react";
import { useLocalStorageState } from "../hooks/useLocalStorageState";

const DarkModeContext = createContext();

function DarkModeProvider({children}) {

  const [isDarkMode, setIsDarkMode] = useLocalStorageState(window.matchMedia('("prefers-color-scheme: dark")').matches,"isDarkMode");

  const toggleDarkMode = () => setIsDarkMode(darkMode => !darkMode);

  useEffect(() => {
    if(isDarkMode) {
      document.documentElement.classList.add('dark-mode');
      document.documentElement.classList.remove('light-mode');
    } else {
      document.documentElement.classList.add('light-mode');
      document.documentElement.classList.remove('dark-mode');
    }
  }, [isDarkMode])

  return (
    <DarkModeContext.Provider value={{isDarkMode, toggleDarkMode}}>{children}</DarkModeContext.Provider>
  )
}


function useDarkMode() {
  const context = useContext(DarkModeContext)
  if(!context) throw new Error('dark mode context is used outside of Dark Mode Provider');
  return context;
}

export {DarkModeProvider , useDarkMode};