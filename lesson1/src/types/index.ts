import type { ReactNode } from "react";

export type AlertType = "info" | "success" | "warning";
export type UserRole = "admin" | "user" | "guest";

export interface MenuItem {
  id: string;
  label: string;
  link: string;
}

export interface HeaderProps {
  links: MenuItem[];
  img: string;
  user: UserProfile;
}

export interface SideBarProps {
  links: string[];
}

export interface FooterProps {
  licence: string;
  sponsors: string[];
}

export interface AlertProps {
  type: AlertType;
  message?: string;
}

export interface ProductItem {
  id: string;
  title: string;
  price: number;
  description: string;
  isSale: boolean;
  isNew?: boolean;
  stockCount: number;
}

export interface UserProfile {
  username: string;
  isLoggedIn: boolean;
  isOnline: boolean;
  role?: UserRole;
}

export interface SectionProps {
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}
