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
  HeartPulse,
  Sparkles,
  GraduationCap,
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
          { name: "Simmons Center Market", address: "600 Race Street, Cambridge, MD 21613", phone: "410-228-4313" },
          { name: "Walmart", address: "2775 Dorchester Square, Cambridge, MD 21613", phone: "410-221-0034" },
        ],
      },
      {
        id: "food-benefits",
        name: "Food Benefits",
        description: "SNAP, WIC, and other food assistance programs",
        searchTerms: ["SNAP", "WIC", "benefits", "food stamps", "EBT"],
        resources: [
          {
            name: "Maryland Hunger Solutions",
            description: "Free help applying for SNAP and other food programs",
            phone: "1-866-821-5552",
            url: "https://www.mdhungersolutions.org",
            linkLabel: "Visit",
          },
          {
            name: "SNAP (Food Stamps)",
            description: "Apply for SNAP benefits through Dorchester County Dept. of Social Services",
            address: "2737 Dorchester Square, Cambridge, MD 21613",
            phone: "410-901-4100",
            url: "https://mymdthink.maryland.gov",
            linkLabel: "Apply Online",
          },
          {
            name: "WIC — Mid-Shore Office",
            description: "Nutrition assistance for pregnant women, infants, and children under 5",
            address: "7 Cedar Street, Cambridge, MD 21613",
            phone: "410-479-8060",
            url: "https://wicclientportal.health.maryland.gov",
            linkLabel: "WIC Portal",
          },
        ],
      },
      {
        id: "emergency-food",
        name: "Emergency Food",
        description: "Food pantries and emergency food assistance",
        searchTerms: ["pantry", "emergency", "food bank", "hunger"],
        resources: [
          { name: "Anchor Point - Food Distribution Center", address: "714 Meadow Ave, Cambridge, MD", phone: "410-330-0210" },
          { name: "Bradford House Apartments - Food Distribution Center", address: "701 Race St, Cambridge, MD", phone: "" },
          { name: "Cambridge Commons - Food Distribution Center", address: "1220 Chestnut Pl, Cambridge, MD", phone: "410-901-1111" },
          { name: "DEC Food Ministries - Food Pantry", address: "408 Gordy Rd, Cambridge, MD", phone: "410-749-1719" },
          { name: "Delmarva Community Action Center", address: "501 Court Ln, Cambridge, MD", phone: "410-901-2991" },
          { name: "Delmarva Community Services", address: "2450 Cambridge Beltway, Cambridge, MD", phone: "410-221-1900" },
          { name: "Maryland Food Bank – Eastern Shore", address: "28500 Owens Branch Rd, Cambridge, MD", phone: "410-742-0050" },
          { name: "MidShore Meals til Monday", address: "Cambridge, MD", phone: "443-225-6789" },
          { name: "MY Pantry", address: "503 Byrn St 2nd Floor, Cambridge, MD", phone: "" },
          { name: "ONE MISSION CAMBRIDGE", address: "614 Race St, Cambridge, MD", phone: "410-901-3959" },
          { name: "Overflow Cafe", address: "400 Muir St, Cambridge, MD", phone: "443-477-6291" },
          { name: "Refuge Temple Care & Share - Food Distribution Center", address: "800 Robbins St, Cambridge, MD", phone: "410-228-8244" },
          { name: "Saint Paul AME Zion Church - Food Distribution Center", address: "410 Delaware Ave, Cambridge, MD", phone: "410-546-5661" },
          { name: "Saint Paul's United Methodist Church - Food Distribution Center", address: "205 Maryland Ave, Cambridge, MD", phone: "410-228-1424" },
          { name: "Salvation Army", address: "200 Washington St, Cambridge, MD", phone: "443-225-7332" },
          { name: "Scott's United Methodist Church Pantry - Food Distribution Center", address: "3748 Main St, Cambridge, MD", phone: "410-476-3980" },
          { name: "Unity Washington United Methodist Church - Food Distribution Center", address: "112 N Main St, Cambridge, MD", phone: "410-943-3222" },
          { name: "Waugh Chapel - Food Distribution Center", address: "425 High St, Cambridge, MD", phone: "410-228-0262" },
        ],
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
    categories: [] as Category[],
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
        resources: [
          {
            name: "Cambridge City Water Reports",
            description: "Download Cambridge's yearly water quality reports",
            url: "https://www.choosecambridge.com/Archive.aspx?AMID=37",
          },
          {
            name: "Dorchester County Water Quality Reports",
            description: "Find official water quality reports for all Dorchester County water systems",
            url: "https://mde.maryland.gov/programs/water/water_supply/consumerconfidencereports/pages/dorchester.aspx",
          },
          {
            name: "Maryland Drinking Water Health Guide",
            description: "State resources for drinking water safety and health information",
            url: "https://health.maryland.gov/phpa/OEHFP/CHS/pages/drinkingwater.aspx",
          },
        ],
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
    name: "Housing and Maintenance",
    icon: Home,
    color: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
    borderColor: "border-amber-200 dark:border-amber-800",
    hoverColor: "hover:bg-amber-50 dark:hover:bg-amber-900/20",
    intro: "Housing help, emergency housing, and home repair resources.",
    subcategories: [
      {
        id: "buy",
        name: "Buy",
        description: "Home buying programs, mortgages, and first-time buyer resources",
        searchTerms: ["buy", "purchase", "mortgage", "home loan", "first-time buyer"],
      },
      {
        id: "sell",
        name: "Sell",
        description: "Home selling resources and information",
        searchTerms: ["sell", "seller", "listing", "real estate", "property"],
      },
      {
        id: "rent",
        name: "Rent",
        description: "Renting resources and tenant information",
        searchTerms: ["rent", "tenant", "lease", "landlord", "apartment"],
      },
      {
        id: "emergency-shelter",
        name: "Emergency Housing",
        description: "Immediate housing and emergency options",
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
    searchTerms: ["housing", "shelter", "rent", "home", "buy", "sell"],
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
        resources: [
          { name: "BayVanguard Bank - High Street", address: "304 High Street, Cambridge, MD", phone: "410-228-5600" },
          { name: "BayVanguard Bank - Woods Road", address: "803 Woods Road, Cambridge, MD", phone: "410-228-4100" },
          { name: "Burke & Herbert Bank", address: "301 Crusader Road, Cambridge, MD", phone: "410-228-1554" },
          { name: "Hebron Savings Bank", address: "6 East Cedar Street, Cambridge, MD", phone: "410-228-9202" },
          { name: "Hebron Savings Bank - Ocean Gateway", address: "2801 Ocean Gateway, Cambridge, MD", phone: "410-228-2440" },
          { name: "M&T Bank", address: "405 Sunburst Highway, Cambridge, MD", phone: "410-901-2376" },
          { name: "Queenstown Bank - Cambridge Branch", address: "110 Dorchester Avenue, Cambridge, MD", phone: "410-330-8888" },
          { name: "Shore United Bank", address: "424 Dorchester Avenue, Cambridge, MD", phone: "410-228-8402" },
          { name: "Truist", address: "601 Crusader Road, Cambridge, MD", phone: "410-228-5200" },
        ],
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
        subcategories: [
          {
            id: "accountants",
            name: "Accountants",
            description: "Tax preparation, accounting, and professional financial services",
            searchTerms: ["tax", "accounting", "accountant", "cpa", "h&r block", "tax prep"],
            resources: [
              { name: "Brooks & Company CPA", address: "604 Church Street #1, Cambridge, MD", phone: "410-228-5595" },
              { name: "Brohawn Sylvia", address: "311 Byrn Street, Cambridge, MD", phone: "410-228-2899" },
              { name: "Choptank Business Services", address: "208 Maryland Avenue, Cambridge, MD", phone: "410-228-2225" },
              { name: "H&R Block", address: "2751 Dorchester Square, Cambridge, MD", phone: "410-228-6565" },
              { name: "Jackson Hewitt Tax Service", address: "120 Cedar Street, Cambridge, MD", phone: "410-901-9100" },
              { name: "Mc Williams Financial Group", address: "301 Sunburst Highway, Cambridge, MD", phone: "410-221-5057" },
              { name: "Mcginnis John W", address: "109 Choptank Terrace, Cambridge, MD", phone: "410-228-0941" },
              { name: "Mid Shore Tax & Accounting", address: "216 Dorchester Avenue #2, Cambridge, MD", phone: "410-221-0406" },
              { name: "Robbins Adams & Co", address: "126 Market Square, Cambridge, MD", phone: "410-228-0565" },
              { name: "Schauber-Van Schaik Ins. Group", address: "108 Sunburst Highway, Cambridge, MD", phone: "410-228-3552" },
              { name: "Simmons & Dodd, LLP", address: "402 Academy Street, Cambridge, MD", phone: "410-228-2200" },
            ],
          },
        ],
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
            name: "Choptank Electric Cooperative",
            description: "Member-owned electric cooperative serving the Eastern Shore",
            url: "https://www.choptankelectric.com",
            phone: "1-877-892-0001",
          },
          {
            name: "Delmarva Power",
            description: "Electric utility serving the Delmarva Peninsula",
            url: "https://www.delmarva.com",
            phone: "1-800-375-7117",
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
              { label: "Lyft", url: "https://www.lyft.com" },
              { label: "Uber", url: "https://www.uber.com" },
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
        id: "mechanics",
        name: "Mechanics",
        description: "Auto repair shops and mechanics in Cambridge",
        searchTerms: ["mechanic", "repair", "auto", "service", "maintenance"],
      },
      {
        id: "parts",
        name: "Parts",
        description: "Auto parts stores and suppliers",
        searchTerms: ["parts", "auto parts", "accessories", "tires", "batteries"],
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
  {
    id: "health",
    name: "Health",
    icon: HeartPulse,
    color: "bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400",
    borderColor: "border-rose-200 dark:border-rose-800",
    hoverColor: "hover:bg-rose-50 dark:hover:bg-rose-900/20",
    intro: "Find doctors, dentists, fitness, and nutrition resources in Cambridge.",
    subcategories: [
      {
        id: "doctors",
        name: "Doctors",
        description: "Primary care, specialists, and clinics",
        searchTerms: ["doctor", "physician", "clinic", "medical", "healthcare"],
      },
      {
        id: "dentists",
        name: "Dentists",
        description: "Dental care and oral health services",
        searchTerms: ["dentist", "dental", "teeth", "oral"],
      },
      {
        id: "fitness",
        name: "Fitness",
        description: "Gyms, recreation centers, and fitness programs",
        searchTerms: ["gym", "fitness", "exercise", "recreation", "workout"],
        resources: [
          { name: "Five Fold Fitness", address: "Cambridge, MD", phone: "410-989-2025" },
          { name: "Foundation Fitness of Cambridge", address: "Cambridge, MD", phone: "410-901-3013" },
          { name: "Heirloom Athletics", address: "Cambridge, MD", phone: "410-463-1619" },
          { name: "Pauline F. & W. David Robbins Family YMCA", address: "201 Talbot Ave, Cambridge, MD", phone: "410-221-0505" },
          { name: "Powerhouse Gym", address: "Cambridge, MD", phone: "410-901-3013" },
        ],
      },
      {
        id: "nutrition",
        name: "Nutrition",
        description: "Nutritionists, dietitians, and healthy eating resources",
        searchTerms: ["nutrition", "diet", "dietitian", "healthy eating"],
        resources: [
          { name: "Chesapeake Nutrition Company - Registered Dietitian Nutritionist in Maryland", address: "Cambridge, MD", phone: "240-448-6181" },
          { name: "Good Day Wellness Care, Jenifer Kersmanc, Nutritionist", address: "Cambridge, MD", phone: "443-918-7188" },
          { name: "Ingrid M. Ramos, MHA", address: "114 Riverside Dr, Cambridge, MD", phone: "410-228-4163" },
          { name: "Lynne Harris, RD - Dietitian Nutritionist", address: "4720 Wrights Mill Road, Cambridge, MD", phone: "617-982-3658" },
          { name: "Maryland Healthy Weighs", address: "124 Market Square, Cambridge, MD", phone: "443-205-4421" },
        ],
      },
    ],
    searchTerms: ["health", "doctor", "dentist", "fitness", "nutrition", "medical"],
    categories: [] as Category[],
  },
  {
    id: "beauty",
    name: "Beauty & Self-Care",
    icon: Sparkles,
    color: "bg-fuchsia-100 text-fuchsia-600 dark:bg-fuchsia-900/30 dark:text-fuchsia-400",
    borderColor: "border-fuchsia-200 dark:border-fuchsia-800",
    hoverColor: "hover:bg-fuchsia-50 dark:hover:bg-fuchsia-900/20",
    intro: "Hair, nails, skincare, and fashion resources in Cambridge.",
    subcategories: [
      {
        id: "hair",
        name: "Hair",
        description: "Barbers, salons, and hair care services",
        searchTerms: ["hair", "barber", "salon", "haircut", "stylist"],
        resources: [
          { name: "All Hair Matters", address: "416 Muir St, Cambridge, MD", phone: "" },
          { name: "Cutting Edge", address: "515 Poplar St, Cambridge, MD", phone: "" },
          { name: "Empire Barbershop And Salon", address: "307 Sunburst Hwy, Cambridge, MD", phone: "" },
          { name: "Looking Good", address: "5 Cedar St, Cambridge, MD", phone: "" },
          { name: "Louis's Barber Shop", address: "123 Washington St, Cambridge, MD", phone: "" },
          { name: "Mirror Mirror", address: "443 Race St, Cambridge, MD", phone: "" },
          { name: "Ooh La La Salon", address: "312 Sunburst Hwy A, Cambridge, MD", phone: "" },
          { name: "Shore Hair", address: "304 Aurora St, Cambridge, MD", phone: "" },
          { name: "Sport Clips Haircuts of Cambridge", address: "2757 Dorchester Square # A, Cambridge, MD", phone: "" },
          { name: "Studio 501", address: "501 Henry St, Cambridge, MD", phone: "" },
          { name: "Twins And Company", address: "2709 Ocean Gateway, Cambridge, MD", phone: "" },
        ],
      },
      {
        id: "nails",
        name: "Nails",
        description: "Nail salons and manicure services",
        searchTerms: ["nail", "manicure", "pedicure", "salon"],
        resources: [
          { name: "Fingerprints Nail Salon", address: "1721 Race St # 4, Cambridge, MD", phone: "" },
          { name: "First Impression", address: "514 Race St, Cambridge, MD", phone: "" },
          { name: "N & T Nails & Spa", address: "309 Sunburst Hwy #23, Cambridge, MD", phone: "" },
          { name: "Nail Design", address: "708 Cambridge Plaza, Cambridge, MD", phone: "" },
          { name: "Orchid Nails in Cambridge", address: "614 Sunburst Hwy, Cambridge, MD", phone: "" },
          { name: "Thyda's Nails & BrowFrame101", address: "12 Washington St #3, Cambridge, MD", phone: "" },
          { name: "Victoria Nails & Spa", address: "2757 Dorchester Square, Cambridge, MD", phone: "" },
        ],
      },
      {
        id: "skin",
        name: "Skin",
        description: "Skincare, facials, and dermatology services",
        searchTerms: ["skin", "facial", "dermatology", "skincare", "spa"],
        resources: [
          { name: "Anne Arundel Dermatology - Easton", address: "4 Caulk Ln STE B, Easton, MD", phone: "240-221-5142" },
          { name: "Easton Dermatology Associates", address: "403 Marvel Ct, Easton, MD", phone: "410-819-8867" },
          { name: "Face the Day Skincare Studio", address: "Cambridge, MD", phone: "410-330-5407" },
          { name: "Good Vibrations MedSpa", address: "450 Race St, Cambridge, MD", phone: "443-695-9649" },
          { name: "King Dajour Body Spa", address: "216 Dorchester Ave Suite 1, Cambridge, MD", phone: "410-330-0422" },
          { name: "Mr. Edgar Peithman", address: "Medical Arts Building, 100 Bramble St, Cambridge, MD", phone: "410-228-8106" },
          { name: "Skin by Denise at Easton Advanced Aesthetics", address: "123 N Washington St, Cambridge, MD", phone: "443-647-8734" },
          { name: "Skin Therapeutics", address: "127 N W St, Cambridge, MD", phone: "410-715-1707" },
          { name: "Shore Dermatology", address: "Medical Arts Building, 100 Bramble St # 1, Cambridge, MD", phone: "410-228-8106" },
          { name: "The Skin Route LLC", address: "Cambridge, MD", phone: "310-497-2197" },
        ],
      },
      {
        id: "fashion-clothes",
        name: "Fashion & Clothes",
        description: "Clothing stores, thrift shops, and style resources",
        searchTerms: ["clothing", "fashion", "thrift", "apparel", "boutique"],
        resources: [
          { name: "Bay Country Shop", address: "2709 Ocean Gateway, Cambridge, MD", phone: "410-221-0700" },
          { name: "Black Swan Emporium", address: "452 Race St, Cambridge, MD", phone: "410-924-7064" },
          { name: "Butterfly Boutique", address: "510 Poplar St, Cambridge, MD", phone: "443-477-5413" },
          { name: "Charmed by Chloe Permanent Jewelry", address: "2709 Ocean Gateway, Cambridge, MD", phone: "410-310-5504" },
          { name: "Goodwill Retail Store and Donation Center", address: "732 Cambridge Marketplace Blvd, Cambridge, MD", phone: "443-225-5471" },
          { name: "Hibbett", address: "2747 Dorchester Square, Cambridge, MD", phone: "410-221-5099" },
          { name: "Lady Cambridge", address: "101 Willis St, Cambridge, MD", phone: "410-221-0776" },
          { name: "My Daughters & Me", address: "421 Race St, Cambridge, MD", phone: "410-901-3018" },
          { name: "Robin Hood Shop", address: "416 High St, Cambridge, MD", phone: "410-228-6339" },
          { name: "Salvation Army Family Store and Donation Center", address: "2817 Ocean Gateway, Cambridge, MD", phone: "443-225-7329" },
          { name: "Sunnyside Shop", address: "500 Poplar St, Cambridge, MD", phone: "410-901-9009" },
          { name: "Vintage Venue", address: "415 Race St, Cambridge, MD", phone: "443-972-8016" },
        ],
      },
    ],
    searchTerms: ["beauty", "hair", "nails", "skin", "fashion", "self-care"],
    categories: [] as Category[],
  },
  {
    id: "education",
    name: "Education",
    icon: GraduationCap,
    color: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400",
    borderColor: "border-indigo-200 dark:border-indigo-800",
    hoverColor: "hover:bg-indigo-50 dark:hover:bg-indigo-900/20",
    intro: "Schools, classes, tutoring, and learning resources in Cambridge.",
    subcategories: [
      {
        id: "elementary-schools",
        name: "Elementary Schools",
        description: "Public elementary schools in Cambridge and Dorchester County",
        searchTerms: ["elementary", "school", "K-5"],
        resources: [
          { name: "Choptank Elementary", address: "1103 Mace's Lane, Cambridge, MD 21613", phone: "410-228-4950" },
          { name: "Maple Elementary", address: "5225 Egypt Road, Cambridge, MD 21613", phone: "410-228-8577" },
          { name: "Sandy Hill Elementary", address: "1503 Glasgow Road, Cambridge, MD 21613", phone: "410-228-7978" },
          { name: "Hurlock Elementary", address: "301 Charles Street, Hurlock, MD 21643", phone: "410-943-3303" },
          { name: "Vienna Elementary", address: "4905 Ocean Gateway, Vienna, MD 21869", phone: "410-376-3151" },
          { name: "Warwick Elementary", address: "155 Main Street, Secretary, MD 21664", phone: "410-943-8151" },
        ],
      },
      {
        id: "middle-schools",
        name: "Middle Schools",
        description: "Public middle schools in Dorchester County",
        searchTerms: ["middle", "school"],
        resources: [
          { name: "Mace's Lane Middle School", address: "1101 Mace's Lane, Cambridge, MD 21613", phone: "410-228-2111" },
          { name: "North Dorchester Middle School", address: "5745 Cloverdale Road, Hurlock, MD 21643", phone: "410-943-3322" },
        ],
      },
      {
        id: "high-schools",
        name: "High Schools",
        description: "Public high schools and career programs",
        searchTerms: ["high school", "career", "technology"],
        resources: [
          { name: "Cambridge-South Dorchester High School", address: "2475 Cambridge Bypass, Cambridge, MD 21613", phone: "410-228-9224" },
          { name: "North Dorchester High School", address: "5875 Cloverdale Road, Hurlock, MD 21643", phone: "410-943-4511" },
          { name: "Dorchester Career and Technology Center", address: "2465 Cambridge Bypass, Cambridge, MD 21613", phone: "410-228-3457" },
        ],
      },
      {
        id: "college-training",
        name: "College & Job Training",
        description: "Higher education and workforce development programs",
        searchTerms: ["college", "university", "training", "workforce", "GED", "certificate"],
        resources: [
          { name: "Chesapeake College — Cambridge Center", address: "416-418 Race Street, Cambridge, MD 21613", phone: "410-820-6058", url: "https://www.chesapeake.edu", linkLabel: "Visit" },
          { name: "Chesapeake College — Main Campus", address: "1000 College Drive, Wye Mills, MD 21679", phone: "410-822-5400", url: "https://www.chesapeake.edu", linkLabel: "Visit" },
          { name: "Dorchester County Public Schools", description: "District office for all public schools", address: "700 Glasgow Street, Cambridge, MD 21613", phone: "410-228-4747", url: "https://www.dcps.k12.md.us", linkLabel: "Visit" },
        ],
      },
      {
        id: "tutoring",
        name: "Tutoring & Literacy",
        description: "Tutoring services, literacy programs, and homework help",
        searchTerms: ["tutor", "literacy", "reading", "homework", "learning"],
      },
      {
        id: "early-childhood",
        name: "Early Childhood",
        description: "Pre-K, Head Start, and childcare programs",
        searchTerms: ["pre-k", "preschool", "head start", "childcare", "daycare"],
      },
    ],
    searchTerms: ["education", "school", "college", "tutoring", "training", "learning"],
    categories: [] as Category[],
  },
];

export function getTopicById(id: string): Topic | undefined {
  return TOPICS.find((t) => t.id === id);
}
