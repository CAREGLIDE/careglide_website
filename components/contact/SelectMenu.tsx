"use client";

import { cn } from "@/lib/utils";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

interface SelectMenuProps {
  id: string;
  name: string;
  value: string;
  options: string[];
  placeholder: string;
  /** Classes shared with the other form controls (size, radius, focus ring). */
  className?: string;
  invalid?: boolean;
  describedBy?: string;
  onChange: (value: string) => void;
}

/** The site's own dropdown: a button that opens a list of choices, usable by mouse, touch and keys. */
export default function SelectMenu({
  id,
  name,
  value,
  options,
  placeholder,
  className,
  invalid,
  describedBy,
  onChange,
}: SelectMenuProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const listId = `${id}-list`;
  const optionId = (index: number) => `${id}-option-${index}`;
  const lastIndex = options.length - 1;

  const show = () => {
    setActive(Math.max(options.indexOf(value), 0));
    setOpen(true);
  };

  const choose = (index: number) => {
    const option = options[index];
    if (option !== undefined) onChange(option);
    setOpen(false);
  };

  // Close when the visitor presses anywhere outside the dropdown.
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const { key } = event;

    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(key)) {
        event.preventDefault();
        show();
      }
      return;
    }

    if (key === "Tab") {
      setOpen(false);
      return;
    }

    if (key === "Escape") setOpen(false);
    else if (key === "ArrowDown") setActive((index) => Math.min(index + 1, lastIndex));
    else if (key === "ArrowUp") setActive((index) => Math.max(index - 1, 0));
    else if (key === "Home") setActive(0);
    else if (key === "End") setActive(lastIndex);
    else if (key === "Enter" || key === " ") choose(active);
    else if (key.length === 1) {
      // Typing a letter jumps to the next choice that starts with it.
      const letter = key.toLowerCase();
      const startsWith = (option: string) => option.toLowerCase().startsWith(letter);
      const after = options.findIndex((option, index) => index > active && startsWith(option));
      const found = after >= 0 ? after : options.findIndex(startsWith);
      if (found >= 0) setActive(found);
      return;
    } else return;

    event.preventDefault();
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        id={id}
        name={name}
        value={value}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(active) : undefined}
        aria-invalid={invalid ? true : undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={handleKeyDown}
        className={cn(
          className,
          "flex cursor-pointer items-center justify-between gap-12 text-left",
          !value && "text-slate",
          open && "ring-2 ring-brand hover:ring-brand",
        )}
      >
        <span className="truncate">{value || placeholder}</span>
        <ChevronDown
          aria-hidden
          strokeWidth={1.75}
          className={cn(
            "size-16 shrink-0 text-slate transition-transform duration-500 ease-out-expo motion-reduce:transition-none",
            open && "rotate-180 text-brand",
          )}
        />
      </button>

      <ul
        id={listId}
        role="listbox"
        aria-labelledby={id}
        className={cn(
          "absolute top-full right-0 left-0 z-20 mt-6 flex origin-top flex-col gap-2 r-14 bg-white p-6",
          "shadow-[0_1.25rem_2.75rem_-0.875rem_rgba(11,19,34,0.22)] ring-1 ring-sky-deep/60",
          "transition-[opacity,transform,visibility] duration-300 ease-out-expo motion-reduce:transition-none",
          open ? "visible opacity-100" : "pointer-events-none invisible -translate-y-6 opacity-0",
        )}
      >
        {options.map((option, index) => {
          const selected = option === value;

          return (
            <li
              key={option}
              id={optionId(index)}
              role="option"
              aria-selected={selected}
              // Keep keyboard focus on the button while a choice is pressed.
              onMouseDown={(event) => event.preventDefault()}
              onMouseEnter={() => setActive(index)}
              onClick={() => choose(index)}
              className={cn(
                "flex h-42 cursor-pointer items-center justify-between gap-12 r-8 px-12 fs-15 leading-[1.3] transition-colors duration-200",
                index === active && "bg-mist",
                selected ? "font-medium text-brand" : "text-ink",
              )}
            >
              <span className="truncate">{option}</span>
              {selected && <Check aria-hidden strokeWidth={2} className="size-16 shrink-0" />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
