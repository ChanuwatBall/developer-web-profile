/* All editable text and images live here. app.js only handles layout.
   To add a screenshot: put the file in images/ and set src, e.g. src: "images/gps-backend.svg".
   Any string that starts with "TODO" is shown as a highlighted placeholder. */

window.IMAGES = {
  profile:        { label: "Profile photo", src: "images/me.JPG", icon: "person" },

  gpsBackend:     { label: "GPS Backend Architecture Diagram", src: "images/main-gps-backend-architecture.svg", icon: "diagram" },
  gpsClient:      { label: "Client / API Workflow: realtime route tracking", src: "images/main-workflow-realtime-tracking.svg", icon: "diagram" },
  gpsMap:         { label: "Live fleet map", src: "images/web/gps-live-track.jpg" },
  gpsVehicle:     { label: "Vehicle detail view", src: "images/web/gps-vehicles.jpg" },
  gpsHistory:     { label: "Route history and playback", src: "images/web/gps-history.jpg" },

  wmsDashboard:   { label: "Dashboard screenshot", src: "images/web/wms-dashboard.jpg" },
  wmsTasks:       { label: "Task management screenshot", src: "images/web/wms-tasks.jpg" },
  wmsDetail:      { label: "Task detail screenshot", src: "images/web/wms-detail.jpg" },
  wmsFlow:        { label: "Technician job workflow", src: "images/web/wms-api-workflow.svg", icon: "diagram" },

  wmsArch:        { label: "Backend architecture diagram", src: "images/web/wms-architecture.svg", icon: "diagram" },

  attHome:        { label: "Mobile app home screen", src: "images/mobileapp-homescreen.png", bg: "#f2f7f7", icon: "phone" },
  attIn:          { label: "Check-in / check-out screen", src: "images/mobileapp-checkin-checkout.png", bg: "#eceae6", icon: "phone" },
  attGeo:         { label: "Geofence area editor (web, map blurred)", src: "images/web/att-geofence.jpg", bg: "#ffffff", icon: "pin" },
  attHistory:     { label: "Check-in history", src: "images/mobileapp-history.png", bg: "#ffffff", icon: "phone" },

  intArch:        { label: "Integration architecture", src: "images/web/partner-architecture.svg", icon: "diagram" },
  intFlow:        { label: "API workflow", src: "images/web/partner-api-workflow.svg", icon: "diagram" },
  intData:        { label: "Data exchange diagram", src: "images/web/partner-data-exchange.svg", icon: "diagram" },
  intMonitor:     { label: "API monitoring mock-up (not built yet, sample data)", src: "images/web/partner-api-monitoring.svg" },

  deploy:         { label: "GPS platform deployment architecture", src: "images/web/gps-deployment.svg", icon: "diagram" }
};

window.CONTACT = {
  email: "chanuwat1005@gmail.com",
  linkedin: null,   // e.g. "https://www.linkedin.com/in/your-handle"
  github: "https://github.com/ChanuwatBall"
};

window.EDUCATION = {
  degree: "Bachelor's degree, Business Computer",
  faculty: "Faculty of Management Sciences",
  school: "Phuket Rajabhat University",
  location: "Phuket, Thailand",
  year: "Graduated 2019",
  gpa: "GPA 3.45"
};

window.EARLIER_JOBS = [
  {
    title: "Web Designer", company: "Grapho Design Ltd.", location: "Phuket, Thailand", period: "December 2018 – February 2019 (3 months)",
    items: ["Worked on graphic design jobs for clients.", "Designed the company website in Adobe Illustrator and built it with WordPress (graphodesign.com)."]
  },
  {
    title: "Intern", company: "S.D. Phuket Computer Ltd.", location: "Phuket, Thailand", period: "July 2018 – August 2018 (2 months)",
    items: ["Repaired computers and installed Windows, drivers and application software on desktops and notebooks.", "Learned to repair inkjet printers.", "Delivered products to customers."]
  }
];

window.SKILLS = [
  ["Frontend", ["React", "Vue.js", "JavaScript", "Functional Components", "Redux", "Vuex"]],
  ["Backend", ["Java", "Spring Boot", "NestJS", "TypeORM", "Mongoose", "JPA", "HQL", "Native SQL", "REST API"]],
  ["Database", ["MariaDB", "MySQL", "MongoDB", "SQL Query Optimization", "Database Indexing"]],
  ["Mobile", ["Ionic", "Capacitor"]],
  ["DevOps & Infrastructure", ["Linux", "Docker", "Kubernetes", "Deployment", "Production Support"]],
  ["Integration", ["REST API", "External System Integration", "Real-time Data Workflows"]]
];

