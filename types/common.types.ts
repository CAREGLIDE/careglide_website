import type { SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement> & { size?: number };

export interface NavItemType {
  href: string;
  label: string;
}
