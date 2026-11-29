export type Screen = { src: string; caption: string };
export type Link = { label: string; href: string };
export type Detail = { title: string; body: string };

export type Project = {
  slug: string;
  /** The id this project used on the old one-page site (`/#<legacyId>`). */
  legacyId: string;
  title: string;
  summary: string;
  category: string;
  company?: string;
  stack: string;
  status: "Released" | "Source available";
  platform: "ios" | "cross-platform";
  icon?: string;
  screens: Screen[];
  links: Link[];
  details: Detail[];
};

const dir = (folder: string, prefix: string, ext = "jpeg") =>
  (name: string, caption: string, fileExt = ext): Screen => ({
    src: `/assets/${folder}/${prefix} - ${name}.${fileExt}`,
    caption,
  });

const oyster = dir("OysterVPN", "OysterVPN");
const taleemabad = dir("Taleemabad", "Taleemabad");
const sasta = dir("Saasta Tareen", "Saasta Tareen");
const abb = dir("AbbApp Quiz Game", "AbbApp Quiz Game");
const usa = dir("USA Wholesome", "USA Wholesome", "png");

export const projects: Project[] = [
  {
    slug: "connect-by-valuelink",
    legacyId: "connect-by-vl",
    title: "Connect by ValueLink",
    summary: "Appraisal management for real estate professionals.",
    category: "Enterprise iOS",
    company: "SpurSol",
    stack: "iOS · Swift · Azure DevOps CI/CD",
    status: "Released",
    platform: "ios",
    icon: "/assets/app-store/connect/icon.jpg",
    screens: [
      { src: "/assets/app-store/connect/screenshot-1.jpg", caption: "Orders dashboard" },
      { src: "/assets/app-store/connect/screenshot-2.jpg", caption: "Order details" },
      { src: "/assets/app-store/connect/screenshot-3.jpg", caption: "Notifications" },
    ],
    links: [
      { label: "View Connect on the App Store", href: "https://apps.apple.com/us/app/connect-by-valuelink/id1314908095" },
    ],
    details: [
      { title: "Feature delivery", body: "Led implementation and ongoing maintenance of the Swift app, with an emphasis on maintainable changes." },
      { title: "Code quality", body: "Reviewed changes with the mobile team and addressed stability and performance issues." },
      { title: "Release engineering", body: "Managed Azure DevOps pipelines for automated builds, integration, and delivery." },
    ],
  },
  {
    slug: "purevpn",
    legacyId: "purevpn-case",
    title: "PureVPN",
    summary: "VPN reliability and security across iOS and macOS.",
    category: "Cybersecurity",
    company: "Gaditek / PureSquare",
    stack: "Swift · iOS · macOS · Unit testing",
    status: "Released",
    platform: "ios",
    icon: "/assets/app-store/purevpn/icon.jpg",
    screens: [
      { src: "/assets/app-store/purevpn/screenshot-1.jpg", caption: "VPN connection" },
      { src: "/assets/app-store/purevpn/screenshot-2.jpg", caption: "Streaming" },
      { src: "/assets/app-store/purevpn/screenshot-3.jpg", caption: "Tracker blocking" },
    ],
    links: [
      { label: "iOS App Store", href: "https://apps.apple.com/us/app/purevpn-secure-private-vpn/id594506418" },
      { label: "Native macOS download", href: "https://www.purevpn.com/download/mac-vpn" },
    ],
    details: [
      { title: "Connection reliability", body: "Diagnosed application defects and improved VPN connection behavior and overall stability." },
      { title: "macOS security", body: "Designed and implemented a dark web security feature for the macOS app." },
      { title: "Regression prevention", body: "Used unit tests and maintainable Swift patterns to reduce regression risk during ongoing development." },
    ],
  },
  {
    slug: "oystervpn",
    legacyId: "oystervpn",
    title: "OysterVPN",
    summary: "Native VPN interfaces and reusable connectivity modules.",
    category: "VPN client",
    company: "Salsoft Technologies",
    stack: "Swift · MVVM · Apple Network Extension",
    status: "Released",
    platform: "ios",
    screens: [
      oyster("Dashboard", "Dashboard"),
      oyster("Dashboard connected", "Dashboard connected"),
      oyster("Recommended location", "Recommended location"),
      oyster("All Location", "All Location"),
      oyster("searching location", "Searching location"),
      oyster("favourite location", "Favourite location"),
      oyster("VPN Protocol Selection", "VPN Protocol Selection"),
      oyster("VPN Settings", "VPN Settings"),
      oyster("Side menu", "Side menu"),
    ],
    links: [
      { label: "View OysterVPN on the App Store", href: "https://apps.apple.com/ca/app/oystervpn-secure-and-fast-vpn/id1639558080" },
    ],
    details: [
      { title: "Native interfaces", body: "Built Swift screens using MVVM for connection controls, locations, and VPN settings." },
      { title: "Protocol support", body: "Developed reusable Network Extension components supporting IKEv2, IPsec, and OpenVPN." },
      { title: "Maintainability", body: "Applied SOLID principles and test-driven development to keep networking code easier to extend." },
    ],
  },
  {
    slug: "sasta-tareen",
    legacyId: "sasta-tareen",
    title: "Sasta Tareen",
    summary: "Grocery shopping and price comparison.",
    category: "Grocery comparison",
    company: "Novatex Limited",
    stack: "Swift · Auto Layout · Performance debugging",
    status: "Released",
    platform: "ios",
    screens: [
      sasta("Dashboard", "Dashboard"),
      sasta("Dashboard with banner", "Dashboard with banner"),
      sasta("Category", "Category"),
      sasta("Searching item", "Searching item"),
      sasta("Item Listing", "Item Listing"),
      sasta("item Listing 2", "Item Listing 2"),
      sasta("Item", "Item"),
      sasta("Item Comparing Chart", "Item Comparing Chart"),
      sasta("Shopping Cart", "Shopping Cart"),
    ],
    links: [
      { label: "View Sasta Tareen on the App Store", href: "https://apps.apple.com/in/app/sasta-tareen/id6457362264" },
    ],
    details: [
      { title: "Shopping flow", body: "The app connects product browsing and search with a price comparison chart and shopping cart." },
      { title: "Performance", body: "Investigated application issues through debugging and code optimization." },
      { title: "Responsive layouts", body: "Used Auto Layout to improve how screens adapt across supported Apple devices." },
    ],
  },
  {
    slug: "abb-quiz-app",
    legacyId: "abb-quiz",
    title: "ABB Quiz App",
    summary: "Multiplayer quizzes and a real-time leaderboard.",
    category: "Multiplayer quiz game",
    stack: "Swift · UIKit · Firebase",
    status: "Released",
    platform: "ios",
    screens: [
      abb("Dashboard", "Dashboard"),
      abb("Level Screen", "Level Screen"),
      abb("Game play 1", "Game play 1"),
      abb("Game Play 2", "Game Play 2"),
      abb("Multiplayer Menu", "Multiplayer Menu"),
    ],
    links: [
      { label: "View ABB Quiz App on the App Store", href: "https://apps.apple.com/us/app/abb-quiz-app/id1538281636" },
    ],
    details: [
      { title: "Solo play", body: "The level picker organizes the available rounds. During a round, players answer multiple-choice questions." },
      { title: "Multiplayer", body: "A separate multiplayer menu gives players an entry point to compete, with leaderboard standings for comparison." },
    ],
  },
  {
    slug: "taleemabad",
    legacyId: "case-study",
    title: "Taleemabad",
    summary: "Video lessons and quizzes for Grades 1–5.",
    category: "Education",
    company: "Orenda",
    stack: "Swift · Auto Layout · Code review",
    status: "Released",
    platform: "ios",
    screens: [
      taleemabad("grade selection", "Grade selection"),
      taleemabad("dashboard", "Dashboard"),
      taleemabad("math video section", "Math video section"),
      taleemabad("math video playing", "Math video playing"),
      taleemabad("english video section", "English video section"),
      taleemabad("mcq 1", "Mcq 1"),
      taleemabad("level 3 mcqs result", "Level 3 mcqs result"),
      taleemabad("grade scoring", "Grade scoring"),
      taleemabad("splash", "Splash", "jpg"),
      taleemabad("coming soon", "Coming soon"),
    ],
    links: [
      { label: "View Taleemabad on the App Store", href: "https://apps.apple.com/pk/app/taleemabad-learning-app/id1573435969" },
    ],
    details: [
      { title: "Learning flow", body: "Students choose their grade and subject, watch video lessons, and check their understanding with quizzes and scores." },
      { title: "My contribution", body: "I helped review and debug code, refactored Swift for readability, and worked on adaptive interfaces using Auto Layout." },
    ],
  },
  {
    slug: "usa-wholesale",
    legacyId: "usa-wholesale",
    title: "USA Wholesale",
    summary: "Wholesale ordering and inventory for approved customers.",
    category: "B2B commerce",
    stack: "iPhone · iPad",
    status: "Released",
    platform: "ios",
    screens: [
      usa("featured items", "Featured items"),
      usa("category", "Category"),
      usa("searching items", "Searching items"),
      { src: "/assets/USA Wholesome/USA Wholesome- item.png", caption: "Item" },
      usa("splash screen", "Splash screen"),
    ],
    links: [
      { label: "View USA Wholesale on the App Store", href: "https://apps.apple.com/us/app/usa-wholesale/id1189929519" },
    ],
    details: [
      { title: "Catalog", body: "Browse product categories and featured stock or search for a particular item." },
      { title: "Ordering and inventory", body: "Look up products by item number or barcode, add items to an order, and manage inventory." },
    ],
  },
  {
    slug: "sanatkar",
    legacyId: "sanatkar",
    title: "Sanatkar",
    summary: "An artisan marketplace for iOS.",
    category: "Marketplace",
    stack: "Swift · UIKit",
    status: "Released",
    platform: "ios",
    screens: [{ src: "/assets/Project Catalog/project3.png", caption: "Sanatkar" }],
    links: [{ label: "App Store", href: "https://apps.apple.com/us/app/sanatkar/id1527036667" }],
    details: [],
  },
  {
    slug: "social-media-app",
    legacyId: "social-media",
    title: "Social Media App",
    summary: "A cross-platform social app project.",
    category: "Cross-platform",
    stack: "React Native · Firebase",
    status: "Source available",
    platform: "cross-platform",
    screens: [{ src: "/assets/Project Catalog/project5.png", caption: "Social Media App" }],
    links: [{ label: "GitHub", href: "https://github.com/AbdulSami-Sultan/Social-Media-App" }],
    details: [],
  },
];

export const featuredSlugs = ["connect-by-valuelink", "purevpn", "oystervpn", "sasta-tareen"];

export const projectBySlug = (slug?: string) => projects.find((project) => project.slug === slug);
export const projectByLegacyId = (id: string) => projects.find((project) => project.legacyId === id);
