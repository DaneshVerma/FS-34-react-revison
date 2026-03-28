import { useSelector } from "react-redux";
import Hero from "../components/Hero.jsx";
// import { ThemeContext } from "../context/ThemeContext.jsx";
// import { useContext } from "react";

const Main = () => {
  // const { isLight: theme } = useContext(ThemeContext);
 const theme = useSelector((state) => state.theme.value);
  return (
    <div className={`main ${theme ? "light-main" : "dark-main"}`}>
      <Hero />
    </div>
  );
};

export default Main;
