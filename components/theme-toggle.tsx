'use client'

import { MoonIcon, Sun, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react";

const ThemeToggle = () => {
    const { theme, resolvedTheme, setTheme } = useTheme();
    const [systemTheme, setSystemTheme] = useState<'light' | 'dark'>('light');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);

        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handleChange = (event: MediaQueryListEvent) => {
            setSystemTheme(event.matches ? "dark" : "light");
        };
        mediaQuery.addEventListener("change", handleChange);
        return () => {
            mediaQuery.removeEventListener("change", handleChange);
        };
    }, []);


    const SWITCH = () => {
        switch (resolvedTheme) {
            case "light":
                setTheme("dark");
                break;
            case "dark":
                setTheme("light");
                break;

            case "system":
                setTheme(systemTheme === "light" ? "dark" : "light");
                break;
        }
    }


    if (!mounted) {
        return null;
    }

    return (
        <button
            onClick={SWITCH}
            aria-label="Toggle theme"
            className="relative flex size-5 cursor-pointer items-center justify-center overflow-hidden rounded-full"
        >
            <SunIcon
                size={14}
                className="absolute text-black transition-all duration-300 ease-in-out rotate-0 scale-100 opacity-100 dark:-rotate-90 dark:scale-0 dark:opacity-0"
            />

            <MoonIcon
                size={14}
                className="absolute text-black transition-all duration-300 ease-in-out rotate-90 scale-0 opacity-0 dark:rotate-0 dark:scale-100 dark:opacity-100 dark:text-white"
            />
        </button>
    )
}

export default ThemeToggle