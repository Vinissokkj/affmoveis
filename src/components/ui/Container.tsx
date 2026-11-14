import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

/**
 * Contêiner do site: conteúdo de até 1312 px (max-w-site) com margens laterais.
 * Em 1440 px de largura: 64 + 1312 + 64, igual ao Figma.
 * `box-content` faz o max-width valer só para o conteúdo, sem contar o padding.
 */
type ContainerProps<T extends ElementType> = {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

export function Container<T extends ElementType = "div">({
  as,
  className,
  ...rest
}: ContainerProps<T>) {
  const Tag = as ?? "div";
  return (
    <Tag
      className={cn("mx-auto box-content max-w-site px-md md:px-xl xl:px-3xl", className)}
      {...rest}
    />
  );
}
