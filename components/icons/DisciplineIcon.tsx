import { HandFist, Swords, Zap, Flame, Users, HandGrab, Infinity as InfinityIcon, type LucideProps } from "lucide-react";
import type { DisciplineIcon as IconKey } from "@/lib/site-config";

const ICONS: Record<IconKey, React.ComponentType<LucideProps>> = {
  boxing: HandFist,
  mma: Swords,
  kickboxing: Zap,
  muaythai: Flame,
  wrestling: Users,
  jiujitsu: HandGrab,
  grappling: InfinityIcon,
};

export default function DisciplineIcon({ icon, ...props }: { icon: IconKey } & LucideProps) {
  const Icon = ICONS[icon];
  return <Icon aria-hidden {...props} />;
}
