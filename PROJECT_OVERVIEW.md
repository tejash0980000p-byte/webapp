# Comprehensive Project Architecture & System Overview

**Project Name:** Aadya AC Party Hall - Banquet Management & Event Reservation Web Application  
**Student Developer:** Tejash  
**Department / Degree:** Computer Science & Information Technology  
**Client Organization:** Aadya AC Party Hall, Sanjay Nagar, Bengaluru  
**Live Production URL:** [https://webapp-rfei.vercel.app/](https://webapp-rfei.vercel.app/)  
**Live GitHub Repository:** [github.com/tejash0980000p-byte/webapp](https://github.com/tejash0980000p-byte/webapp)  
**Real Location Destination:** [Google Maps Pin](https://maps.app.goo.gl/VdScCf5Y9qzWamcB6?g_st=aw)  
**Licensed Seating Capacity:** 150 Guests Maximum  

---

## 1. Abstract & System Philosophy

**Aadya AC Party Hall** is a responsive, full-stack static web application designed and developed to modernize event reservations, cost estimation, and administrative record-keeping for a boutique banquet venue in Sanjay Nagar, Bengaluru.

The platform eliminates the operational vulnerabilities of manual paper diaries by offering:
1. **Prospective Guests:** An editorial architectural showcase, interactive transparent price estimator, and online booking engine with instant printable receipt generation.
2. **Venue Proprietor (Arya's Father):** An administrative console providing live revenue and attendance analytics, with native one-click export of all booking records into Microsoft Excel (`.xlsx`) files.
3. **Academic Evaluation Panel:** A 20 automated test cases execution runner validating layout responsiveness, boundary conditions (150 guest limit), phone regex, and SheetJS data transformation.

---

## 2. High-Level System Architecture

```mermaid
flowchart TD
    subgraph ClientLayer ["Client Presentation Layer (Multi-Page UI)"]
        Index["index.html (Home Portal)"]
        Space["space.html (The Space & Specs)"]
        Celeb["celebrations.html (Occasions Catalog)"]
        Gallery["gallery.html (Visual Gallery + Lightbox)"]
        Packages["packages.html (Catering & Decor Menus)"]
        Calc["calculator.html (Live Price Estimator)"]
        Booking["booking.html (Reservation Engine)"]
        Contact["contact.html (Maps & Contact Guide)"]
    end

    subgraph BusinessLogic ["Core Application Logic (app.js)"]
        URLParams["URL Query Parameter Parser"]
        BVA["Boundary Validator (1 - 150 Guests)"]
        CalcEngine["Cost Estimator Calculation Engine"]
        BookingEngine["Reservation & ID Generator"]
        ReceiptEngine["Printable Voucher Slip Generator"]
        AdminEngine["Admin Metrics & Status Manager"]
        TestRunner["20 Academic Test Cases Suite"]
        ExcelEngine["SheetJS .xlsx Converter"]
    end

    subgraph StorageLayer ["Client-Side Persistence & Libraries"]
        LocalStorage[("Browser LocalStorage (aadyas_bookings)")]
        SheetJS["SheetJS (xlsx.full.min.js)"]
        Confetti["Canvas Confetti CDN"]
        TailwindCDN["Tailwind CSS + Custom Design Tokens"]
    end

    Index --> URLParams
    Calc --> URLParams
    Celeb --> URLParams
    URLParams --> Booking
    Booking --> BVA
    BVA --> BookingEngine
    BookingEngine --> LocalStorage
    BookingEngine --> ReceiptEngine
    BookingEngine --> Confetti
    Calc --> CalcEngine
    AdminEngine --> LocalStorage
    AdminEngine --> ExcelEngine
    ExcelEngine --> SheetJS
    TestRunner --> BVA
```

---

## 3. Modular Multi-Page Inventory

| Page File | Page Title | Primary Functional Role & User Features |
| :--- | :--- | :--- |
| **`index.html`** | Home Portal | Split-gallery hero, location eyebrow, quick date check bar, overview highlight cards, and transit anchor. |
| **`space.html`** | The Space & Architecture | 4 spatial pillars (Capacity, Climate, Dining, Continuity), verified stage photography, and technical specifications matrix. |
| **`celebrations.html`** | Celebrations & Occasions | 6 tailored packages (Weddings, Birthdays, Namakarana, Engagements, Upanayana, Corporate) with instant occasion pre-fill buttons. |
| **`gallery.html`** | Visual Catalog | 8 authentic venue captures, interactive category filter tabs (Stages, Dining, Celebrations), and click-to-enlarge Lightbox modal. |
| **`packages.html`** | Catering & Decor Packages | 3 in-house catering collections (₹350, ₹450, ₹580/plate), 4 stage decoration tiers, and time slot rental breakdown. |
| **`calculator.html`** | Interactive Cost Estimator | Real-time quotation engine with slider controls (20-150 guests), package selects, add-on checkboxes, and "Transfer to Booking" action. |
| **`booking.html`** | Formal Reservation Engine | Online reservation form enforcing the strict 150-guest limit, 10-digit mobile regex, past date block, and instant receipt modal. |
| **`contact.html`** | Contact & Location Guide | Turn-by-turn Google Maps launch CTA, GPS address, visiting hours, transit distances, and direct telephone/WhatsApp links. |

---

## 4. Technical Stack & Architectural Decisions

### 4.1 Technology Stack Matrix
- **Markup:** Semantic HTML5 (`cleanUrls: true` compatible)
- **Styling:** Tailwind CSS CDN + Handcrafted Custom Architectural CSS (`styles.css`)
- **Typography:** Google Fonts (*Cormorant Garamond* for serif headlines + *Plus Jakarta Sans* for body text)
- **Icons:** Font Awesome 6 Solid & Brands Suite
- **Scripting:** Modern Vanilla JavaScript (ES6+ Modules, zero compilation requirement)
- **Spreadsheet Generation:** SheetJS (`xlsx.full.min.js` v0.18.5)
- **Micro-Animations:** Canvas Confetti (`confetti.browser.min.js` v1.6.0)
- **Hosting / Deployment:** Vercel Static Edge Server & GitHub Version Control

### 4.2 Why Static Front-End Architecture?
1. **Zero Deployment Overhead:** Evaluators can inspect the project by double-clicking `index.html` without running database installations or server daemons.
2. **Instant Performance:** Pre-compiled static assets load with near-zero latency (`< 150ms`).
3. **High Reliability:** Immune to database connection timeouts and backend server crashes during viva demonstrations.

---

## 5. Data Storage Schema & Excel Export Specification

### 5.1 LocalStorage Schema (`aadyas_bookings`)
Each booking is stored as a JSON object within an array in browser `localStorage`:
```json
{
  "id": "APH-2026-1001",
  "name": "Ramesh Kumar",
  "phone": "9845123456",
  "email": "ramesh.k@gmail.com",
  "eventType": "Wedding & Reception",
  "eventDate": "2026-12-05",
  "slot": "Full Day (07:00 AM - 11:00 PM)",
  "guests": 150,
  "catering": "North Indian Royal Buffet (₹450/plate)",
  "decor": "Royal Gold & Drapery (₹25,000)",
  "estimatedCost": 140000,
  "status": "Confirmed",
  "notes": "Requires bridal suite early access",
  "bookedOn": "2026-11-20 14:30"
}
```

### 5.2 SheetJS Export Columns Schema
When the owner clicks **"Export to Excel (.xlsx)"**, the data is transformed into a clean tabular structure with auto-fitted columns:
1. `Sl No` (Width: 6)
2. `Booking Reference ID` (Width: 20)
3. `Client Full Name` (Width: 22)
4. `Mobile Number` (Width: 15)
5. `Email ID` (Width: 25)
6. `Event Date` (Width: 14)
7. `Time Slot` (Width: 30)
8. `Occasion / Function Type` (Width: 28)
9. `Guests (Capacity: 150)` (Width: 15)
10. `Catering Package Selected` (Width: 35)
11. `Decoration Package` (Width: 30)
12. `Estimated Cost (INR)` (Width: 18)
13. `Booking Status` (Width: 15)
14. `Special Requests / Notes` (Width: 35)
15. `Record Timestamp` (Width: 20)

---

## 6. Academic Examination & Viva Voce Q&A Cheat Sheet

- **Q1: Why is there a strict check on 150 guests?**  
  *Answer:* The client's physical premises in Sanjay Nagar has a licensed seating capacity of exactly 150 guests. Allowing bookings beyond 150 would violate municipal fire safety and create overcrowding in the dining hall. Both HTML5 `max="150"` and JavaScript boundary assertions prevent any input $> 150$.

- **Q2: How does SheetJS export without a server?**  
  *Answer:* SheetJS (`xlsx.full.min.js`) runs purely in client-side JavaScript. It accepts array of objects, generates an in-memory ZIP archive formatted as an OpenXML spreadsheet (`.xlsx`), creates a binary Blob, and triggers browser file download via an invisible anchor element.

- **Q3: How is state shared across different HTML pages?**  
  *Answer:* State is synchronized via two mechanisms:
  1. `localStorage`: For persistent booking records and admin analytics.
  2. `URLSearchParams`: For passing selections (occasion, time slot, guest count, catering, decor) across pages without page state loss.

- **Q4: How do you protect against past date bookings?**  
  *Answer:* In `setupDatePickerConstraints()`, the script reads current system date, adds 1 day (`tomorrow`), and assigns it to the `min` attribute of date pickers.

---

## 7. Local Execution & Verification Guide

### Quick Launch:
Double-click `index.html` in Windows Explorer to launch in your default web browser.

### Local Web Server (Optional):
```powershell
cd "c:\Users\TejasH\.gemini\antigravity\scratch\aadyas-party-hall"
python -m http.server 3000
```
Visit `http://localhost:3000` in your web browser.
