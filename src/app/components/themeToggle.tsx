import { useState, useEffect } from "react"
import { BsSunFill, BsMoonFill } from "react-icons/bs"

export default function ThemeToggle() {
  // Initialize with undefined to prevent hydration mismatch
  const [theme, setTheme] = useState<string | undefined>(undefined)
  const [mounted, setMounted] = useState(false)

  // Only run once the component is mounted on the client
  useEffect(() => {
    setMounted(true)
    const storedTheme = localStorage.getItem("theme")

    if (storedTheme) {
      setTheme(storedTheme)
      document.documentElement.classList.toggle("dark", storedTheme === "dark")
    } else {
      // Default to dark theme
      setTheme("dark")
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light"
    setTheme(newTheme)
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }

    localStorage.setItem("theme", newTheme)
  }

  // Don't render anything until mounted to prevent hydration mismatch
  if (!mounted) {
    return <div className="w-[42px] h-[42px]"></div> // Placeholder with same size as the button
  }

  return (
    <button
      onClick={toggleTheme}
      className="cursor-pointer p-2.5 rounded-full bg-gradient-to-r from-coffee-100 to-coffee-200 dark:from-coffee-900/60 dark:to-coffee-800/60 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 border border-coffee-200/50 dark:border-coffee-700/30"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      <div className="flex items-center justify-center">
        {theme === "light" ? (
          <BsMoonFill className="w-5 h-5 text-coffee-600 dark:text-coffee-300" />
        ) : (
          <BsSunFill className="w-5 h-5 text-coffee-400 dark:text-coffee-200" />
        )}
      </div>
    </button>
  )
}
