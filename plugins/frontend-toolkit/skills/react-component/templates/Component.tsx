import type { ComponentPropsWithoutRef } from "react";

export type ComponentProps = {
  variant?: "primary" | "secondary";
} & ComponentPropsWithoutRef<"div">;

export function Component({
  variant = "primary",
  className,
  children,
  ...rest
}: ComponentProps) {
  return (
    <div
      className={[`component component--${variant}`, className]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {children}
    </div>
  );
}
