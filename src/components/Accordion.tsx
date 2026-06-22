"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AccordionItem {
  title: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

export default function Accordion({ items, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={cn("divide-y divide-border border-t border-b", className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const itemId = `accordion-item-${index}`;
        const contentId = `accordion-content-${index}`;

        return (
          <div key={index}>
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex items-center justify-between w-full py-4 text-left text-sm font-medium text-primary hover:text-accent transition-colors focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
              aria-expanded={isOpen}
              aria-controls={contentId}
              id={itemId}
            >
              <span>{item.title}</span>
              <svg
                className={cn(
                  "w-4 h-4 transition-transform duration-200",
                  isOpen && "rotate-180"
                )}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <div
              id={contentId}
              role="region"
              aria-labelledby={itemId}
              className={cn(
                "overflow-hidden transition-all duration-300",
                isOpen ? "max-h-96 pb-4" : "max-h-0"
              )}
            >
              <div className="text-sm text-muted leading-relaxed">
                {item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
