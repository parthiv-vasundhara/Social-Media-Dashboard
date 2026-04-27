import {
  IoMdHome,
  IoMdSearch,
  IoMdMail,
  IoMdVideocam,
  IoMdNotificationsOutline,
  IoMdAddCircle,
  IoMdPerson,
  IoMdSettings,
} from "react-icons/io";
import { ROUTES } from "../routes/routes";

export const menuItems = [
  {
    label: "Home",
    icon: IoMdHome,
    href: ROUTES.HOME,
  },
  {
    label: "Search",
    icon: IoMdSearch,
    href: null,
  },
  {
    label: "messages",
    icon: IoMdMail,
    href: ROUTES.MESSAGES,
  },
  {
    label: "reels",
    icon: IoMdVideocam,
    href: ROUTES.REELS,
  },
  {
    label: "notifications",
    icon: IoMdNotificationsOutline,
    href: null,
  },
  {
    label: "create",
    icon: IoMdAddCircle,
    href: null,
  },
  {
    label: "profile",
    icon: IoMdPerson,
    href: ROUTES.PROFILE,
  },
  {
    label: "settings",
    icon: IoMdSettings,
    href: ROUTES.SETTINGS,
  },
];
