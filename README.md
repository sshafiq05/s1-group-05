# s1-group-05 · Section 1 · Group 05

CampusEats for IIUM: one app, every member's shop.

## Live

Pending Firebase Hosting deployment.

## Members

| Matric          | Role       | Shop        | Feature                      | Branch                | Folder           |
| --------------- | ---------- | ----------- | ---------------------------- | --------------------- | ---------------- |
| 2410465         | Setup Lead | Kafe Shafiq | Daily Special with Countdown | feature-daily-special | src/components   |
| MEMBER_2_MATRIC | Member     | TBD         | TBD                          | feature-TBD           | src/features/TBD |
| MEMBER_3_MATRIC | Member     | TBD         | TBD                          | feature-TBD           | src/features/TBD |
| MEMBER_4_MATRIC | Member     | TBD         | TBD                          | feature-TBD           | src/features/TBD |
| MEMBER_5_MATRIC | Member     | TBD         | TBD                          | feature-TBD           | src/features/TBD |

## Features

| Feature                      | Problem it solves (who it helps)                                        | Screen / route        | Firestore data                    | Offline strategy              |
| ---------------------------- | ----------------------------------------------------------------------- | --------------------- | --------------------------------- | ----------------------------- |
| Daily Special with Countdown | Helps students discover highlighted food items and limited-time offers. | Homepage `/`          | Not implemented yet               | Not implemented yet           |
| User Authentication          | Allows students to register and securely access their accounts.         | `/login`, `/register` | Firebase Authentication           | Not implemented yet           |
| Vendor Listing               | Helps students discover available campus food vendors.                  | Homepage `/`          | Static JSON (`/api/vendors.json`) | Static JSON available locally |
| Menu Browsing                | Allows students to explore food items, prices and availability.         | `/vendor/:id`         | Static JSON (`/api/vendors.json`) | Static JSON available locally |
| Shopping Cart                | Allows students to select and manage food items before checkout.        | `/cart`               | Browser-side state                | Not implemented yet           |
| My Orders                    | Allows students to view their placed orders and pickup details.         | `/orders`             | Browser-side state                | Not implemented yet           |

## Run it

1. `git clone https://github.com/sshafiq05/s1-group-05.git`
2. `cd s1-group-05`
3. `npm install`
4. Create `.env.local` with `VITE_FIREBASE_*` keys (shared privately, never on GitHub).
5. `npm run dev`

## Test accounts

| Role    | Email |
| ------- | ----- |
| Admin   | TBD   |
| Vendor  | TBD   |
| Student | TBD   |

Passwords will be shared privately.

## Tech

React + Vite · React Router · Context API · Firebase Authentication · Firebase Hosting (pending) · PWA (planned)

## Releases

- v1.0 (13 Dec): Every shop + every feature (screen, data, rule).
- v1.1 (27 Dec): Installable PWA + every feature works offline.

## AI use

See AI_USAGE.md. Each member logs their own entries under their matric number.
