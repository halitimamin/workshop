export type ProjectIdeaIconKey =
  | 'utensils'
  | 'car'
  | 'ticket'
  | 'scissors'
  | 'stethoscope'
  | 'book';

export interface ProjectIdeaGuide {
  id: string;
  title: string;
  algeriaBrandName: string;
  shortTagline: string;
  category: string;
  repoSlug: string;
  iconKey: ProjectIdeaIconKey;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  buildTime: string;
  paletteSummary: string;
  userFeatures: string[];
  adminFeatures: string[];
  tables: string[];
  frontendPrompt: string;
  backendAdminPrompt: string;
  testChecklist: {
    id: string;
    title: string;
    detail: string;
  }[];
}

export const SUPABASE_MCP_CONFIG_JSON = `{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "supabase": {
      "type": "remote",
      "url": "https://mcp.supabase.com/mcp",
      "enabled": true
    }
  }
}`;

export const PROJECT_IDEA_GUIDES: ProjectIdeaGuide[] = [
  {
    id: 'restaurant',
    title: 'Restaurant Menu & Quick Order',
    algeriaBrandName: 'Dar El Djazair Kitchen',
    shortTagline:
      'Digital menu in DZD, instant tray/cart, dine-in or takeaway ordering & live kitchen order code.',
    category: 'Food & Hospitality',
    repoSlug: 'dar-el-djazair-restaurant',
    iconKey: 'utensils',
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-500/50',
    accentText: 'text-amber-800',
    buildTime: '~2 min',
    paletteSummary: 'Warm Cream (#FAF7F2), Deep Charcoal (#1C1917), Spiced Terracotta (#C2410C), Olive (#166534)',
    userFeatures: [
      'Category tabs (Grills, Traditional, Tacos/Sandwiches, Drinks)',
      'Add-to-order tray with live DZD total',
      'Order form (Name, 05/06/07 phone, Dine-in / Takeaway / Delivery, Wilaya)',
      'Instant Order Receipt Ticket with tracking code',
    ],
    adminFeatures: [
      'Live incoming order queue (Pending → Preparing → Ready)',
      'Add, edit price (DZD), or toggle out-of-stock menu items',
      'Today revenue in DA & order count KPIs',
    ],
    tables: ['menu_items', 'orders'],
    frontendPrompt: `Build a fast, clean, single-folder restaurant menu & quick-order web app for Algeria called "Dar El Djazair Kitchen" (Batna, Algeria).

STRICT RULES (FAST & SIMPLE — ZERO AI SLOP):
- Use ONLY 3 clean files: index.html, styles.css, and app.js (plus optional config.js). NO React, NO npm, NO build tools, NO frameworks.
- NO external images or stock photos at all — use crisp Lucide icons via CDN (<script src="https://unpkg.com/lucide@latest"></script>) or clean inline SVGs only.
- Anti-AI-slop visual craft: Warm editorial bistro aesthetic — Cream paper background (#FAF7F2), crisp white cards, Deep Espresso ink (#1C1917), Spiced Terracotta primary (#C2410C), Fresh Olive accents (#166534). Use Google Fonts: "Plus Jakarta Sans" (headings) + "Inter" (body) + "JetBrains Mono" (prices & order codes). Sharp 1.5px borders, clean generous spacing, NO generic purple gradients, NO fake testimonials, NO bloated hero fluff.
- Mobile-first & super fast for an AI agent to generate cleanly in one pass.

ALGERIA LOCALIZATION:
- All prices in Algerian Dinars formatted cleanly like "850 DA" or "1,400 DA".
- Realistic Algerian dishes (Chakhchoukha Batnia, Mechoui Plate, Chicken Shawarma, Tacos Gratiné, Bourek, Mint Tea, Hamoud Boualem).
- Phone validation for Algerian mobile numbers (starts with 05, 06, or 07 — 10 digits).
- Order type selector: Dine-in (Table #), Takeaway, or Local Delivery (with Wilaya selector defaulting to "05 - Batna").

CORE FEATURES TO BUILD NOW:
1. Compact header with restaurant icon logo, "Open Today · Batna" status pill, subtle "Admin" link (href="./admin.html"), and Order Tray button with item badge count.
2. Category filter pills (All, Traditional, Grills, Fast Food, Drinks) + live menu card grid (icon badge, dish name, short description, prep time badge, price in DA, and "+ Add" button).
3. Sticky / slide-over Order Tray showing selected items, +/- quantity controls, total in DA, and quick checkout form (Full Name, Phone, Order Type, Notes).
4. On submit: generate an Order Code (e.g. "ORD-4821"), save order via the dataService layer, and show a crisp printable/clearable confirmation card.
5. Quick "Track My Order" lookup bar where a customer can enter their Order Code to see its status (Pending / Preparing / Ready).

SUPABASE-READY ARCHITECTURE (IMPORTANT FOR NEXT STEP):
- Keep ALL data reading/writing inside one clearly marked async object in app.js: \`const dataService = { async getMenuItems() {...}, async createOrder(order) {...}, async getOrderByCode(code) {...} };\`
- For now, seed realistic menu items and store orders in localStorage inside dataService, with a clear \`// SUPABASE_CONFIG\` block at the top (SUPABASE_URL, SUPABASE_ANON_KEY placeholders) so we can swap localStorage for Supabase in Step 3 without touching the UI.`,
    backendAdminPrompt: `You are connected to my Supabase project via Supabase MCP. Let's turn "Dar El Djazair Kitchen" into a real full-stack product with a PostgreSQL backend and a secure Admin Dashboard!

STEP 1 — CREATE POSTGRESQL TABLES VIA SUPABASE MCP:
Create two clean tables in public schema:
1. \`menu_items\`: id (uuid PK default gen_random_uuid()), name (text not null), category (text not null), description (text), price_dzd (integer not null check (price_dzd > 0)), prep_minutes (integer default 15), icon_name (text default 'utensils'), is_available (boolean default true), created_at (timestamptz default now()).
2. \`orders\`: id (uuid PK default gen_random_uuid()), order_code (text unique not null), customer_name (text not null), customer_phone (text not null), order_type (text not null check (order_type in ('dine_in','takeaway','delivery'))), wilaya (text default '05 - Batna'), notes (text), items (jsonb not null), total_dzd (integer not null), status (text not null default 'pending' check (status in ('pending','preparing','ready','completed','cancelled'))), created_at (timestamptz default now()).
- Seed 8 realistic Algerian menu items into \`menu_items\` (Chakhchoukha Batnia, Mechoui, Tacos Gratiné, Shawarma, Bourek, Chorba Frik, Mint Tea, Hamoud Boualem).

STEP 2 — ENABLE ROW LEVEL SECURITY (RLS) PROPERLY:
- Enable RLS on both \`menu_items\` and \`orders\`.
- \`menu_items\`: allow \`SELECT\` \`TO anon, authenticated\`; allow \`INSERT, UPDATE, DELETE\` \`TO authenticated\`.
- \`orders\`: allow \`INSERT\` and \`SELECT\` \`TO anon, authenticated\` (so customers can place orders and track by order_code); allow \`UPDATE, DELETE\` \`TO authenticated\` (for admin status updates).
- NEVER use deprecated \`auth.role()\`, always use \`TO anon\` / \`TO authenticated\`, and NEVER put the service_role key in any frontend file.

STEP 3 — WIRE THE EXISTING FRONTEND (index.html + app.js):
- Fetch my Supabase Project URL and Publishable/Anon Key using Supabase MCP and place them in \`config.js\`.
- Load \`@supabase/supabase-js\` v2 via official CDN in \`index.html\` and replace the localStorage logic inside \`dataService\` in \`app.js\` with real Supabase queries (\`getMenuItems\`, \`createOrder\`, \`getOrderByCode\`). Keep the exact clean UI untouched.

STEP 4 — BUILD THE ADMIN DASHBOARD (admin.html + admin.js):
- Create \`admin.html\` matching the exact same clean Cream/Charcoal/Terracotta icon-only design system (zero images, Lucide icons only).
- Gate the dashboard behind real **Supabase Email + Password Auth** (\`supabase.auth.signInWithPassword\`). Include a clear sign-out button.
- Once logged in, show:
  1. 4 clean KPI cards: Total Orders Today, Pending Orders, Completed Orders, Total Revenue (DA).
  2. Live Orders Management table/cards with status filter tabs and 1-click status buttons (\`Pending → Preparing → Ready → Completed\`) that update Supabase immediately.
  3. Menu Manager tab to add a new dish (name, category, price in DA, icon) or toggle \`is_available\` on/off.
- Run \`get_advisors\` via Supabase MCP after schema setup to verify there are zero critical security warnings.`,
    testChecklist: [
      {
        id: 'live-ui',
        title: 'Open your live Netlify URL on laptop & phone',
        detail: 'Check that all menu items load from Supabase in DA, icons are crisp, and layout fits mobile screens cleanly.',
      },
      {
        id: 'submit-order',
        title: 'Place a real test order from the customer page',
        detail: 'Add 2 Algerian dishes to the tray, fill a test 0550xxxxxx phone number, submit, and copy your ORD-xxxx code.',
      },
      {
        id: 'verify-db',
        title: 'Confirm the order exists in Supabase Table Editor',
        detail: 'Open Supabase Dashboard → Table Editor → orders and verify your new row + JSON items are saved in Postgres.',
      },
      {
        id: 'track-persist',
        title: 'Refresh the page & test Order Tracking',
        detail: 'Hard-refresh index.html and search your ORD-xxxx code — confirm it loads live from the 24h cloud database.',
      },
      {
        id: 'admin-manage',
        title: 'Sign into /admin.html & update order status',
        detail: 'Log in with your Supabase Auth admin email, switch your test order to "Preparing" or "Ready", then re-check the customer tracker!',
      },
      {
        id: 'security-check',
        title: 'Quick security & menu toggle test',
        detail: 'Toggle one dish unavailable in Admin, refresh index.html to see it update, and confirm zero service_role keys exist in your repo.',
      },
    ],
  },
  {
    id: 'car-wash',
    title: 'Car Wash Appointment Booking',
    algeriaBrandName: 'Lavage Express DZ',
    shortTagline:
      'Pick vehicle size & wash package in DZD, reserve an available time slot & get a quick bay ticket.',
    category: 'Local Services',
    repoSlug: 'lavage-express-dz',
    iconKey: 'car',
    accentBg: 'bg-sky-50',
    accentBorder: 'border-sky-500/50',
    accentText: 'text-sky-800',
    buildTime: '~2 min',
    paletteSummary: 'Crisp Snow (#F8FAFC), Deep Slate (#0F172A), Hydro Blue (#0284C7), Electric Lime (#84CC16)',
    userFeatures: [
      'Vehicle type selector (Citadine, Berline, SUV / 4x4, Utilitaire)',
      'Wash packages in DA (Extérieur, Complet, VIP Polissage) with duration',
      'Date & live time-slot picker (08:30 – 19:00) + Algerian plate & phone',
      'Instant Booking Ticket with reference code & lookup status',
    ],
    adminFeatures: [
      'Today bay queue board (Booked → Washing → Ready for Pickup)',
      'Block/manage time slots & edit package pricing in DA',
      'Daily bookings & estimated revenue (DA) KPIs',
    ],
    tables: ['wash_packages', 'appointments'],
    frontendPrompt: `Build a fast, clean, single-folder Car Wash Appointment Booking web app for Algeria called "Lavage Express DZ" (Batna, Algeria).

STRICT RULES (FAST & SIMPLE — ZERO AI SLOP):
- Use ONLY 3 clean files: index.html, styles.css, and app.js (plus optional config.js). NO React, NO npm, NO build tools.
- NO photos or external images at all — use crisp Lucide icons via CDN (<script src="https://unpkg.com/lucide@latest"></script>) or clean inline SVGs only.
- Anti-AI-slop visual craft: Clean precision automotive service aesthetic — Crisp Cool Off-White (#F8FAFC), Deep Slate ink (#0F172A), Hydro Cobalt primary (#0284C7), Neon Safety Lime badges (#84CC16). Google Fonts: "Space Grotesk" (headings) + "Inter" (body) + "JetBrains Mono" (time slots, prices & booking codes). Clean 1.5px borders, clear step-by-step layout, NO purple gradients, NO messy animations.
- Simple, modular code so OpenCode builds it quickly with zero bugs.

ALGERIA LOCALIZATION:
- Prices in Algerian Dinars ("600 DA", "1,200 DA", "2,500 DA") adjusted slightly for SUV / 4x4 (+200 DA).
- Algerian vehicle license plate format helper (e.g., "01425-122-05" with Wilaya code like 05, 16, 25, 31) and 10-digit Algerian mobile validation (05/06/07).
- Working hours realistic for Algeria: 08:30 to 19:00 in 45-minute slots.

CORE FEATURES TO BUILD NOW:
1. Clean top bar with droplet/car icon brand, "Open · 08:30–19:00" badge, and "Admin" link (href="./admin.html").
2. Interactive 3-step booking flow on one clean page:
   - Step A: Choose Vehicle Size (Citadine, Berline, SUV/4x4, Utilitaire) using icon cards.
   - Step B: Choose Wash Package (Lavage Extérieur 600 DA · 20m, Lavage Complet 1,200 DA · 40m, Nettoyage Intérieur Deep 1,800 DA · 60m, Pack VIP Brillance 2,500 DA · 75m).
   - Step C: Pick Date + click an available Time Slot pill + enter Owner Name, Phone (05/06/07), and Plate / Wilaya.
3. Live Booking Summary Card showing selected vehicle, package, slot, and exact total in DA.
4. Instant Booking Confirmation Card with unique Booking Code (e.g. "WASH-309") + "Check Booking Status" lookup input.

SUPABASE-READY ARCHITECTURE (IMPORTANT FOR NEXT STEP):
- Put ALL data operations inside one async object in app.js: \`const dataService = { async getPackages() {...}, async getBookedSlots(date) {...}, async createAppointment(data) {...}, async findByCode(code) {...} };\`
- Start with localStorage + seeded packages inside dataService, plus a top \`// SUPABASE_CONFIG\` block ready to swap cleanly to Supabase in Step 3.`,
    backendAdminPrompt: `You are connected to my Supabase project via Supabase MCP. Let's connect "Lavage Express DZ" to a real PostgreSQL backend and build its Admin Dashboard!

STEP 1 — CREATE POSTGRESQL TABLES VIA SUPABASE MCP:
Create two clean tables in public schema:
1. \`wash_packages\`: id (uuid PK default gen_random_uuid()), name (text not null), description (text), base_price_dzd (integer not null check (base_price_dzd > 0)), duration_minutes (integer not null), icon_name (text default 'sparkles'), is_active (boolean default true), created_at (timestamptz default now()).
2. \`appointments\`: id (uuid PK default gen_random_uuid()), booking_code (text unique not null), customer_name (text not null), customer_phone (text not null), vehicle_type (text not null), plate_number (text), package_id (uuid references wash_packages(id)), package_name (text not null), total_dzd (integer not null), booking_date (date not null), time_slot (text not null), status (text not null default 'booked' check (status in ('booked','washing','ready','completed','cancelled'))), created_at (timestamptz default now()).
- Seed the 4 Algerian wash packages (600 DA, 1200 DA, 1800 DA, 2500 DA).

STEP 2 — ENABLE ROW LEVEL SECURITY (RLS) PROPERLY:
- Enable RLS on \`wash_packages\` and \`appointments\`.
- \`wash_packages\`: allow \`SELECT\` \`TO anon, authenticated\`; allow \`INSERT, UPDATE, DELETE\` \`TO authenticated\`.
- \`appointments\`: allow \`INSERT\` and \`SELECT\` \`TO anon, authenticated\` (so customers can book, see taken slots, and check their booking code); allow \`UPDATE, DELETE\` \`TO authenticated\` (for admin queue management).
- Use \`TO anon\` / \`TO authenticated\` (never deprecated \`auth.role()\`) and never put service_role keys in frontend files.

STEP 3 — WIRE EXISTING FRONTEND (index.html + app.js):
- Use Supabase MCP to get my Project URL and Publishable/Anon Key and save them in \`config.js\`.
- Load \`@supabase/supabase-js\` v2 via CDN and replace localStorage inside \`dataService\` so booked slots actually disable in real time from Postgres and new bookings save directly to \`appointments\`.

STEP 4 — BUILD ADMIN DASHBOARD (admin.html + admin.js):
- Create \`admin.html\` using the exact same Snow/Slate/Hydro-Blue/Lime icon-only design (no images, Lucide icons only).
- Protect it with **Supabase Email + Password Auth** (\`supabase.auth.signInWithPassword\`) + Sign Out button.
- Once authenticated, display:
  1. 4 KPI cards: Today's Cars, Currently Washing, Ready for Pickup, Today's Revenue (DA).
  2. Date filter & Live Wash Queue cards with 1-click workflow buttons (\`Booked → Washing → Ready → Completed / Cancel\`).
  3. Packages Manager section to edit prices in DA or toggle packages active/inactive.
- Run \`get_advisors\` via Supabase MCP to confirm zero critical security warnings.`,
    testChecklist: [
      {
        id: 'live-ui',
        title: 'Open your live Netlify URL & verify packages load',
        detail: 'Confirm all 4 wash packages load from Supabase with crisp icons and accurate DA pricing.',
      },
      {
        id: 'book-slot',
        title: 'Book a real Car Wash slot',
        detail: 'Pick SUV/4x4 + Lavage Complet, pick today + 10:00 slot, submit with an Algerian 06xx number, and note your WASH-xxx code.',
      },
      {
        id: 'slot-taken',
        title: 'Refresh & verify double-booking prevention',
        detail: 'Reload the page and select the same date — confirm the 10:00 slot now appears booked from Supabase!',
      },
      {
        id: 'verify-db',
        title: 'Inspect the row in Supabase Table Editor',
        detail: 'Verify your new appointment row is stored cleanly in the public.appointments table.',
      },
      {
        id: 'admin-queue',
        title: 'Sign into /admin.html & move car to "Washing" / "Ready"',
        detail: 'Log in as admin, update your test car status, and verify the status updates on the customer lookup bar.',
      },
      {
        id: 'security-check',
        title: 'Confirm zero secret keys & clean mobile view',
        detail: 'Test the booking page on your phone screen and verify only the publishable/anon key is in config.js.',
      },
    ],
  },
  {
    id: 'event-registration',
    title: 'Event & Workshop Registration',
    algeriaBrandName: 'GDGC Batna Tech Pass',
    shortTagline:
      'Event schedule, live seat counter, instant student registration form & digital badge pass.',
    category: 'Community & Campus',
    repoSlug: 'algeria-event-registration',
    iconKey: 'ticket',
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-600/50',
    accentText: 'text-emerald-900',
    buildTime: '~2 min',
    paletteSummary: 'Mint Paper (#F6FBF4), Forest Dark (#093316), Neon Lime (#76F512), Google Blue (#4285F4)',
    userFeatures: [
      'Clean event hero with live Seats Remaining progress bar',
      'Track / Session selector cards with icon badges (AI, Web, Cloud)',
      'Registration form (Full Name, Email, 05/06/07 phone, University/Wilaya, Level)',
      'Instant Digital Event Pass card with unique Pass ID (e.g. EVT-042)',
    ],
    adminFeatures: [
      'Attendee list with search, track filter & 1-click Check-In button',
      'Live capacity KPIs (Registered, Checked-In, Spots Left)',
      'Export attendee list to CSV directly from the browser',
    ],
    tables: ['event_tracks', 'registrations'],
    frontendPrompt: `Build a fast, crisp, single-folder Event & Workshop Registration web app for Algeria called "Batna Dev Summit — Event Pass" (University of Batna 2, Algeria).

STRICT RULES (FAST & SIMPLE — ZERO AI SLOP):
- Use ONLY 3 clean files: index.html, styles.css, and app.js (plus optional config.js). NO React, NO npm, NO build tools.
- NO photos or external images at all — use crisp Lucide icons via CDN (<script src="https://unpkg.com/lucide@latest"></script>) or clean inline SVGs only.
- Anti-AI-slop visual craft: High-contrast neo-editorial developer event design — Soft Paper Mint (#F6FBF4), crisp white cards, Deep Forest ink (#093316), Vibrant Lime accent (#76F512), Cobalt highlight (#4285F4). Google Fonts: "Space Grotesk" (display) + "Inter" (body) + "JetBrains Mono" (pass codes & seat counters). Crisp 2px borders, subtle solid offset shadows, ZERO purple gradients, ZERO cheesy stock imagery.
- Compact and clean so OpenCode generates everything quickly in one clean pass.

ALGERIA LOCALIZATION:
- Location: "University of Batna 2 — Auditorium Hall, Batna, Algeria" (Free Entry · 0 DA).
- Wilaya dropdown (05 - Batna default + major Algerian wilayas) and University / Organization field.
- Algerian phone format validation (05/06/07 — 10 digits) + student level selector (L1–L3, Master, Engineer, Graduate).

CORE FEATURES TO BUILD NOW:
1. Crisp header with calendar/ticket icon logo, event date pill, live "Seats Left" pill, and "Organizer Admin" link (href="./admin.html").
2. Compact Event Highlights & Schedule Tracks (3 icon cards: Web Engineering, AI Agents & Tools, Cloud & Databases) showing available seats per track.
3. Clean Registration Form (Full Name, Email, Phone, University/Company, Wilaya, Track Selection, Experience Level) with duplicate-email friendly error message.
4. Instant Digital Pass View upon registration: sleek icon-driven ticket card showing attendee name, track badge, unique Pass Code (e.g., "PASS-2026-041"), and a "Find My Pass" lookup input by email or code.

SUPABASE-READY ARCHITECTURE (IMPORTANT FOR NEXT STEP):
- Isolate ALL data calls in one clean async \`dataService\` object in app.js: \`getTracks()\`, \`getSeatStats()\`, \`registerAttendee(payload)\`, \`lookupPass(query)\`.
- Use localStorage + default tracks for now, with a top \`// SUPABASE_CONFIG\` block ready to switch seamlessly to Supabase in Step 3.`,
    backendAdminPrompt: `You are connected to my Supabase project via Supabase MCP. Let's power "Batna Dev Summit — Event Pass" with a real Supabase PostgreSQL backend and Organizer Admin Dashboard!

STEP 1 — CREATE POSTGRESQL TABLES VIA SUPABASE MCP:
Create two clean tables in public schema:
1. \`event_tracks\`: id (uuid PK default gen_random_uuid()), title (text not null), speaker_or_room (text), time_label (text), capacity (integer not null default 60), icon_name (text default 'code'), is_open (boolean default true), created_at (timestamptz default now()).
2. \`registrations\`: id (uuid PK default gen_random_uuid()), pass_code (text unique not null), full_name (text not null), email (text unique not null), phone (text not null), university (text), wilaya (text default '05 - Batna'), track_id (uuid references event_tracks(id)), track_title (text not null), level (text not null), checked_in (boolean not null default false), checked_in_at (timestamptz), created_at (timestamptz default now()).
- Seed 3 tracks ("Web Engineering", "AI Agents & Tools", "Cloud & Databases") with capacities (60, 80, 60).

STEP 2 — ENABLE ROW LEVEL SECURITY (RLS) PROPERLY:
- Enable RLS on both \`event_tracks\` and \`registrations\`.
- \`event_tracks\`: allow \`SELECT\` \`TO anon, authenticated\`; allow \`INSERT, UPDATE, DELETE\` \`TO authenticated\`.
- \`registrations\`: allow \`INSERT\` and \`SELECT\` \`TO anon, authenticated\` (for registration, live seat counts, and pass lookup); allow \`UPDATE, DELETE\` \`TO authenticated\` (for organizer check-in and attendee management).
- Always use \`TO anon\` / \`TO authenticated\` (never deprecated \`auth.role()\`) and never expose service_role keys in browser code.

STEP 3 — WIRE EXISTING FRONTEND (index.html + app.js):
- Fetch my Supabase Project URL and Publishable/Anon Key via Supabase MCP and put them in \`config.js\`.
- Load \`@supabase/supabase-js\` v2 via CDN and upgrade \`dataService\` in \`app.js\` to read live tracks, calculate real seats left from Postgres, insert new registrations (handling duplicate email errors gracefully), and look up passes live.

STEP 4 — BUILD ORGANIZER ADMIN DASHBOARD (admin.html + admin.js):
- Build \`admin.html\` in the exact same Mint/Forest/Neon-Lime icon-only style (no images, Lucide icons only).
- Protect with **Supabase Email + Password Auth** (\`supabase.auth.signInWithPassword\`) + Sign Out button.
- Include:
  1. 4 KPI cards: Total Registered, Checked-In Count, Attendance %, Open Seats Left.
  2. Attendee Search + Track Filter + 1-click **"Check In / Undo"** toggle button that updates \`checked_in\` and \`checked_in_at\` in Supabase.
  3. **"Export CSV"** button so organizers can download the full attendee list in one click.
  4. Track capacity / open-registration toggle panel.
- Run \`get_advisors\` via Supabase MCP after schema setup to ensure zero critical security warnings.`,
    testChecklist: [
      {
        id: 'live-ui',
        title: 'Open your live Netlify link & check seat counters',
        detail: 'Verify all 3 workshop tracks load from Supabase and the seat progress bar renders accurately.',
      },
      {
        id: 'register-pass',
        title: 'Register yourself as the first attendee',
        detail: 'Submit the form with your email & 05/06/07 phone and verify your unique Digital Event Pass displays immediately.',
      },
      {
        id: 'seat-decrement',
        title: 'Refresh the page & check live seat count',
        detail: 'Hard-refresh the page and verify remaining seats decreased by 1 (proof it is reading from Postgres!).',
      },
      {
        id: 'duplicate-check',
        title: 'Test duplicate email protection',
        detail: 'Try registering again with the same email and confirm a clear, friendly message appears instead of crashing.',
      },
      {
        id: 'admin-checkin',
        title: 'Log into /admin.html & check in your attendee',
        detail: 'Sign in with your Supabase Auth organizer account, click "Check In", and test the Export CSV button.',
      },
      {
        id: 'security-check',
        title: 'Verify mobile pass & clean security',
        detail: 'Open your live URL on your phone, test "Find My Pass", and ensure no secret keys are exposed in GitHub.',
      },
    ],
  },
  {
    id: 'barbershop',
    title: 'Barbershop & Salon Booking Queue',
    algeriaBrandName: 'Coiffeur Pro DZ',
    shortTagline:
      'Choose haircut/beard services in DZD, pick your barber & time slot, and skip the waiting room.',
    category: 'Grooming & Booking',
    repoSlug: 'coiffeur-pro-dz',
    iconKey: 'scissors',
    accentBg: 'bg-stone-100',
    accentBorder: 'border-stone-500/50',
    accentText: 'text-stone-800',
    buildTime: '~2 min',
    paletteSummary: 'Warm Stone (#F5F5F4), Ink Black (#18181B), Brass Gold (#B45309), Emerald (#15803D)',
    userFeatures: [
      'Service cards with icons & DZD prices (Coupe, Barbe, Pack Complet)',
      'Barber selector + available today/tomorrow time slots',
      'Quick booking form (Name & 05/06/07 phone) + instant Ticket #',
      'Live "Now Serving" status banner & ticket lookup',
    ],
    adminFeatures: [
      'Live barber queue (Waiting → In Chair → Done)',
      'Toggle barbers/services & update prices in DA',
      'Today clients served & daily revenue in DA',
    ],
    tables: ['salon_services', 'bookings'],
    frontendPrompt: `Build a fast, clean, single-folder Barbershop Booking & Queue web app for Algeria called "Coiffeur Pro DZ" (Batna, Algeria).

STRICT RULES (FAST & SIMPLE — ZERO AI SLOP):
- Use ONLY 3 clean files: index.html, styles.css, and app.js (plus optional config.js). NO React, NO npm, NO build tools.
- NO photos or external images — use crisp Lucide icons via CDN (<script src="https://unpkg.com/lucide@latest"></script>) or clean inline SVGs only.
- Anti-AI-slop visual craft: Sharp minimalist studio aesthetic — Warm Alabaster (#F5F5F4), Ink Black (#18181B), Warm Brass accent (#B45309), Fresh Emerald status (#15803D). Google Fonts: "Syne" or "Plus Jakarta Sans" (headings) + "Inter" (body) + "JetBrains Mono" (prices & ticket #). Crisp borders, generous breathing room, ZERO purple gradients.

ALGERIA LOCALIZATION:
- Realistic Algerian barbershop prices in DA: Coupe Simple (400 DA · 20m), Barbe & Contours (300 DA · 15m), Pack Coupe + Barbe (600 DA · 35m), Soin Visage Express (800 DA · 30m).
- Barber names realistic for Algeria (e.g., Amine, Youssef, Bilal).
- 10-digit Algerian mobile validation (05/06/07).

CORE FEATURES TO BUILD NOW:
1. Header with scissors icon mark, "Open · 09:00–21:00" live pill, and "Admin" link (href="./admin.html").
2. Service picker cards (icon, duration, price in DA) + Barber pills + Time-slot selector.
3. Quick 2-field client form (First Name + Phone) → instant numbered Queue Ticket (e.g. "BARB-104") with ticket lookup.

SUPABASE-READY ARCHITECTURE:
- Keep ALL data logic in one async \`dataService\` object in app.js (\`getServices\`, \`getTakenSlots\`, \`createBooking\`, \`findBooking\`) backed by localStorage now, with a top \`// SUPABASE_CONFIG\` block ready for Supabase in Step 3.`,
    backendAdminPrompt: `You are connected to my Supabase project via Supabase MCP. Let's upgrade "Coiffeur Pro DZ" with a real PostgreSQL backend and Barber Admin Dashboard!

STEP 1 — CREATE POSTGRESQL TABLES VIA SUPABASE MCP:
1. \`salon_services\`: id (uuid PK default gen_random_uuid()), name (text not null), price_dzd (integer not null), duration_minutes (integer not null), icon_name (text default 'scissors'), is_active (boolean default true), created_at (timestamptz default now()).
2. \`bookings\`: id (uuid PK default gen_random_uuid()), ticket_code (text unique not null), customer_name (text not null), customer_phone (text not null), barber_name (text not null), service_name (text not null), total_dzd (integer not null), booking_date (date not null), time_slot (text not null), status (text not null default 'waiting' check (status in ('waiting','in_chair','done','cancelled'))), created_at (timestamptz default now()).
- Seed the 4 Algerian services (400 DA, 300 DA, 600 DA, 800 DA).

STEP 2 — ROW LEVEL SECURITY (RLS):
- Enable RLS on both tables. Allow \`SELECT\` on \`salon_services\` \`TO anon, authenticated\`; allow \`INSERT, UPDATE, DELETE\` \`TO authenticated\`.
- On \`bookings\`: allow \`INSERT, SELECT\` \`TO anon, authenticated\`; allow \`UPDATE, DELETE\` \`TO authenticated\`. Never use \`auth.role()\` and never expose service_role in browser files.

STEP 3 — WIRE FRONTEND + BUILD \`admin.html\`:
- Fetch Project URL & Publishable/Anon Key via MCP into \`config.js\`, connect \`dataService\` in \`app.js\` using \`@supabase/supabase-js\` v2 CDN.
- Build \`admin.html\` protected by **Supabase Auth (Email + Password)** showing daily KPIs (Clients Today, Waiting, In Chair, Revenue in DA), barber filter, 1-click \`Waiting → In Chair → Done\` buttons, and service price manager.
- Run \`get_advisors\` via MCP to verify clean security.`,
    testChecklist: [
      {
        id: 'live-ui',
        title: 'Open your live Netlify URL & verify services load',
        detail: 'Check that all services display crisp icons and DA pricing from Supabase.',
      },
      {
        id: 'book-chair',
        title: 'Book an appointment with a barber',
        detail: 'Select Pack Coupe + Barbe, pick a barber and time slot, submit with a 07xx phone, and copy your BARB-xxx ticket.',
      },
      {
        id: 'verify-db',
        title: 'Confirm booking in Supabase Table Editor',
        detail: 'Open public.bookings in Supabase and verify the row persisted permanently.',
      },
      {
        id: 'slot-lock',
        title: 'Refresh & verify taken slot updates',
        detail: 'Reload the page and confirm the selected barber + time slot is now marked taken.',
      },
      {
        id: 'admin-chair',
        title: 'Log into /admin.html & move client "In Chair" → "Done"',
        detail: 'Sign in with your Supabase admin account and verify daily revenue in DA updates.',
      },
      {
        id: 'security-check',
        title: 'Mobile & security sanity check',
        detail: 'Open on mobile and confirm zero service_role keys exist anywhere in your GitHub files.',
      },
    ],
  },
  {
    id: 'medical-clinic',
    title: 'Doctor Clinic Appointment Desk',
    algeriaBrandName: 'Cabinet Santé DZ',
    shortTagline:
      'Simple medical consultation booking by morning/afternoon session with patient ticket & queue number.',
    category: 'Healthcare & Clinic',
    repoSlug: 'cabinet-sante-dz',
    iconKey: 'stethoscope',
    accentBg: 'bg-teal-50',
    accentBorder: 'border-teal-600/50',
    accentText: 'text-teal-900',
    buildTime: '~2 min',
    paletteSummary: 'Clean Clinical White (#FFFFFF), Soft Mint (#F0FDFA), Deep Teal (#0F766E), Slate (#0F172A)',
    userFeatures: [
      'Consultation types in DA (Générale, Suivi, Certificat Médical, Pédiatrie)',
      'Morning (08:30–12:00) & Afternoon (13:30–17:00) slot picker',
      'Patient intake form (Name, Age, 05/06/07 phone, Wilaya, Visit Note)',
      'Instant Appointment Slip with queue code & status lookup',
    ],
    adminFeatures: [
      'Secretary / Doctor live schedule (Scheduled → Checked-In → Completed)',
      'Search patient by phone or slip code & filter by date',
      'Daily patient count & consultation fee summary (DA)',
    ],
    tables: ['consultation_types', 'clinic_appointments'],
    frontendPrompt: `Build a calm, ultra-clean, single-folder Medical Clinic Appointment web app for Algeria called "Cabinet Santé DZ" (Batna, Algeria).

STRICT RULES (FAST & SIMPLE — ZERO AI SLOP):
- Use ONLY 3 clean files: index.html, styles.css, and app.js (plus optional config.js). NO React, NO npm, NO build tools.
- NO photos or external images — use crisp Lucide icons via CDN (<script src="https://unpkg.com/lucide@latest"></script>) or clean inline SVGs only.
- Anti-AI-slop visual craft: Calm Swiss-clinical healthcare aesthetic — Crisp White cards, Soft Mint surface (#F0FDFA), Deep Slate text (#0F172A), Trustworthy Medical Teal (#0F766E). Google Fonts: "Plus Jakarta Sans" + "Inter" + "JetBrains Mono". High readability, clean 1.5px borders, ZERO purple gradients, ZERO cluttered banners.

ALGERIA LOCALIZATION:
- Realistic Algerian private clinic fees in DA: Consultation Générale (1,500 DA), Suivi / Contrôle (1,000 DA), Pédiatrie (2,000 DA), Certificat Médical (800 DA).
- Morning (Matin: 08:30–12:00) & Afternoon (Après-midi: 13:30–17:00) slots + Algerian 05/06/07 phone validation + Wilaya selector.

CORE FEATURES TO BUILD NOW:
1. Clean clinic header with stethoscope icon, "Dr. Mansouri · Batna" location badge, and "Reception Admin" link (href="./admin.html").
2. Select Consultation Type card → Pick Date & Morning/Afternoon time slot → Patient Info form (Full Name, Age, Phone, Optional short note).
3. Instant printable-style Appointment Slip with Reference Code (e.g. "RDV-512") + "Check My RDV" lookup box.

SUPABASE-READY ARCHITECTURE:
- Keep all data reads/writes inside an async \`dataService\` object in app.js (\`getConsultations\`, \`getBookedSlots\`, \`createAppointment\`, \`lookupRdv\`) using localStorage now, with a \`// SUPABASE_CONFIG\` block ready for Step 3.`,
    backendAdminPrompt: `You are connected to my Supabase project via Supabase MCP. Let's connect "Cabinet Santé DZ" to Supabase PostgreSQL and build the Reception Admin Dashboard!

STEP 1 — CREATE POSTGRESQL TABLES VIA SUPABASE MCP:
1. \`consultation_types\`: id (uuid PK default gen_random_uuid()), name (text not null), fee_dzd (integer not null), duration_minutes (integer default 20), icon_name (text default 'stethoscope'), is_active (boolean default true), created_at (timestamptz default now()).
2. \`clinic_appointments\`: id (uuid PK default gen_random_uuid()), rdv_code (text unique not null), patient_name (text not null), patient_age (integer), patient_phone (text not null), wilaya (text default '05 - Batna'), consultation_name (text not null), fee_dzd (integer not null), appointment_date (date not null), time_slot (text not null), note (text), status (text not null default 'scheduled' check (status in ('scheduled','checked_in','completed','cancelled'))), created_at (timestamptz default now()).
- Seed the 4 Algerian consultation types (1500 DA, 1000 DA, 2000 DA, 800 DA).

STEP 2 — ROW LEVEL SECURITY (RLS):
- Enable RLS on both tables. Allow \`SELECT\` on \`consultation_types\` \`TO anon, authenticated\`; allow \`INSERT, UPDATE, DELETE\` \`TO authenticated\`.
- On \`clinic_appointments\`: allow \`INSERT, SELECT\` \`TO anon, authenticated\`; allow \`UPDATE, DELETE\` \`TO authenticated\`. Never use \`auth.role()\` and never expose service_role in frontend files.

STEP 3 — WIRE FRONTEND + BUILD \`admin.html\`:
- Fetch Project URL & Publishable/Anon Key via MCP into \`config.js\` and wire \`dataService\` in \`app.js\` using \`@supabase/supabase-js\` v2 CDN.
- Build \`admin.html\` gated behind **Supabase Auth (Email + Password)** with daily KPIs (Patients Today, Checked-In, Completed, Fees in DA), date selector, search by phone/RDV code, and 1-click \`Scheduled → Checked-In → Completed\` status actions.
- Run \`get_advisors\` via MCP to verify zero critical security issues.`,
    testChecklist: [
      {
        id: 'live-ui',
        title: 'Open your live Netlify URL on desktop & mobile',
        detail: 'Verify consultation types load cleanly from Supabase with DA fees and crisp medical icons.',
      },
      {
        id: 'book-rdv',
        title: 'Book a patient RDV slot',
        detail: 'Pick Consultation Générale + a morning slot, submit a test booking, and copy your RDV-xxx code.',
      },
      {
        id: 'verify-db',
        title: 'Check the appointment in Supabase Table Editor',
        detail: 'Confirm the patient row saved cleanly inside public.clinic_appointments.',
      },
      {
        id: 'refresh-check',
        title: 'Refresh & verify slot availability + RDV lookup',
        detail: 'Reload the page, verify the booked time slot is disabled, and look up your RDV-xxx slip.',
      },
      {
        id: 'admin-desk',
        title: 'Log into /admin.html & check in the patient',
        detail: 'Sign in with your Supabase Auth account and transition the status to "Checked-In" then "Completed".',
      },
      {
        id: 'security-check',
        title: 'Quick security check',
        detail: 'Confirm RLS is enabled on both tables and no service_role secret key exists in frontend code.',
      },
    ],
  },
  {
    id: 'study-desk',
    title: 'Campus Study Room & Desk Booking',
    algeriaBrandName: 'Campus Desk Hub',
    shortTagline:
      'Reserve quiet library desks or group study rooms by time block with live spot availability.',
    category: 'Student Productivity',
    repoSlug: 'campus-desk-hub-dz',
    iconKey: 'book',
    accentBg: 'bg-indigo-50',
    accentBorder: 'border-indigo-500/50',
    accentText: 'text-indigo-900',
    buildTime: '~2 min',
    paletteSummary: 'Warm Paper (#FAFAF9), Deep Navy (#1E1B4B), Academic Cobalt (#2563EB), Mint (#10B981)',
    userFeatures: [
      'Visual icon grid of Quiet Desks & Group Rooms with Live Free/Occupied pills',
      'Time block picker (08:30–10:30, 10:30–12:30, 13:30–15:30, 15:30–17:30)',
      'Student reservation form (Name, Student ID, Department, Phone)',
      'Instant Reservation Pass + Cancel/Lookup by code',
    ],
    adminFeatures: [
      'Live desk occupancy board & 1-click Check-In / Release Spot',
      'Put desks/rooms in Maintenance mode or add new spaces',
      'Daily active reservations & peak-hour stats',
    ],
    tables: ['study_spaces', 'desk_reservations'],
    frontendPrompt: `Build a fast, clean, single-folder Campus Study Room & Desk Booking web app for Algerian university students called "Campus Desk Hub" (Univ. Batna 2 Library).

STRICT RULES (FAST & SIMPLE — ZERO AI SLOP):
- Use ONLY 3 clean files: index.html, styles.css, and app.js (plus optional config.js). NO React, NO npm, NO build tools.
- NO photos or external images — use crisp Lucide icons via CDN (<script src="https://unpkg.com/lucide@latest"></script>) or clean inline SVGs only.
- Anti-AI-slop visual craft: Clean modern campus productivity UI — Warm Off-White (#FAFAF9), Deep Navy ink (#1E1B4B), Cobalt Blue action (#2563EB), Emerald Free badge (#10B981), Amber Busy badge (#D97706). Google Fonts: "Space Grotesk" + "Inter" + "JetBrains Mono". Sharp borders, scannable space grid, ZERO purple neon gradients.

ALGERIA CAMPUS CONTEXT:
- Departments dropdown: Computer Science (Informatique), Mathematics, Electronics, Medicine, Architecture, Languages.
- Free university service ("Free with Student Card · Univ. Batna 2") + 10-digit Algerian phone (05/06/07).

CORE FEATURES TO BUILD NOW:
1. Header with book/desk icon logo, "Library Open · 08:30–17:30" badge, and "Library Admin" link (href="./admin.html").
2. Date & Time Block selector at the top (08:30–10:30, 10:30–12:30, 13:30–15:30, 15:30–17:30) that updates the live Space Grid (6 spaces: 4 Quiet Desks + 2 Group Rooms with seat count & power-outlet icons).
3. Click any Available space → quick reservation form (Student Name, Matricule / Student ID, Department, Phone) → instant Reservation Code (e.g. "DESK-219") + Lookup bar.

SUPABASE-READY ARCHITECTURE:
- Keep ALL data logic in one async \`dataService\` object in app.js (\`getSpaces\`, \`getReservationsForSlot\`, \`createReservation\`, \`findReservation\`) backed by localStorage now, with a top \`// SUPABASE_CONFIG\` block ready for Supabase in Step 3.`,
    backendAdminPrompt: `You are connected to my Supabase project via Supabase MCP. Let's power "Campus Desk Hub" with Supabase PostgreSQL and a Library Admin Dashboard!

STEP 1 — CREATE POSTGRESQL TABLES VIA SUPABASE MCP:
1. \`study_spaces\`: id (uuid PK default gen_random_uuid()), code (text unique not null), name (text not null), space_type (text not null check (space_type in ('quiet_desk','group_room'))), capacity (integer not null default 1), has_power (boolean default true), is_available (boolean default true), created_at (timestamptz default now()).
2. \`desk_reservations\`: id (uuid PK default gen_random_uuid()), reservation_code (text unique not null), space_id (uuid references study_spaces(id)), space_name (text not null), student_name (text not null), student_matricule (text not null), department (text not null), phone (text not null), booking_date (date not null), time_block (text not null), status (text not null default 'reserved' check (status in ('reserved','checked_in','released','cancelled'))), created_at (timestamptz default now()).
- Seed 6 spaces (Quiet Desk A1–A4 capacity 1, Group Room B1 capacity 6, Group Room B2 capacity 4).

STEP 2 — ROW LEVEL SECURITY (RLS):
- Enable RLS on both tables. Allow \`SELECT\` on \`study_spaces\` \`TO anon, authenticated\`; allow \`INSERT, UPDATE, DELETE\` \`TO authenticated\`.
- On \`desk_reservations\`: allow \`INSERT, SELECT\` \`TO anon, authenticated\`; allow \`UPDATE, DELETE\` \`TO authenticated\`. Use \`TO anon\` / \`TO authenticated\` (never deprecated \`auth.role()\`) and never expose service_role in frontend files.

STEP 3 — WIRE FRONTEND + BUILD \`admin.html\`:
- Fetch Project URL & Publishable/Anon Key via MCP into \`config.js\`, wire \`dataService\` in \`app.js\` using \`@supabase/supabase-js\` v2 CDN so occupied spaces disable live across all students.
- Build \`admin.html\` protected by **Supabase Auth (Email + Password)** with live KPIs (Active Bookings, Checked-In Students, Available Spaces), reservation table with 1-click \`Check-In / Release Spot\`, and Space Maintenance toggle.
- Run \`get_advisors\` via MCP to verify clean security.`,
    testChecklist: [
      {
        id: 'live-ui',
        title: 'Open your live Netlify URL & verify spaces load',
        detail: 'Check that all 6 desks/rooms load from Supabase with crisp icons and live availability pills.',
      },
      {
        id: 'reserve-desk',
        title: 'Reserve a Quiet Desk or Group Room',
        detail: 'Select a time block, pick an available desk, fill your matricule & department, and copy your DESK-xxx code.',
      },
      {
        id: 'verify-db',
        title: 'Check the reservation in Supabase Table Editor',
        detail: 'Verify the new booking row exists inside public.desk_reservations.',
      },
      {
        id: 'occupied-live',
        title: 'Refresh & verify the space is now marked Occupied',
        detail: 'Reload the page on the same time block — confirm that desk cannot be double-booked.',
      },
      {
        id: 'admin-release',
        title: 'Log into /admin.html & Check-In / Release Spot',
        detail: 'Sign in with your Supabase admin account, test Check-In, and toggle one desk into Maintenance mode.',
      },
      {
        id: 'security-check',
        title: 'Confirm mobile responsiveness & security',
        detail: 'Open the live link on your phone and ensure no secret keys appear in your public GitHub repository.',
      },
    ],
  },
];

export const DEBUG_HELPER_PROMPT = `Something is not working on my live app. Please inspect the browser error or behavior below, check my Supabase tables & RLS policies via Supabase MCP, fix the root cause cleanly without breaking my UI, and explain in 2 simple lines what caused it:

[PASTE THE ERROR OR WHAT HAPPENED HERE]`;
