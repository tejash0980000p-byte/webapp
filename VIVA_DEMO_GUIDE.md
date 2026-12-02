# Assignment 12 Demo & Viva Preparation Guide
**Date:** 4-Dec-2026 | **Time:** 1:00 PM onwards | **Venue:** SMV Block, 5th Floor  
**Project:** Aadya AC Party Hall — Boutique Event Reservation & Banquet Management Portal  
**Live Production URL:** https://webapp-rfei.vercel.app/  
**GitHub Repository:** https://github.com/tejash0980000p-byte/webapp  

---

## 0.) Business Problem & Solution (10 Marks)

### How to Explain in Viva (1-Minute Pitch):
> *"My client is **Aadya AC Party Hall**, a 150-guest boutique banquet hall located in Sanjay Nagar, Bangalore. Previously, the proprietor (Arya's Father) managed all event bookings, pricing quotes, catering selections, and advance schedules manually in paper diaries and phone calls.*
>
> *This caused three major business problems:*
> 1. **Overbooking & Capacity Errors:** Without automated checks, guest counts above the licensed 150-person limit risked fire-safety and seating overcrowding.
> 2. **Opaque & Slow Price Quotes:** Customers had to call repeatedly to calculate hall slot rent + per-plate catering + stage decoration costs.
> 3. **Manual Admin Tracking & Communication:** The owner had no centralized database of users/bookings, no automated Email/SMS confirmation API, and no way to export bookings to Excel for offline kitchen/hall management.
>
> *Our web application solves all three problems by providing an 8+ page responsive portal deployed on Vercel (`https://webapp-rfei.vercel.app/`) with user authentication, a real-time cost estimator, strict 150-guest boundary enforcement, 4 relational database tables (`users`, `bookings`, `packages`, `notification_logs`), Email/SMS REST API integration (`/api/notify`), and one-click Microsoft Excel (`.xlsx`) export."*

---

## Complete Rubric Checklist & Where to Show Each Item

| # | Requirement | Marks | Exact Page / Step to Show in Demo |
| :--- | :--- | :---: | :--- |
| **0** | **Business Problem Explanation** | 10M | Explain using the pitch above (or open `CLIENT_REQUIREMENTS.md`). |
| **1** | **Deploy using Vercel** | 10M | Open **https://webapp-rfei.vercel.app/** in browser (auto-deployed from GitHub). |
| **2** | **Prepare Test Case Report** | 10M | Click **"20 Test Cases"** in footer -> click **"Auto-Run"** (25/25 PASS), plus show `test_report.html` & `TEST_CASES_REPORT.md`. |
| **3** | **Show Website on Desktop / Laptop** | 10M | Show full desktop navigation, hero, estimator, and database explorer on laptop. |
| **4** | **Show Website on Mobile** | 10M | Open `https://webapp-rfei.vercel.app/` on phone (or Chrome DevTools `F12` mobile view) and click the hamburger menu. |
| **5** | **Create Username/Password & Save in DB** | — | Go to **`login.html`** -> **"Create Account"** tab -> enter Name, Username, Email, Phone, Password -> click **"Create Account & Save to Database"**. |
| **6** | **Login using Username & Password** | — | On **`login.html`** -> **"Login"** tab -> sign in with the newly created user (or `admin` / `admin123`). |
| **7** | **Minimum 5 Web Pages to Show** | 10M | We have **10 pages**: `index.html`, `space.html`, `celebrations.html`, `gallery.html`, `packages.html`, `calculator.html`, `booking.html`, `contact.html`, `login.html`, `database.html`. |
| **8** | **Database Table Creations & Rows** | 10M | Go to **`database.html`** -> inspect `CREATE TABLE` SQL schemas & live rows for `users`, `bookings`, `packages`, `notification_logs`, and run `SELECT * FROM users;` in the SQL console. |
| **9** | **Integrating with Email / SMS / API** | 10M | Go to **`database.html`** -> click **"Ping GET /api/health"** and **"Dispatch via /api/notify"** (or submit a booking on `booking.html` to auto-send Email + SMS API & view the `200 OK` JSON response + receipt links). |

---

## LinkedIn Posts (Ready to Copy & Post)

### 1. Student Post (5 Marks)
```text
🚀 Excited to share my Assignment 12 project: Aadya AC Party Hall — A Full-Stack Banquet Management & Event Reservation Web Application!

As part of my CS & IT coursework, I designed, built, and deployed a multi-page web platform solving real-world booking, capacity validation (strict 150-guest limit), and administrative reporting challenges for a boutique party hall in Sanjay Nagar, Bangalore.

🔑 Key Engineering Highlights:
• 10 Modular Web Pages built with HTML5, Tailwind CSS & Vanilla JS (Desktop + Mobile responsive)
• User Registration & Password Authentication backed by a Relational Database (`users`, `bookings`, `packages`, `notification_logs`)
• Interactive SQL Query Runner & Schema Explorer
• Real-time Event Cost Estimator & Online Booking Engine with printable receipts
• Vercel Serverless REST API (`/api/health`, `/api/notify`) for automated Email & SMS notifications
• One-click Microsoft Excel (`.xlsx`) export via SheetJS
• 25/25 Automated Test Cases Verified (100% Pass)

🌐 Live Website: https://webapp-rfei.vercel.app/
💻 GitHub Repository: https://github.com/tejash0980000p-byte/webapp

Grateful to my faculty mentor [Tag Lecturer Name] for the guidance and evaluation framework!

#WebDevelopment #Vercel #JavaScript #FullStack #CSIT #StudentProject #SQL #RESTAPI #Assignment12
```

### 2. Client Appreciation Post (5 Marks)
```text
🙏 Heartfelt gratitude to Aadya AC Party Hall (Sanjay Nagar, Bangalore) and proprietor Arya's Father for trusting me with digitizing their venue operations!

Working closely with a real client helped me translate practical hospitality requirements—like strict 150-guest municipal seating limits, transparent per-plate catering quotes (₹350–₹580), stage decoration packages, instant Email/SMS confirmations, and one-click Excel (.xlsx) booking exports—into a live production web application.

Thank you for your valuable feedback, venue photography, and support throughout the development and testing phases!

🌐 Visit the Live Portal: https://webapp-rfei.vercel.app/
📍 Venue Location: https://maps.app.goo.gl/VdScCf5Y9qzWamcB6?g_st=aw

#ClientAppreciation #AadyaACPartyHall #Bangalore #WebDesign #DigitalTransformation #StudentDeveloper #RealWorldProject
```
