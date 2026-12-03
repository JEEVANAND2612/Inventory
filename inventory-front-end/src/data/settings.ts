import {
  FaBuilding,
  FaUsers,
  FaBoxes,
  FaBalanceScale,
  FaWarehouse,
  FaBell,
  FaClipboardList,
  FaDatabase,
} from "react-icons/fa";
import { Setting } from "@/types/setting";

export const settings: Setting[] = [
  {
    id: "organization",
    title: "Organization",
    description: "Manage organization details and settings.",
    icon: FaBuilding,
  },
  {
    id: "users",
    title: "Users & Roles",
    description: "Control user access and set permissions.",
    icon: FaUsers,
  },
  {
    id: "categories",
    title: "Categories",
    description: "Organize your inventory into categories.",
    icon: FaBoxes,
  },
  {
    id: "units",
    title: "Units",
    description: "Define units of measurement for inventory items.",
    icon: FaBalanceScale,
  },
  {
    id: "warehouses",
    title: "Warehouses",
    description: "Configure and manage warehouse locations.",
    icon: FaWarehouse,
  },
  {
    id: "notifications",
    title: "Notifications",
    description: "Manage notification preferences and settings.",
    icon: FaBell,
  }
];
