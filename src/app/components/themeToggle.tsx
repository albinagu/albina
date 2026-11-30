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
    return <div className="w-10 h-10"></div> // Placeholder with same size as the button
  }

  return (
    <button
      onClick={toggleTheme}
      className="cursor-pointer grid place-items-center w-10 h-10 rounded-full bg-gradient-to-br from-coffee-400 to-coffee-700 text-white shadow-md shadow-coffee-900/20 dark:shadow-lg dark:shadow-black/40 ring-1 ring-white/10 transition-all duration-200 hover:brightness-110 active:scale-95"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      {theme === "light" ? (
        <BsMoonFill className="w-4 h-4" />
      ) : (
        <BsSunFill className="w-4 h-4" />
      )}
    </button>
  )
}
