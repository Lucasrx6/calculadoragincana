import {
  Milk,
  Wheat,
  CupSoda,
  Droplet,
  Droplets,
  Utensils,
  Beef,
  Square,
  Gift,
  Package,
  Cherry,
  Star,
  Soup,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  milk: Milk,
  wheat: Wheat,
  'cup-soda': CupSoda,
  droplet: Droplet,
  droplets: Droplets,
  utensils: Utensils,
  beef: Beef,
  square: Square,
  gift: Gift,
  package: Package,
  cherry: Cherry,
  star: Star,
  soup: Soup,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Package;
}
