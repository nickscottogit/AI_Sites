import {
  ShoppingBasket,
  UtensilsCrossed,
  Droplets,
  Home,
  DollarSign,
  Users,
  Shirt,
  Zap,
  Car,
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
          {
            name: "Cambridge Dining Guide",
            description: "Browse restaurants and eateries in Cambridge, MD",
            url: "https://www.visitdorchester.org/eat-drink",
            linkLabel: "Browse Restaurants",
          },
          {
            name: "Cambridge Main Street",
            description: "Downtown restaurants and cafes along Race Street and more",
            url: "https://cambridgemainstreet.com",
            linkLabel: "Visit",
          },
        ],
      },
      {
        id: "groceries",
        name: "Groceries",
        description: "Affordable grocery options and community resources",
        searchTerms: ["groceries", "affordable", "garden", "market", "store"],
      },
      {
        id: "food-benefits",
        name: "Food Benefits",
        description: "SNAP, WIC, and other food assistance programs",
        searchTerms: ["SNAP", "WIC", "benefits", "food stamps", "EBT"],
      },
      {
        id: "emergency-food",
        name: "Emergency Food",
        description: "Food pantries and emergency food assistance",
        searchTerms: ["pantry", "emergency", "food bank", "hunger"],
      },
      {
        id: "senior-meals",
        name: "Senior Meals",
        description: "Meal programs for adults 60+",
        searchTerms: ["senior", "meals", "homebound", "60+", "nutrition", "congregate"],
      },
      {
        id: "kids-family-food",
        name: "Kids & Family Food",
        description: "School meals, summer feeding, and family programs",
        searchTerms: ["child", "children", "family", "school", "summer", "kids"],
      },
    ],
    searchTerms: ["food", "meal", "pantry", "SNAP", "groceries", "hunger", "nutrition", "restaurant"],
    categories: ["food-basic-help"] as Category[],
  },
  {
    id: "water",
    name: "Water",
    icon: Droplets,
    color: "bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400",
    borderColor: "border-sky-200 dark:border-sky-800",
    hoverColor: "hover:bg-sky-50 dark:hover:bg-sky-900/20",
    intro: "Help with water bills, service issues, and water programs.",
    subcategories: [
      {
        id: "water-bills",
        name: "Water Bills",
        description: "Pay or get help with water and sewer bills",
        searchTerms: ["water", "sewer", "bill", "payment", "city"],
        resources: [
          {
            name: "Pay Your Cambridge City Bills",
            description: "Pay water, sewer, and other city bills online",
            url: "https://www.choosecambridge.com",
            linkLabel: "Pay Online",
          },
        ],
      },
      {
        id: "water-quality",
        name: "Water Quality",
        description: "Report water quality concerns or outages",
        searchTerms: ["quality", "outage", "report", "contamination"],
      },
      {
        id: "water-assistance",
        name: "Water Assistance",
        description: "Programs to help cover water costs",
        searchTerms: ["assistance", "low-income", "hardship", "relief"],
      },
    ],
    searchTerms: ["water", "sewer"],
    categories: ["bills-payments"] as Category[],
  },
  {
    id: "shelter",
    name: "Shelter",
    icon: Home,
    color: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
    borderColor: "border-amber-200 dark:border-amber-800",
    hoverColor: "hover:bg-amber-50 dark:hover:bg-amber-900/20",
    intro: "Housing help, emergency shelter, and home repair resources.",
    subcategories: [
      {
        id: "emergency-shelter",
        name: "Emergency Shelter",
        description: "Immediate housing and shelter options",
        searchTerms: ["emergency", "shelter", "homeless", "crisis"],
      },
      {
        id: "rental-help",
        name: "Rental Help",
        description: "Rent assistance and affordable housing",
        searchTerms: ["rent", "housing", "affordable", "landlord"],
      },
      {
        id: "home-repair",
        name: "Home Repair",
        description: "Home repair programs and building permits",
        searchTerms: ["repair", "building", "permit", "construction", "renovation"],
      },
    ],
    searchTerms: ["housing", "shelter", "rent", "home"],
    categories: ["permits-forms"] as Category[],
  },
  {
    id: "money",
    name: "Money",
    icon: DollarSign,
    color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
    borderColor: "border-emerald-200 dark:border-emerald-800",
    hoverColor: "hover:bg-emerald-50 dark:hover:bg-emerald-900/20",
    intro: "Bill assistance, financial help, and payment resources.",
    subcategories: [
      {
        id: "save-money",
        name: "Save Money",
        description: "Programs to reduce bills and save on costs",
        searchTerms: ["save", "discount", "reduce", "relief", "low-income"],
      },
      {
        id: "make-money",
        name: "Make Money",
        description: "Job programs, training, and income opportunities",
        searchTerms: ["job", "work", "income", "employment", "training"],
      },
      {
        id: "borrow-money",
        name: "Borrow Money",
        description: "Business loans, Personal Loans, HELOCs, Mortgages, and Balance Transfers",
        searchTerms: ["loan", "borrow", "emergency", "assistance", "hardship", "mortgage", "HELOC", "business"],
      },
      {
        id: "track-money",
        name: "Track Money / Pay Taxes",
        description: "Pay taxes, handle bookkeeping and monitor transactions",
        searchTerms: ["bill", "payment", "account", "online", "track", "tax", "taxes"],
      },
      {
        id: "debt-credit",
        name: "Get Out of Debt / Credit Repair",
        description: "Debt Settlement, Balance Transfers, Grants, and more",
        searchTerms: ["debt", "credit", "settlement", "repair", "grant", "balance transfer"],
      },
    ],
    searchTerms: ["financial", "income", "money", "loan", "tax"],
    categories: [] as Category[],
  },
  {
    id: "community",
    name: "Community & Events",
    icon: Users,
    color: "bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400",
    borderColor: "border-violet-200 dark:border-violet-800",
    hoverColor: "hover:bg-violet-50 dark:hover:bg-violet-900/20",
    intro: "Connect with your neighbors, join local groups, and find community events.",
    subcategories: [
      {
        id: "local-groups",
        name: "Local Groups & Clubs",
        description: "Clubs, civic groups, and social organizations",
        searchTerms: ["group", "club", "civic", "social", "organization"],
      },
      {
        id: "community-events",
        name: "Community Events",
        description: "Festivals, meetings, and local happenings",
        searchTerms: ["event", "festival", "meeting", "happening"],
      },
      {
        id: "churches-faith",
        name: "Churches & Faith",
        description: "Churches and faith communities in Cambridge",
        searchTerms: ["church", "faith", "worship", "ministry", "religious"],
      },
      {
        id: "volunteer",
        name: "Volunteer Opportunities",
        description: "Ways to give back and help your community",
        searchTerms: ["volunteer", "donate", "help", "give back"],
      },
      {
        id: "support-groups",
        name: "Support Groups",
        description: "Peer support and recovery groups",
        searchTerms: ["support", "recovery", "peer", "counseling"],
      },
      {
        id: "neighborhood",
        name: "Neighborhood Associations",
        description: "Connect with your neighborhood",
        searchTerms: ["neighborhood", "association", "block", "community"],
      },
    ],
    searchTerms: ["community", "social", "group", "volunteer", "church", "event"],
    categories: [] as Category[],
  },
  {
    id: "clothes",
    name: "Clothes",
    icon: Shirt,
    color: "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400",
    borderColor: "border-pink-200 dark:border-pink-800",
    hoverColor: "hover:bg-pink-50 dark:hover:bg-pink-900/20",
    intro: "Find free or low-cost clothing for you and your family.",
    subcategories: [
      {
        id: "clothing-closets",
        name: "Clothing Closets",
        description: "Free clothing from local organizations",
        searchTerms: ["clothing", "closet", "free", "donation"],
      },
      {
        id: "thrift-stores",
        name: "Thrift & Discount",
        description: "Affordable secondhand clothing options",
        searchTerms: ["thrift", "secondhand", "discount", "affordable"],
      },
      {
        id: "seasonal-drives",
        name: "Seasonal Drives",
        description: "Coat drives, back-to-school, and holiday programs",
        searchTerms: ["coat", "winter", "school", "holiday", "drive"],
      },
    ],
    searchTerms: ["clothes", "clothing", "donation"],
    categories: [] as Category[],
  },
  {
    id: "energy",
    name: "Energy",
    icon: Zap,
    color: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400",
    borderColor: "border-yellow-200 dark:border-yellow-800",
    hoverColor: "hover:bg-yellow-50 dark:hover:bg-yellow-900/20",
    intro: "Help with electric bills, energy programs, and utility assistance.",
    subcategories: [
      {
        id: "electric-bills",
        name: "Electric Bills",
        description: "Pay or get help with electric bills",
        searchTerms: ["electric", "power", "bill", "payment", "delmarva", "choptank"],
        resources: [
          {
            name: "Delmarva Power",
            description: "Electric utility serving the Delmarva Peninsula",
            url: "https://www.delmarva.com",
            phone: "1-800-375-7117",
          },
          {
            name: "Choptank Electric Cooperative",
            description: "Member-owned electric cooperative serving the Eastern Shore",
            url: "https://www.choptankelectric.com",
            phone: "1-877-892-0001",
          },
        ],
      },
      {
        id: "energy-assistance",
        name: "Energy Assistance",
        description: "MEAP, LIHEAP, and other energy aid programs",
        searchTerms: ["assistance", "MEAP", "LIHEAP", "low-income", "relief"],
      },
      {
        id: "weatherization",
        name: "Weatherization",
        description: "Free home weatherization and efficiency upgrades",
        searchTerms: ["weatherization", "insulation", "efficiency", "upgrade"],
      },
    ],
    searchTerms: ["electric", "energy", "power"],
    categories: ["bills-payments"] as Category[],
  },
  {
    id: "vehicle",
    name: "Motor Vehicle / Transportation",
    icon: Car,
    color: "bg-slate-100 text-slate-600 dark:bg-slate-900/30 dark:text-slate-400",
    borderColor: "border-slate-200 dark:border-slate-800",
    hoverColor: "hover:bg-slate-50 dark:hover:bg-slate-900/20",
    intro: "Transportation help, vehicle services, and ride programs.",
    subcategories: [
      {
        id: "rides",
        name: "Rides & Transit",
        description: "Local shuttles, taxis, and rideshare options",
        searchTerms: ["ride", "bus", "transit", "transportation", "shuttle", "taxi", "uber", "lyft"],
        resources: [
          {
            name: "BayRunner Shuttle",
            description: "Local shuttle service for Dorchester County",
            url: "https://bayrunnershuttle.com/",
          },
          {
            name: "Local Taxi",
            description: "Cambridge taxi service",
            phone: "410-228-1234",
          },
          {
            name: "Uber / Lyft",
            description: "Rideshare apps available in the Cambridge area",
            links: [
              { label: "Uber", url: "https://www.uber.com" },
              { label: "Lyft", url: "https://www.lyft.com" },
            ],
          },
        ],
      },
      {
        id: "vehicle-legalities",
        name: "Vehicle Legalities",
        description: "MVA offices, tags, titles, and registration",
        searchTerms: ["MVA", "tag", "title", "registration", "license", "vehicle"],
        resources: [
          {
            name: "MVA Easton",
            description: "Maryland Motor Vehicle Administration — Easton office",
            url: "https://mva.maryland.gov",
            address: "8253 Ocean Gateway, Easton, MD 21601",
            phone: "410-819-4672",
          },
          {
            name: "MVA Salisbury",
            description: "Maryland Motor Vehicle Administration — Salisbury office",
            url: "https://mva.maryland.gov",
            address: "251 Tilghman Rd, Salisbury, MD 21804",
            phone: "410-749-3595",
          },
          {
            name: "59 Tags & Title Agency",
            description: "Local tag and title business for vehicle registration",
            address: "770 Cambridge Plaza, Cambridge, MD 21613",
            phone: "443-225-6635",
          },
        ],
      },
      {
        id: "senior-rides",
        name: "Senior Rides",
        description: "Transportation for seniors and people with disabilities",
        searchTerms: ["senior", "disability", "medical", "appointment", "delmarva"],
        resources: [
          {
            name: "Delmarva Community Services",
            description: "Transportation programs for seniors and individuals with disabilities",
            url: "https://www.dcsdct.org",
            phone: "410-228-4290",
          },
        ],
      },
    ],
    searchTerms: ["vehicle", "car", "transportation", "rides", "MVA", "tag", "title"],
    categories: ["senior-services"] as Category[],
  },
];

export function getTopicById(id: string): Topic | undefined {
  return TOPICS.find((t) => t.id === id);
}
