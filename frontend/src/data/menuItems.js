import {
  Bell,
  CirclePlus,
  CircleUserRound,
  Film,
  Home,
  MessageCircle,
  Search,
} from "lucide-react";
import { ROUTES } from "../routes/routes";

export const menuItems = [
  {
    label: "Home",
    icon: Home,
    href: ROUTES.HOME,
  },
  {
    label: "Search",
    icon: Search,
    href: null,
  },
  {
    label: "messages",
    icon: MessageCircle,
    href: ROUTES.MESSAGES,
  },
  {
    label: "reels",
    icon: Film,
    href: ROUTES.REELS,
  },
  {
    label: "notifications",
    icon: Bell,
    href: null,
  },
  {
    label: "create",
    icon: CirclePlus,
    href: null,
  },
  {
    label: "profile",
    icon: CircleUserRound,
    href: ROUTES.PROFILE,
  },
];
