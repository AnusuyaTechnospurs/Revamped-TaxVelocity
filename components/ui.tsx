import type { ComponentPropsWithoutRef } from "react";

export function Cta(props: ComponentPropsWithoutRef<"a">) {
  return <a {...props} />;
}

export function Icon({ href }: { href: string }) {
  return <svg className="icon" aria-hidden="true"><use href={href} /></svg>;
}
