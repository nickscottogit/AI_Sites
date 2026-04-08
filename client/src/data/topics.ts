import {
  ShoppingBasket,
  UtensilsCrossed,
  Droplets,
  Home,
  DollarSign,
  Users,
  Shirt,
  Zap,
  Truck,
  HeartPulse,
  Sparkles,
  GraduationCap,
  Shield,
} from "lucide-react";
import type { Category } from "@shared/schema";

export interface ResourceLink {
  label: string;
  url: string;
}

export interface SubcategoryResource {
  name: string;
  description?: string;
  url?: string;
  linkLabel?: string;
  links?: ResourceLink[];
  phone?: string;
  address?: string;
}

export interface Subcategory {
  id: string;
  name: string;
  description: string;
  searchTerms: string[];
  resources?: SubcategoryResource[];
  subcategories?: Subcategory[];
}

export interface Topic {
  id: string;
  name: string;
  icon: typeof UtensilsCrossed;
  color: string;
  borderColor: string;
  hoverColor: string;
  intro: string;
  subcategories: Subcategory[];
  searchTerms: string[];
  categories: Category[];
}

export const TOPICS: Topic[] = [
  {
    id: "food",
    name: "Food",
    icon: UtensilsCrossed,
    color: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
    borderColor: "border-orange-200 dark:border-orange-800",
    hoverColor: "hover:bg-orange-50 dark:hover:bg-orange-900/20",
    intro: "Find help with groceries, meals, and food programs in Cambridge.",
    subcategories: [
      {
        id: "restaurants",
        name: "Restaurants",
        description: "Local dining and places to eat in Cambridge",
        searchTerms: ["restaurant", "dining", "eat"],
        resources: [
          { name: "Ava's Pizzeria & Wine Bar", address: "305 High St, Cambridge, MD", phone: "" },
          { name: "Black Water Bakery + Eats", address: "429 Race St, Cambridge, MD", phone: "" },
          { name: "Blue Point Provision Company", address: "100 Heron Blvd, Cambridge, MD", phone: "" },
          { name: "Blue Ruin", address: "400 Race St, Cambridge, MD", phone: "" },
          { name: "Bombay Social", address: "413 Muir St #1820, Cambridge, MD", phone: "" },
          { name: "Bull Provisions & Smokehouse", address: "520 Race St, Cambridge, MD", phone: "" },
          { name: "Butter & Grace Comfort Food", address: "309 Sunburst Hwy Suite 1, Cambridge, MD", phone: "" },
          { name: "Cambridge Diner", address: "2924 Old Rte 50, Cambridge, MD", phone: "" },
          { name: "Carmela's Cucina", address: "400 Academy St, Cambridge, MD", phone: "" },
          { name: "Carol's Kitchen", address: "5263 Bucktown Rd, Cambridge, MD", phone: "" },
          { name: "Choptank River Crab & Oyster Co.", address: "203 Trenton St, Cambridge, MD", phone: "" },
          { name: "Christopher's Corner", address: "543 Poplar St, Cambridge, MD", phone: "" },
          { name: "Denny's", address: "781 Sunburst Hwy, Cambridge, MD", phone: "" },
          { name: "Don Chuy", address: "411 Academy St, Cambridge, MD", phone: "" },
          { name: "Giovanni's Italian Delight", address: "308 Sunburst Hwy, Cambridge, MD", phone: "" },
          { name: "Great Wall Chinese Restaurant", address: "309 Sunburst Hwy suite 25, Cambridge, MD", phone: "" },
          { name: "J M Clayton Co", address: "108 Commerce St, Cambridge, MD", phone: "" },
          { name: "Jersey Mike's Subs", address: "2711 Ocean Gateway, Cambridge, MD", phone: "410-221-1300" },
          { name: "Kool's Carry-Out", address: "112 Washington St, Cambridge, MD", phone: "" },
          { name: "La Piedad Taqueria", address: "620 Sunburst Hwy, Cambridge, MD", phone: "" },
          { name: "Mad Eggs", address: "3028 Ocean Gateway, Cambridge, MD", phone: "" },
          { name: "Minty's Place", address: "824 Locust St, Cambridge, MD", phone: "" },
          { name: "Neck District Grill", address: "1042 Hudson Rd, Cambridge, MD", phone: "" },
          { name: "New York Deli", address: "106 Market Square, Cambridge, MD", phone: "" },
          { name: "Office Lil' Bitta Bull BBQ LLC", address: "520 Race St, Cambridge, MD", phone: "" },
          { name: "Overflow Cafe", address: "400 Muir St, Cambridge, MD", phone: "" },
          { name: "Paul's Deli on the Creek", address: "106 Market Square, Cambridge, MD", phone: "" },
          { name: "Peking House Restaurant", address: "2717 Ocean Gateway, Cambridge, MD", phone: "" },
          { name: "Pizza Hut", address: "602 A Sunburst Hwy, Cambridge, MD", phone: "" },
          { name: "Pizzeria Rosita", address: "309 Sunburst Hwy suite 29, Cambridge, MD", phone: "" },
          { name: "Plaza Tapatia", address: "315 Sunburst Hwy, Cambridge, MD", phone: "" },
          { name: "Portside Seafood Restaurant", address: "201 Trenton St, Cambridge, MD", phone: "" },
          { name: "Taqueria Floritas", address: "1721 Race St, Cambridge, MD", phone: "" },
          { name: "Thaitalian Infusion Cuisine", address: "530 Poplar St, Cambridge, MD", phone: "" },
          { name: "The Burger Den", address: "781 Sunburst Hwy, Cambridge, MD", phone: "" },
          { name: "The Dive Club", address: "501 Poplar St, Cambridge, MD", phone: "" },
          { name: "The Meltdown", address: "781 Sunburst Hwy, Cambridge, MD", phone: "" },
          { name: "TL Morris Seafood", address: "1606B Marina Dr, Cambridge, MD", phone: "" },
          { name: "Water's Edge Grill", address: "100 Heron Blvd, Cambridge, MD", phone: "" },
        ],
      },
      {
        id: "groceries",
        name: "Groceries",
        description: "Affordable grocery options and community resources",
        searchTerms: ["groceries", "affordable", "garden", "market", "store"],
        resources: [
          { name: "Aldi", address: "628 Sunburst Hwy, Cambridge, MD 21613", phone: "855-955-2534" },
          { name: "Emily's Produce", address: "2214 Church Creek Road, Cambridge, MD 21613", phone: "443-521-0789" },
          { name: "Food Lion", address: "770 Cambridge Marketplace, Cambridge, MD 21613", phone: "410-228-0714" },
        ],
      },
    ],
    searchTerms: ["food", "meals", "groceries"],
    categories: ["food-basic-help"] as Category[],
  },
  {
    id: "technology",
    name: "Technology",
    icon: Zap,
    color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    borderColor: "border-blue-200 dark:border-blue-800",
    hoverColor: "hover:bg-blue-50 dark:hover:bg-blue-900/20",
    intro: "Simple tech help for making things faster, cleaner, and safer.",
    subcategories: [
      {
        id: "efficiency",
        name: "Efficiency",
        description: "Tools and tips that save time and reduce busywork",
        searchTerms: ["efficiency", "automation", "productivity", "workflow", "time saver"],
      },
      {
        id: "cleanup",
        name: "Clean Up",
        description: "Organization, decluttering, and digital cleanup help",
        searchTerms: ["cleanup", "organize", "declutter", "maintenance"],
      },
      {
        id: "security",
        name: "Security",
        description: "Protect devices, accounts, and personal information",
        searchTerms: ["security", "privacy", "password", "protection", "safe"],
      },
    ],
    searchTerms: ["technology", "efficiency", "cleanup", "security", "tech"],
    categories: ["technology"] as Category[],
  },
];

export function getTopicById(id: string): Topic | undefined {
  return TOPICS.find((t) => t.id === id);
}