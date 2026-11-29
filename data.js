/* ============================================================
   EDIT THIS FILE ONLY. Everything on the website comes from here.
   ============================================================ */

const ME = {
  name: "Achbor J. Malago",
  city: "Seoul, South Korea",
  email: "achborjoshua@gmail.com",
  phone: "+821021752314",
  github: "github.com/achbor",
  linkedin: "linkedin.com/in/achbor-malago"
};

/* ===== ROBOTICS ENGINEERING =====
   Same format as the apps below. To use a real photo instead of the drawing,
   put it in images/robotics/ and change the "images" line. Images show wide (landscape).
   links: linkedin, github, video (YouTube) - leave "" or remove to hide. */

const ROBOTICS = [
  {
    id: "autonomous-mobile-robot",
    name: "Autonomous Mobile Robot",
    category: "Mobile robots",
    platform: "ROS 2",
    year: "",
    role: "Robotics engineer",
    summary: "A wheeled robot that maps its surroundings and navigates to goals on its own, avoiding obstacles.",
    description: "An autonomous mobile robot (AMR) built on ROS 2. It uses lidar to build a map of its environment, works out where it is on that map, then plans and drives a safe path to any goal while avoiding obstacles.",
    features: [
      "Differential-drive base controlled through ros2_control",
      "Live mapping and localisation with SLAM",
      "Autonomous path planning and obstacle avoidance with Nav2",
      "Robot model in URDF, tested in Gazebo and visualised in RViz"
    ],
    tech: ["ROS 2", "C++", "Python", "Nav2", "SLAM Toolbox", "Gazebo"],
    images: ["images/robotics/amr.svg"],
    links: { linkedin: "https://lnkd.in/p/g5DceiGe" }
  },
  {
    id: "six-axis-robotic-arm",
    name: "6-Axis Robotic Arm",
    category: "Robot arms",
    platform: "ROS 2",
    year: "",
    role: "Robotics engineer",
    summary: "A six-joint robotic arm that plans smooth, collision-free motions to reach and handle objects.",
    description: "A 6-axis robotic arm set up for motion planning in ROS 2. Given a target position for its tool, the arm solves its joint angles and plans a smooth, collision-free path to get there, tested in simulation before running on hardware.",
    features: [
      "Full arm model (links, joints and tool frame) in URDF/xacro",
      "Inverse kinematics and collision-aware planning with MoveIt 2",
      "Pick-and-place style motions to target poses",
      "Simulation in Gazebo with interactive planning in RViz"
    ],
    tech: ["ROS 2", "MoveIt 2", "C++", "Python", "Gazebo", "URDF"],
    images: ["images/robotics/arm.svg"],
    links: { linkedin: "https://lnkd.in/p/gbt73JrS" }
  },
  {
    id: "mobile-manipulator",
    name: "Mobile Manipulator Robot",
    category: "Mobile manipulation",
    platform: "ROS 2",
    year: "",
    role: "Robotics engineer",
    summary: "A robot arm mounted on a mobile base: it drives to a location, then reaches and grasps objects there.",
    description: "A mobile manipulator that combines an autonomous mobile base with a robotic arm. The base navigates to a work area, and the arm then plans and performs the reach-and-grasp task, so one robot can both move around and handle objects.",
    features: [
      "Single robot model joining the mobile base and the arm",
      "Navigation of the base to target locations",
      "Arm motion planning for reaching and grasping",
      "Coordinated base and arm control, tested in Gazebo"
    ],
    tech: ["ROS 2", "Nav2", "MoveIt 2", "ros2_control", "Gazebo", "C++"],
    images: ["images/robotics/mm.svg"],
    links: { linkedin: "https://lnkd.in/p/gNsXTxfm" }
  }
];

/* ===== APP DEVELOPMENT ===== */
/* One block per app. To add an app, copy a block { ... }, paste it, and edit.
   - id:      short name, no spaces (also used in the link: yoursite/#id)
   - images:  put screenshots in images/<id>/ and list them here (first = cover)
   - links:   playstore, appstore, apk, demo, github, linkedin, video. Leave "" to hide.
   - video:   a YouTube link, or a file like "videos/my-app.mp4"        */

