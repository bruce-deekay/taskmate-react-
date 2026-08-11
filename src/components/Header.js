import { useEffect, useState } from "react"
import Logo from "../assets/logo.jpg"
export const Header = () => {
  const [theme, setTheme]=useState(JSON.parse(localStorage.getItem("theme"))||"medium");
  useEffect(()=>{
    // change the theme of the app based on the theme state
    localStorage.setItem("theme", JSON.stringify(theme));
    document.documentElement.removeAttribute("class");
    // This enables us to change the theme by removing the previous theme class and adding the new theme class
    document.documentElement.classList.add(theme);
    // updates the html element with the new theme class
  }, [theme]);
  return (
    <header>
        <div className="logo">
            <img src={Logo} alt="Taskmate Logo" />
            <span>Taskmate</span>
        </div>
        <div className="themeSelector">
            <span onClick={()=>setTheme("light")} className={theme === "light"? "light activeTheme": "light"}></span>
            <span onClick={()=>setTheme("medium")}className={theme === "medium"? "medium activeTheme": "medium"}></span>
            <span onClick={()=>setTheme("dark")}className={theme === "dark"? "dark activeTheme": "dark"}></span>
            <span onClick={()=>setTheme("gOne")}className={theme === "gOne"? "gOne activeTheme": "gOne"}></span>
            <span onClick={()=>setTheme("gTwo")}className={theme === "gTwo"? "gTwo activeTheme": "gTwo"}></span>
            <span onClick={()=>setTheme("gThree")}className={theme === "gThree"? "gThree activeTheme": "gThree"}></span>
        </div>
    </header>
  )
}
