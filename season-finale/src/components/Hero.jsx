
// import { useContext } from "react";
import { useSelector } from "react-redux";
// import { ThemeContext } from "../context/ThemeContext.jsx";

const Hero = () => {
  // const { isLight: theme } = useContext(ThemeContext);
   const theme = useSelector((state) => state.theme.value);


  return (
    <div className={`hero ${theme ? "hero-light" : "hero-dark"}`}>
      <h1>Main Screen</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas,
        voluptate.
      </p>
    </div>
  );
};

export default Hero;
