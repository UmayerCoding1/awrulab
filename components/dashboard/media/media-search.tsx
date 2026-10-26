"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X, Command, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";

interface AssetSearchProps {
    onSearch?: (query: string) => void;
    isLoading?: boolean;
    placeholder?: string;
}

export function AssetSearch({
    onSearch,
    isLoading = false,
    placeholder = "Search assets...",
}: AssetSearchProps) {
    const [search, setSearch] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);


    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (
                (e.ctrlKey || e.metaKey) &&
                e.key.toLowerCase() === "k"
            ) {
                e.preventDefault();
                inputRef.current?.focus();
                inputRef.current?.select();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const handleChange = (value: string) => {
        setSearch(value);
        onSearch?.(value);
    };

    const handleClear = () => {
        setSearch("");
        onSearch?.("");
    };

    return (
        <div className="relative w-full max-w-sm">
            <div className="group relative flex h-10 items-center rounded-lg border border-input bg-background transition-all duration-200 focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10">
                <Search className="ml-3 size-4 shrink-0 text-muted-foreground transition-colors group-focus-within:text-primary" />

                <Input
                    ref={inputRef}
                    value={search}
                    onChange={(e) => handleChange(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Escape") handleClear();
                        if (e.key === "Enter") onSearch?.(search);
                    }}
                    placeholder={placeholder}
                    aria-label="Search assets"
                    className="h-full border-0 bg-transparent px-3 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                />

                {isLoading ? (
                    <Loader2 className="mr-3 size-4 shrink-0 animate-spin text-muted-foreground" />
                ) : search ? (
                    <button
                        type="button"
                        onClick={handleClear}
                        aria-label="Clear search"
                        className="mr-2 inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                        <X className="size-3.5" />
                    </button>
                ) : (
                    <div className="mr-2 hidden shrink-0 items-center gap-1 rounded border bg-muted/50 px-1.5 py-0.5 text-xs text-muted-foreground sm:flex">
                        <Command className="size-3" />
                        <span>K</span>
                    </div>
                )}
            </div>
        </div>
    );
}