window.GPS = {
  id: "gps",
  name: "GPS Tracking Platform",
  overview: "A platform that receives location data from GPS devices, processes the tracking information, and provides tracking services through web applications and backend APIs.",
  purpose: "Give users of the service up-to-date tracking information for their devices, through the web and through APIs that other systems can consume.",
  features: ["Ingestion of location data from GPS devices", "Processing of tracking information", "Tracking services in web applications", "Backend APIs for tracking data", "Realtime fleet map with vehicle status", "Vehicle detail view with sensor, signal and location readouts", "Route history with playback, distance, time and top speed", "Geofence names shown on vehicle locations"],
  responsibilities: ["System design and development", "Frontend and backend development", "Database query development and optimization", "API development", "Database indexing", "Deployment and system maintenance", "Troubleshooting and production support"],
  stack: ["React", "Java", "Spring Boot", "MariaDB", "MySQL", "MongoDB", "Docker", "Kubernetes", "Linux"],
  architecture: "A React frontend and a Java Spring Boot backend, with MariaDB / MySQL and MongoDB for data, running on Linux with Docker and Kubernetes.",
  diagrams: ["gpsBackend", "gpsClient"],
  gallery: ["gpsMap", "gpsVehicle", "gpsHistory"],
  challenges: [
    ["Continuous write volume", "A large fleet of GPS devices reports every minute. I scaled the data receivers horizontally by adding Kubernetes worker nodes and pods."],
    ["Query performance on tracking data", "Queries joining tracking data across several tables were slow. I rewrote them as native queries that return only the required fields as maps instead of full models, and indexed the columns used in WHERE and JOIN clauses."],
    ["Multi-device session management", "Each user had a single token shared across all devices. I separated sessions by device UUID and timestamp, so users can see and manage each one."]
  ],
  results: ["Cut lookup time across multiple databases from 2–3 minutes to under 10 seconds for accounts with 100 or more vehicles", "Made route history load faster while adding more detail: separately recorded events alongside positions, plus calculated route summaries"]
};

window.PROJECTS = [
  {
    id: "work", name: "Internal Work Management System", short: "Work management",
    overview: "An internal company web application for managing tasks and tracking work progress and status.",
    purpose: "Give the company one place to manage tasks and see where each piece of work stands.",
    features: ["Task management", "Work status tracking: pending, in progress and completed", "Dashboard summary of job counts", "Technician assignment with Telegram notification", "File attachments on jobs", "Vehicle sync to the tracking service when a job is finished"],
    responsibilities: ["Designed the system", "Primarily developed it independently", "Enhanced the web interface and API to meet user needs, such as adding new job types and statuses", "Deployed to production after each new feature was finished, and maintained the system afterwards"],
    stack: ["NestJS", "REST API", "TypeORM", "Mongoose", "MySQL", "MongoDB", "Docker", "Quasar"],
    architecture: "Web and mobile clients call a NestJS REST API organised into feature modules, with MySQL and MongoDB for data and external services for notifications and tracking. The diagrams are in the gallery.",
    gallery: ["wmsDashboard", "wmsTasks", "wmsDetail", "wmsFlow", "wmsArch"],
    challenges: [
      ["Vehicle data spread across several servers", "Vehicle registration data was held on several servers. I connected the API to each of them and let users choose which server a vehicle belongs to."],
      ["Slow photo uploads and timeouts", "Large or numerous job photos made uploads slow and prone to timeouts. I resized images before upload and sent them in background batches."]
    ],
    results: ["Made job dispatching easier", "Gave faster access to technician queues and field records", "Helped the team handle more jobs per day"]
  },
  {
    id: "attendance", name: "Geofencing Attendance Application", short: "Geofencing attendance",
    overview: "A mobile application for employee attendance that uses location-based area validation.",
    purpose: "Record employee check-in and check-out with validation of the employee's location.",
    features: ["Check-in", "Check-out", "Geofencing / location validation", "Live map showing the current position and time at check-in", "Check-in history with place name and time", "The same app also offers technician jobs, fuel level calculation and a GPS map camera"],
    responsibilities: ["Designed the application independently", "Developed the application independently"],
    stack: ["Ionic", "Capacitor", "MongoDB", "Java", "Spring Boot"],
    architecture: "An Ionic and Capacitor mobile client with location validation. Work areas are drawn on a web page and stored in MongoDB, using its geospatial features to validate locations.",
    gallery: ["attHome", "attIn", "attGeo", "attHistory"],
    challenges: [["Accurate, live location", "The app requests high-accuracy GPS permission and shows the user's current position in real time."]],
    results: ["Attendance is saved instantly with one tap", "Technicians can check in without visiting the office, so they can reach customers sooner"]
  },
  {
    id: "integration", name: "GPS Data Integration for External Partners", short: "Partner integration",
    overview: "A system that delivers GPS data from the main tracking platform to external companies that need vehicle tracking information.",
    purpose: "Make vehicle tracking data available to partner organisations inside their own systems.",
    features: ["REST API", "External system integration", "Real-time data delivery", "Scheduled batch delivery every 30 seconds", "Filtering and mapping of records before sending", "Failed deliveries are kept and retried"],
    responsibilities: ["Designed the integration independently", "Developed it independently"],
    stack: ["REST API", "Java", "Spring Boot", "Spring Data JPA", "MySQL"],
    architecture: "A Spring Boot scheduled job reads new positions and device data from MySQL and posts them as JSON over HTTPS to the partner endpoint. The diagrams are in the gallery.",
    gallery: ["intArch", "intFlow", "intData", "intMonitor"],
    challenges: [["Partner endpoint failures", "Rows are deleted only after the partner returns HTTP 200. Otherwise they are kept and sent again in the next cycle."]],
    results: ["Offering system integration made it easier for customers to decide to adopt the service"]
  }
];
