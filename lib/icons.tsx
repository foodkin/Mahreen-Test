import {
  Code2,
  Globe,
  Heart,
  Paintbrush,
  Rocket,
  Star,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Code2,
  Paintbrush,
  Users,
  Rocket,
  Star,
  Globe,
  Zap,
  Heart,
};

/** Resolves an icon name coming from `lib/data` into a rendered lucide icon. */
export function renderIcon(name: string, size: number) {
  const Icon = ICONS[name];
  return Icon ? <Icon size={size} /> : null;
}
