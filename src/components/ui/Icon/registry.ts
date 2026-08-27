import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpenCheck,
  Boxes,
  Building2,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  CircleCheckBig,
  CircleDot,
  ClipboardCheck,
  ClipboardList,
  Clock,
  Code,
  Ellipsis,
  FileText,
  Folder,
  Gift,
  Globe,
  GraduationCap,
  Handshake,
  Headset,
  Helicopter,
  House,
  Info,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Package,
  PenTool,
  Phone,
  PhoneCall,
  Plane,
  PlaneTakeoff,
  Puzzle,
  Quote,
  Route,
  Scale,
  Send,
  ShieldCheck,
  Sun,
  Target,
  TrendingUp,
  Truck,
  UserRound,
  UserRoundCheck,
  Users,
  UsersRound,
  Warehouse,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";

/**
 * Single source for every glyph in the UI.
 * The asset pack ships PNG icon crops (public/icons) that have baked-in
 * backgrounds, so they cannot sit on tinted circles or survive dark mode.
 * These vector equivalents match the mockup shapes and stay crisp.
 */
export const iconRegistry = {
  // sidebar
  home: House,
  "plane-takeoff": PlaneTakeoff,
  target: CircleDot,
  freighter: Warehouse,
  graduation: Target,
  badge: ShieldCheck,
  mail: Mail,
  info: Info,

  // chrome
  menu: Menu,
  close: X,
  sun: Sun,
  moon: Moon,
  "arrow-right": ArrowRight,
  "arrow-up-right": ArrowUpRight,
  "chevron-left": ChevronLeft,
  "chevron-right": ChevronRight,
  send: Send,
  chat: MessageCircle,
  quote: Quote,

  // contact
  phone: Phone,
  "phone-call": PhoneCall,
  location: MapPin,
  headset: Headset,
  handshake: Handshake,

  // home / about
  users: Users,
  "users-round": UsersRound,
  award: Award,
  document: FileText,
  puzzle: Puzzle,
  clock: Clock,
  plane: Plane,
  building: Building2,
  globe: Globe,

  // service cards
  calendar: CalendarCheck,
  box: Package,
  tools: Wrench,
  cube: Boxes,
  truck: Truck,

  // regulatory grids (scheduled + nsop)
  scale: Scale,
  "clipboard-check": ClipboardCheck,
  "clipboard-list": ClipboardList,
  "shield-check": ShieldCheck,
  "badge-check": BadgeCheck,
  wrench: Wrench,
  "book-check": BookOpenCheck,
  "map-pin-check": Route,
  helicopter: Helicopter,
  "user-round": UserRound,
  "user-check": UserRoundCheck,
  folder: Folder,
  ellipsis: Ellipsis,

  // training
  "graduation-cap": GraduationCap,
  "trending-up": TrendingUp,
  check: CircleCheckBig,

  // freighter template
  bullseye: Target,
  gift: Gift,
  pen: PenTool,
  code: Code,
} as const satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconRegistry;
