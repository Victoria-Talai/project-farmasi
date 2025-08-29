import { createContext, useContext } from "react";

const StyleContext = createContext();

export const StyleProvider = ({ children }) => {
  const styles = {
    heading: "text-4xl font-bold mb-4 text-[#1f1d36] capitalize mt-6 mx-4",
    subheading: "text-3xl font-semibold mb-2 text-[#1f1d36] capitalize ",
    paragraph: "text-base text-[#1f1d36] mb-2",
    span: "text-lg text-white",
    
  };

  return (
    <StyleContext.Provider value={styles}>
      {children}
    </StyleContext.Provider>
  );
};

export const useStyles = () => useContext(StyleContext);