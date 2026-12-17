# s1-group-05 · Section 1 · Group 05

CampusEats for IIUM: one app, every member's shop.

## Live

Pending Firebase Hosting deployment.

## Members

| Matric  | Role       | Shop                 | Feature                      | Branch       | Folder                        |
| ------- | ---------- | -------------------- | ---------------------------- | ------------ | ----------------------------- |
| 2410465 | Setup Lead | Kafe Shafiq          | Daily Special with Countdown | shop-2410465 | src/components                |
| 2411337 | Member     | Haziq Sedap          | Order notes per item         | shop-2411337 | src/features/order-notes      |
| 2418793 | Member     | ZUL.CO Signature     | To be decided                | shop-2418793 | To be decided                 |
| 2411391 | Member     | Kafe Mahallah Uthman | Firestore category filtering | shop-2411391 | src/features/category-filter/ |
| 2416723 | Member     | Fateh Cafe           | Ratings and Reviews          | shop-2416723 | src/features/ratings          |

## Features

| Feature                      | Problem it solves (who it helps)                                                            | Screen / route        | Firestore data                    | Offline strategy              |
| ---------------------------- | ------------------------------------------------------------------------------------------- | --------------------- | --------------------------------- | ----------------------------- |
| Daily Special with Countdown | Helps students discover highlighted food items and limited-time offers.                     | Homepage `/`          | Not implemented yet               | Not implemented yet           |
| Order notes per item         | Allows customers to add special instructions to individual food items.                      | To be confirmed       | To be confirmed                   | To be confirmed               |
| Firestore category filtering | Helps students filter food items by category using Firestore data.                          | To be confirmed       | Firestore                         | To be confirmed               |
| User Authentication          | Allows students to register and securely access their accounts.                             | `/login`, `/register` | Firebase Authentication           | Not implemented yet           |
| Vendor Listing               | Helps students discover available campus food vendors.                                      | Homepage `/`          | Static JSON (`/api/vendors.json`) | Static JSON available locally |
| Menu Browsing                | Allows students to explore food items, prices and availability.                             | `/vendor/:id`         | Static JSON (`/api/vendors.json`) | Static JSON available locally |
| Shopping Cart                | Allows students to select and manage food items before checkout.                            | `/cart`               | Browser-side state                | Not implemented yet           |
| My Orders                    | Allows students to view their placed orders and pickup details.                             | `/orders`             | Browser-side state                | Not implemented yet           |
| Ratings and Reviews          | Allows students to give star ratings and write short reviews after collecting their orders. | /vendor/:id           | Firestore (`reviews` collection)  | Reviews stored in Firestore   |

## Run it

1. `git clone https://github.com/sshafiq05/s1-group-05.git`
2. `cd s1-group-05`
3. `npm install`
4. Create `.env.local` with `VITE_FIREBASE_*` keys (shared privately, never on GitHub).
5. `npm run dev`

## Test accounts

| Role      | Email                    |
| --------- | ------------------------ |
| Admin     | shafiqwan0493@gmail.com  |
| Vendor 1  | waizw4jdi@gmail.com      |
| Vendor 2  | faizulisyraf05@gmail.com |
| Student 1 | fatehjazlan89@gmail.com  |
| Student 2 | wan255353@gmail.com      |

Passwords will be shared privately.

## Tech

React + Vite · React Router · Context API · Firebase Authentication · Firebase Hosting (pending) · PWA (planned)

## Releases

- v1.0 (13 Dec): Every shop + every feature (screen, data, rule).
- v1.1 (27 Dec): Installable PWA + every feature works offline.

## AI use

See AI_USAGE.md. Each member logs their own entries under their matric number.
