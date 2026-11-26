"use client";

import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/cn";

/**
 * InputField — Figma "Components" › Input Field (nó 2:32).
 * Rótulo + campo. Estado "Focus" do Figma = borda de 2 px em border-focus (via :focus).
 * Estado de erro (não desenhado no Figma): borda e mensagem em text-error.
 */
export type InputFieldProps = Omit<ComponentProps<"input">, "id"> & {
  label: string;
  id?: string;
  /** Texto de ajuda abaixo do campo. */
  hint?: string;
  /** Mensagem de erro; quando presente, o campo fica inválido. */
  error?: string;
  containerClassName?: string;
};

export function InputField({
  label,
  id,
  hint,
  error,
  required,
  className,
  containerClassName,
  ...rest
}: InputFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const isRequired = Boolean(
    required || rest["aria-required"] === true || rest["aria-required"] === "true",
  );

  return (
    <div className={cn("flex flex-col gap-2xs", containerClassName)}>
      <label htmlFor={inputId} className="type-body-sm text-primary">
        {label}
        {isRequired && (
          <span aria-hidden="true" className="text-error">
            {" "}
            *
          </span>
        )}
      </label>
      <input
        id={inputId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          // py descontando a borda de 1 px: no Figma o traço não soma altura (50 px no total).
          "min-h-2xl w-full rounded-md border bg-page px-md py-[calc(var(--spacing-sm)-1px)] type-body text-primary placeholder:text-secondary",
          "focus-visible:outline-none focus:border-focus focus:shadow-[inset_0_0_0_1px_var(--color-border-focus)]",
          error ? "border-error shadow-[inset_0_0_0_1px_var(--color-text-error)]" : "border-input hover:border-brand",
          className,
        )}
        {...rest}
      />
      {hint && (
        <p id={hintId} className="type-caption text-secondary">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="type-body-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}
