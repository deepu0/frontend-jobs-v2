"use client";

import { Search, X } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

export default function SearchInput() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();
    const [query, setQuery] = useState(searchParams.get("q") || "");

    useEffect(() => {
        const currentQ = searchParams.get("q") || "";
        if (query === currentQ) return;

        const timeout = setTimeout(() => {
            const params = new URLSearchParams(searchParams);
            if (query) {
                params.set("q", query);
            } else {
                params.delete("q");
            }

            startTransition(() => {
                router.push(`${pathname}?${params.toString()}`);
            });
        }, 300);

        return () => clearTimeout(timeout);
    }, [query, pathname, router, searchParams]);

    return (
        <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search jobs by title, company, or skills..."
                className="w-full h-12 pl-12 pr-10 bg-card border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
            />
            {query && (
                <button
                    onClick={() => setQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-secondary rounded-full text-muted-foreground transition-colors"
                >
                    <X className="h-4 w-4" />
                </button>
            )}
            {isPending && (
                <div className="absolute -bottom-6 left-0 text-[10px] text-muted-foreground animate-pulse">
                    Updating results...
                </div>
            )}
        </div>
    );
}
