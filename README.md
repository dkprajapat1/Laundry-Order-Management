# Laundry Order Management System (Admin Panel)

A simple admin-based system to manage laundry orders, track their status, and view basic business insights.

---

## Objective

This project was built as part of an assignment to create a lightweight system for a laundry shop to:

* Create orders
* Track order status
* Calculate billing
* View dashboard data

The assignment emphasizes effective use of AI tools along with problem-solving and execution.

---

## Tech Stack

* Frontend: Next.js (App Router)
* Backend: Node.js + Express
* Database: MongoDB

---

## Features Implemented

### Order Management

* Create new orders with:

  * Customer name
  * Phone
  * Garment type
  * Quantity
  * Price
* Total amount is calculated automatically on the backend

---

### Order Status Tracking

Each order follows a simple status flow:

* RECEIVED → PROCESSING → READY → DELIVERED

Status can be updated manually from the admin panel.

---

### View Orders

* View all orders in a list
* Display customer name, total amount, and status

---

### Dashboard

* Total number of orders
* Total revenue

---

## Setup Instructions

### Backend

```bash
cd backend
npm install
npm start
```

Runs on: [http://localhost:5000](http://localhost:5000)

---

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on: [http://localhost:3000](http://localhost:3000)

---

## AI Usage Report

### Tools Used

* ChatGPT
* Antigravity

---

### How I Used AI

I started by planning the architecture and overall flow of the project on my own. After that, I used AI tools to accelerate development and generate initial code.

* Used ChatGPT for understanding API structure and project flow
* Used Antigravity to generate a base project structure
* Used AI for faster scaffolding and iteration

---

### Problems Faced

* The initial AI-generated project was overly complex for the assignment
* Frontend and backend were not properly connected (fetch errors)
* Antigravity initially generated an outdated template

---

### Improvements Made (My Contribution)

* Simplified the entire project structure to match the assignment requirements
* Removed unnecessary abstractions like extra controllers and folders
* Manually fixed frontend-backend integration issues
* Cleaned API calls and ensured correct data flow
* Verified all APIs using Postman
* Refactored code to make it more readable and maintainable

---

## Tradeoffs

* Prioritized simplicity over advanced architecture
* Skipped authentication to keep the project focused and lightweight
* UI is minimal to focus on functionality

---

## Conclusion

This project demonstrates my ability to:

* Use AI tools effectively in development
* Identify and fix issues in generated code
* Simplify complex implementations
* Build a working system under time constraints

Overall, the focus was on delivering a clean, functional solution while making smart use of AI tools.
