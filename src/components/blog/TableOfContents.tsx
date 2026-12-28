"use client";

import Link from "next/link";
import { useActiveSection } from "@/components/blog/useActiveSection";
import { useEffect, useRef } from "react";
import { HeadingTOC } from "@/lib/sanity";

export function TableOfContents({ headings }: { headings: HeadingTOC[] }) {
  const activeId = useActiveSection(headings.map((h) => h.id));
  const isClicking = useRef(false);

  useEffect(() => {
    if (isClicking.current) return;
    if (!activeId) return;

    const activeElement = document.getElementById(`toc-link-${activeId}`);
    if (activeElement) {
      activeElement.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [activeId]);

  if (headings.length === 0) return null;

  return (
    <nav className="space-y-1">
      <p className="font-serif text-[10px] font-bold uppercase text-muted-foreground tracking-widest px-4 mb-6">
        Sommaire
      </p>
      
      {headings.map((h) => {
        const isActive = activeId === h.id;
        const isSub = h.level === "h3";

        return (
          <Link
            key={h._key}
            id={`toc-link-${h.id}`}
            href={`#${h.id}`}
            replace
            onClick={() => {
              isClicking.current = true;
              setTimeout(() => { isClicking.current = false; }, 1000);
            }}
            className={`group flex items-start gap-3 px-4 py-3 rounded-xl transition-all duration-300 border-l-2
              ${isActive 
                ? "bg-secondary/10 border-secondary" 
                : "border-transparent opacity-60 hover:opacity-100 hover:bg-secondary/10"
              }
              ${isSub ? "ml-6" : ""}
            `}
          >
            <div className={`mt-1.5 w-1.5 h-1.5 rounded-full transition-colors duration-300
              ${isActive ? "bg-secondary" : "bg-primary/20 group-hover:bg-primary/40"}`} 
            />
            
            <span className={`text-sm font-medium transition-colors duration-300 
              ${isActive ? "text-primary" : "text-primary/70"}`}>
              {h.text}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}