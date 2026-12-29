import type { LucideIcon } from "@lucide/svelte";
import { type Component } from "svelte";
import type { HTMLAttributes } from "svelte/elements";

interface SvgProps extends HTMLAttributes<SVGElement> {
  width?: number;
  height?: number;
}

type IconType = Component<SvgProps> | LucideIcon;

export { IconType, SvgProps };