const PROJECTS = [
  {
    id: "agri-market",
    name: "Agriculture Marketplace App",
    category: "E-commerce",
    platform: "Android & iOS",
    year: "2026",
    role: "Full-stack developer",
    summary: "Mobile marketplace where farmers buy inputs, book farm services and sell produce.",
    description: "A bilingual (English and Swahili) agriculture marketplace app. Farmers browse seedlings, irrigation parts and other farm inputs, book services such as logistics and installations, pay with mobile money and track their orders, all from one app.",
    features: [
      "Home screen with featured product banners, search and a live marketplace summary (products, categories, sellers, services)",
      "E-Market with category filters, sorting, product varieties, prices in TZS and favourites",
      "Farm services listed beside products, with per-visit pricing and quote requests",
      "Cart saved between sessions and mobile money checkout through AzamPay",
      "Delivery fees by region and district, and order tracking from received to delivered",
      "Profile with quote requests, saved items, orders and a verified-user badge",
      "Settings for push notifications, order updates, language, cache and password",
      "Guest browsing, with sign-in required for cart, favourites and profile"
    ],
    tech: ["Flutter", "Dart", "Supabase", "AzamPay", "English/Swahili"],
    images: ["images/agri-market/1.jpg", "images/agri-market/2.jpg", "images/agri-market/3.jpg", "images/agri-market/4.jpg"],
    links: { playstore: "", appstore: "", apk: "", demo: "", github: "", video: "" }
  },
  {
    id: "agri-admin",
    name: "Agriculture App Admin Console",
    category: "Admin dashboard",
    platform: "Web",
    year: "2026",
    role: "Full-stack developer",
    summary: "Secure bilingual web console for running an online agriculture marketplace.",
    description: "The web dashboard behind an agriculture marketplace app. Staff use it to manage users, products, services, categories and orders, and to choose what appears on the app's home screen. Available in English and Swahili.",
    features: [
      "Live dashboard: registered and new users, products, low stock, categories and services, plus a 14-day sign-up chart",
      "Categories with show/hide toggles and drag-to-reorder",
      "Products and services with full metadata, images and varieties",
      "Orders by status and date range; delivery fees per region and district",
      "Home placement control for banners, hot deals and popular services",
      "Security first: admin-only sign-in, two-step verification, auto sign-out and an audit log of every change",
      "One-tap switch between English and Swahili"
    ],
    tech: ["Flutter Web", "Supabase", "PostgreSQL", "Row-level security", "Cloudflare Pages"],
    images: ["images/agri-admin/1.jpg", "images/agri-admin/2.jpg", "images/agri-admin/3.jpg"],
    links: { playstore: "", appstore: "", apk: "", demo: "", github: "", video: "" }
  },
  {
    id: "ecommerce-admin",
    name: "E-commerce Admin Panel",
    category: "Admin dashboard",
    platform: "Web",
    year: "",
    role: "Developer",
    summary: "Admin panel that tracks sales, orders, stock and customers for an online store.",
    description: "A web admin panel for running an online shop. Store owners see how the business is doing at a glance (sales, orders, stock and customers, each compared with the previous month) and manage everything customers see in the shopping app.",
    features: [
      "Dashboard: total sales, average order value, customer count and total orders, with month-on-month change",
      "Weekly sales chart and an order status breakdown (pending, processing, shipped, delivered, cancelled)",
      "Stock tracking across all products, with low-stock visibility",
      "Product management: add, edit and remove products with prices, variants and stock levels",
      "Categories and brands to organise the catalogue",
      "Media library for product images, plus home-page banners for promotions",
      "Customer list with account details and order history",
      "Order management: view orders and update their status from placement to delivery",
      "Search across the panel, notifications and admin profile settings"
    ],
    tech: ["Flutter", "Charts", "REST / database backend"],
    images: ["images/ecommerce-admin/1.jpg"],
    links: { playstore: "", appstore: "", apk: "", demo: "", github: "", video: "" }
  },
  {
    id: "church-records",
    name: "Church Records Management System",
    category: "Records system",
    platform: "Desktop",
    year: "",
    role: "Developer",
    summary: "Desktop records system for a church institution: churches, youth ministries, leaders and events.",
    description: "A desktop records system built for a church institution to replace scattered paper and spreadsheet records. It keeps every church's details in one place, tracks youth ministry leaders and church activities, and is designed as the central data hub for a companion mobile app for members.",
    features: [
      "Dashboard with totals for churches, trainers, master guides and senior youth leaders",
      "Church registry: name, conference, district, city and youth membership for every church",
      "Leaders directory for master guides, senior youth leaders and trainers",
      "Tracking of church activities such as events and youth ministry programmes",
      "Searchable, selectable tables for quick lookups and bulk actions",
      "Built as the central data hub for a planned member-facing mobile app"
    ],
    tech: ["Flutter Desktop", "Database backend"],
    images: ["images/church-records/1.jpg"],
    links: { playstore: "", appstore: "", apk: "", demo: "", github: "", video: "" }
  },
  /* TEMPLATE for your next app: copy this block above this comment, remove the slashes/stars, edit.
  {
    id: "my-new-app",
    name: "App name",
    category: "Mobile app",
    platform: "Android",
    year: "2025",
    role: "Developer",
    summary: "One line about what this app does.",
    description: "A short paragraph: who it is for and what problem it solves.",
    features: ["Main feature", "Another feature"],
    tech: ["Flutter"],
    images: ["images/my-new-app/1.jpg"],
    links: { playstore: "", apk: "", github: "", video: "" }
  },
  */
];
