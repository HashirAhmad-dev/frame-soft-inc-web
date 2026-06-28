"use client";

import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";

type BaseProps = {
  label: string;
  error?: string;
};

type InputProps = BaseProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "placeholder"> & {
    as?: "input";
  };

type TextareaProps = BaseProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id" | "placeholder"> & {
    as: "textarea";
  };

type FloatingInputProps = InputProps | TextareaProps;

/**
 * Glassmorphic field with a floating label that lifts on focus / when filled.
 * Works as either an <input> or <textarea> via the `as` prop.
 */
export default function FloatingInput(props: FloatingInputProps) {
  const id = useId();
  const { label, error, as = "input", className = "", ...rest } = props as
    & FloatingInputProps
    & { className?: string };

  const shared =
    "peer w-full rounded-2xl glass px-4 pt-6 pb-2 text-sm text-foreground outline-none transition focus:border-accent/60 placeholder-transparent";

  return (
    <div className="relative">
      {as === "textarea" ? (
        <textarea
          id={id}
          placeholder={label}
          rows={5}
          className={`${shared} resize-none ${className}`}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={id}
          placeholder={label}
          className={`${shared} ${className}`}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2 text-xs text-muted transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-accent-2"
      >
        {label}
      </label>
      {error && <p className="mt-1 px-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}
