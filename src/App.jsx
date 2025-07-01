import { useState, useEffect } from "react";
import "./index.css";

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsDark(true);
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "ight");
  }, [isDark]);

  return (
    <div className="flex justify-center items-center h-[100vh] bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
      <div className="flex flex-col rounded-2xl p-6 w-[400px] shadow-md bg-[var(--card)]">
        <h1 className="text-2xl pb-4 font-bold">Dark Mode Toggle Practice</h1>
        <p className="pb-4">
          This webpage shows how I've practiced Tailwind CSS and dark mode
          toggle in React.
        </p>
        <button
          className="bg-[var(--button)] text-black py-2 rounded-xl hover:bg-[var(--button-hover)] transition duration-300 cursor-pointer"
          onClick={() => setIsDark(!isDark)}
        >
          Switch to {isDark ? "light mode" : "dark mode"}
        </button>
      </div>
    </div>
  );
}

export default App;
