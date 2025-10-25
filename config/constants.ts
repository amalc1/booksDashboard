// config.ts
import {
  Banknote,
  BarChart2,
  Box,
  Briefcase,
  Clock,
  CreditCard,
  FileText,
  Home,
  ShoppingCart,
  Users,
} from "lucide-react";

import { type LucideIcon } from "lucide-react";

export interface SidebarItemConfig {
  label: string;
  icon?: LucideIcon | null;
  path?: string;
  openable?: boolean;
  children?: SidebarItemConfig[];
}

export const sidebarConfig: SidebarItemConfig[] = [
  { label: "Home", icon: Home, path: "/home" },
  { label: "Items", icon: Box, path: "/items" },
  {
    label: "Sales",
    icon: ShoppingCart,
    openable: true,
    children: [
      { label: "Customers", path: "/sales/orders" },
      { label: "Quotes", path: "/sales/invoices" },
      { label: "Sales Orders", path: "/sales/invoices" },
      { label: "Invoices", path: "/sales/invoices" },
      { label: "Recurring Invoices", path: "/sales/invoices" },
      { label: "Delivery Challans", path: "/sales/invoices" },
      { label: "Payments Recieved", path: "/sales/invoices" },
      { label: "Credit Notes", path: "/sales/invoices" },
    ],
  },
  { label: "Purchases", icon: Briefcase, path: "/purchases" },
  { label: "Time Tracking", icon: Clock, path: "/timetracking" },
  { label: "Banking", icon: Banknote, path: "/banking" },
  { label: "Accountant", icon: Users, path: "/accountant" },
  { label: "Reports", icon: BarChart2, path: "/reports" },
  { label: "Documents", icon: FileText, path: "/documents" },
  {
    label: "APPS",
    icon: null,
    openable: true,
    children: [
      { label: "Zoho Payroll", icon: CreditCard, path: "/apps/payroll" },
      { label: "Zoho Payments", icon: CreditCard, path: "/apps/payments" },
    ],
  },
];

export const welcomeBarProps = {
  userName: "John Doe",
  helplineNumber: "18003093036",
  operatingHours: "Mon - Fri • 9:00 AM - 7:00 PM • Toll Free",
  languages: [
    "English",
    "हिन्दी",
    "தமிழ்",
    "తెలుగు",
    "ಕನ್ನಡ",
    "മലയാളം",
    "বাংলা",
    "मराठी",
  ],
  companyName: "xyz company",
};
