import { useContext } from "react";
import ThemeContext from "./ThemeContext";

function Home() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <>
      <h1>Current Theme: {theme}</h1>
      <button onClick={() => setTheme("dark")}>Dark</button>
      <button onClick={() => setTheme("light")}>Light</button>
    </>
  );
}

export default Home;
