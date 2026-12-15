import {
  Award,
  Blocks,
  Building2,
  ClipboardCheck,
  Clock,
  Construction,
  Cylinder,
  DraftingCompass,
  Eye,
  Factory,
  Fan,
  Flame,
  Gauge,
  HardHat,
  Leaf,
  Package,
  Scale,
  ScanSearch,
  Share2,
  ShieldCheck,
  Target,
  Waypoints,
  Wind,
  Workflow,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

const icons = {
  award: Award,
  blocks: Blocks,
  building: Building2,
  clipboard: ClipboardCheck,
  clock: Clock,
  compass: DraftingCompass,
  construction: Construction,
  cylinder: Cylinder,
  eye: Eye,
  factory: Factory,
  fan: Fan,
  flame: Flame,
  gauge: Gauge,
  hardhat: HardHat,
  leaf: Leaf,
  package: Package,
  scale: Scale,
  scan: ScanSearch,
  share: Share2,
  shield: ShieldCheck,
  target: Target,
  waypoints: Waypoints,
  wind: Wind,
  workflow: Workflow,
  wrench: Wrench,
  zap: Zap,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export function Icon({
  name,
  className,
  strokeWidth = 1.5,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Component = icons[name as IconName] ?? Blocks;
  return <Component aria-hidden className={className} strokeWidth={strokeWidth} />;
}
