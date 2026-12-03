import { IconType } from "react-icons";

export interface Setting {
  id: string;
  title: string;
  description: string;
  icon: IconType;
  href?: string;
}
