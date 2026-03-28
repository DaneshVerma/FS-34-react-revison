import { useState } from "react";
import { createContext } from "react";

const ThemeContext = createContext();

const ThemeContextProvider = ({ children }) => {
  const [isLight, setIsLight] = useState(false);

  return (
    <ThemeContext.Provider
      value={{
        isLight,
        setIsLight,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export { ThemeContext, ThemeContextProvider };
