import type { InputHTMLAttributes } from "react";
import { useId } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({
  label,
  error,
  className = "",
  id: idProp,
  ...props
}: InputProps) {
  const uid = useId();
  const id = idProp ?? (label ? `input-${uid}` : undefined);

  return (
    <div className="w-full text-left">
      {label ? (
        <label
          htmlFor={id}
          className="mb-1.5 block text-sm font-medium text-fit-muted"
        >
          {label}
        </label>
      ) : null}
      <input
        id={id}
        className={`w-full rounded-xl border border-fit-border bg-fit-surface px-4 py-3 text-sm text-white placeholder:text-fit-muted-soft/80 focus:border-fit-primary focus:outline-none focus:ring-1 focus:ring-fit-primary ${className}`}
        {...props}
      />
      {error ? (
        <p className="mt-1.5 text-xs text-red-400" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
