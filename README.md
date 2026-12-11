# 🌿 GLITCH2GREEN — Campus Waste & Facility Management

> **A nature-inspired, clean, and professional campus platform designed to detect, report, and eliminate campus wastage across cafeterias, hostels, washrooms, classrooms, and grounds.**

---

## 👥 Exactly 3 Supported Roles & Workflow

```text
[🎓 Student]                               [🛠 Staff]                            [🛡 Admin]
    │                                          │                                     │
    ├─ 1. Files Waste Report                   │                                     │
    │   (Food waste, Leaking tap,              │                                     │
    │    AC/Lights left on, Overflowing bins)  │                                     │
    │                                          │                                     │
    ├─────────────────────────────────────────►├─ 2. Sees in Action Queue            │
    │                                          │   (Picks task: "Assign to Me")      │
    │                                          │                                     │
    │                                          ├─ 3. Starts Work ("In Progress")     │
    │                                          │                                     │
    │                                          ├─ 4. Resolves & Records Impact       │
    │                                          │   (Kg waste cleared, L water saved) │
    │                                          │                                     │
    ├◄─────────────────────────────────────────┴────────────────────────────────────►├─ 5. Full Governance Access
    │   Tracks live resolution & earns pts                                           │   - Report Management
    │                                                                                │   - Staff Management
    │                                                                                │   - User Management
    │                                                                                │   - Hotspot Analytics
```

---

## 🎯 Features by Role

### 1. 🎓 Student Portal
- **File Campus Waste Report**:
  - Categories: Food Waste (Mess/Canteen), Plastic & Paper Litter, Water Leak / Broken Tap, Lights & AC Left On, Overflowing Bins.
  - Location Selector: Campus Buildings (Central Canteen, Hostel Blocks A/B/C, Academic Blocks A/B, Library, Labs, Sports Complex).
  - Urgency level: Low, Medium, High, Emergency.
  - Photo evidence link and description.
- **Green Points Reward**: Earns +20 points per verified report filed.
- **My Submitted Reports & Live Status Tracker**:
  - Live timeline: `Submitted` ➜ `Assigned (Staff Name)` ➜ `In Progress` ➜ `Resolved`.

### 2. 🛠 Staff Portal (Facilities & Sanitation Crew)
- **Open Campus Reports Queue**: Real-time view of student-reported issues.
- **Task Assignment**: One-click "Assign to Me" or reassign to team members.
- **Status Updates**: Move tasks from `Assigned` to `In Progress`.
- **Resolution & Waste Recording**:
  - Input: kilograms of food/plastic waste cleared and diverted to compost/recycling.
  - Input: liters of clean water saved by fixing tap leaks.
  - Input: kilowatt-hours of electricity conserved by turning off unmanaged ACs.
  - Attach proof / after-photo URL.

### 3. 🛡 Admin Governance Hub
- **Campus Waste KPIs**: Total reports filed, Resolution rate (%), Total waste cleared (kg), Water saved (Liters), Electricity saved (kWh).
- **Report Management**: Master ledger across all buildings; dispatch staff, override status (`Submitted`, `Assigned`, `In Progress`, `Resolved`, `Closed`), delete duplicate reports.
- **Staff Management**: Monitor sanitation & maintenance staff, active workload, completed tasks count, and efficiency rate (%).
- **User Management**: View all campus students, staff, and admins; edit user roles (`student`, `staff`, `admin`); activate/suspend accounts.
- **Campus Hotspot Analytics**: High-frequency wastage locations ranking and category distribution.

---

## 📁 Repository Structure

```text
Glitchxgreen/
├── README.md                      # Documentation and workflow guide
│
├── frontend/                      # React.js (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx         # Role Switcher (Student, Staff, Admin)
│   │   │   ├── StudentPortal.jsx  # Waste report filing & status timeline
│   │   │   ├── StaffPortal.jsx    # Facilities task queue & waste logger
│   │   │   ├── AdminPortal.jsx    # User, Staff, Report management & Analytics
│   │   │   └── Footer.jsx         # Campus sustainability footer
│   │   ├── services/
│   │   │   └── api.js             # Campus reports & admin REST client
│   │   ├── index.css              # Nature greenery theme tokens & glassmorphism
│   │   └── App.jsx                # Core coordinator
│
├── backend/                       # Node.js + Express API
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── reportController.js# Submit, assign, resolve, delete waste reports
│   │   │   └── adminController.js # User management, staff workload, analytics
│   │   ├── routes/
│   │   │   ├── reportRoutes.js    # /api/reports
│   │   │   └── adminRoutes.js     # /api/admin
│   │   ├── services/
│   │   │   └── mockDataStore.js   # Fast in-memory campus store
│   │   └── server.js              # Runs on port 5001
│
└── supabase/                      # PostgreSQL Schema & Seed Data
    ├── schema.sql                 # users, campus_reports, staff_assignments, admin_logs
    └── seed.sql                   # Realistic campus students, staff, admin, and reports
```

---

## 🚀 Running Locally

```bash
# 1. Start Backend API (Port 5001)
cd backend
npm start

# 2. Start Frontend App (Port 3000)
cd frontend
npm run dev
```

Visit [http://127.0.0.1:3000](http://127.0.0.1:3000) in your browser. Use the top-right **Role Switcher** to seamlessly test the Student, Staff, and Admin portals!
