# InventoryMS — Inventory Management System

A production-ready full-stack web application built with **React.js**, **Spring Boot**, and **MySQL**.

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│  Presentation Layer  │  React 18 + React Router + Axios     │
├─────────────────────────────────────────────────────────────┤
│  Application Layer   │  Spring Boot 3.2 + Spring Security   │
│                      │  JWT Auth + JPA + Layered Services   │
├─────────────────────────────────────────────────────────────┤
│  Data Layer          │  MySQL 8 + Spring Data JPA           │
└─────────────────────────────────────────────────────────────┘
```

---

## Prerequisites

| Tool         | Version   |
|--------------|-----------|
| Node.js      | 18+       |
| Java         | 17+       |
| Maven        | 3.8+      |
| MySQL        | 8.0+      |

---

## Quick Start

### 1 — Database Setup

```bash
mysql -u root -p
```
```sql
source database/schema.sql
```

### 2 — Backend

```bash
cd backend

# Edit DB credentials in:
# src/main/resources/application.properties
# Change: spring.datasource.password=YOUR_MYSQL_PASSWORD

mvn clean install
mvn spring-boot:run
# Starts on http://localhost:8080
```

### 3 — Frontend

```bash
cd frontend
npm install
npm start
# Opens at http://localhost:3000
```

---

## Default Login

| Email                    | Password   | Role  |
|--------------------------|------------|-------|
| admin@inventory.com      | Admin@123  | ADMIN |
| manager@inventory.com    | Admin@123  | MANAGER |

---

## REST API Reference

### Authentication
| Method | Endpoint            | Description       |
|--------|---------------------|-------------------|
| POST   | /api/auth/register  | Register new user |
| POST   | /api/auth/login     | Login → JWT token |

### Products
| Method | Endpoint                        | Role           |
|--------|---------------------------------|----------------|
| GET    | /api/products                   | All roles      |
| GET    | /api/products/{id}              | All roles      |
| POST   | /api/products                   | ADMIN, MANAGER |
| PUT    | /api/products/{id}              | ADMIN, MANAGER |
| DELETE | /api/products/{id}              | ADMIN only     |
| GET    | /api/products/low-stock         | All roles      |
| GET    | /api/products/categories        | All roles      |
| GET    | /api/products/dashboard/stats   | All roles      |

#### Query Parameters (GET /api/products)
- `page`     — page number (default 0)
- `size`     — page size (default 10)
- `sort`     — field name (default createdDate)
- `search`   — search term (name / category / supplier)
- `category` — filter by category

### Transactions
| Method | Endpoint                          | Description           |
|--------|-----------------------------------|-----------------------|
| GET    | /api/transactions                 | All transactions      |
| GET    | /api/transactions/recent          | Recent (limit param)  |
| GET    | /api/transactions/product/{id}    | By product            |

---

## Frontend Pages

| Route                   | Page             | Auth |
|-------------------------|------------------|------|
| /login                  | Login            | No   |
| /dashboard              | Dashboard        | Yes  |
| /products               | Product List     | Yes  |
| /products/add           | Add Product      | ADMIN/MANAGER |
| /products/:id/edit      | Edit Product     | ADMIN/MANAGER |
| /reports                | Transaction Log  | Yes  |

---

## Key Features

- **JWT Authentication** — stateless token-based auth with role-based access
- **Inventory Management** — full CRUD with soft delete
- **Auto Transaction Logging** — every stock change creates an audit record
- **Low Stock Alerts** — automatic detection when qty ≤ threshold
- **Search & Filter** — live search across name, category, supplier
- **Pagination & Sorting** — server-side for all lists
- **Responsive Design** — works on desktop, tablet, mobile
- **Role-based UI** — ADMIN/MANAGER see edit controls, VIEWER sees read-only

---

## Project Structure

```
inventory-system/
├── database/
│   └── schema.sql               # MySQL DDL + seed data
│
├── backend/
│   ├── pom.xml
│   └── src/main/java/com/inventory/
│       ├── InventoryApplication.java
│       ├── model/               # JPA entities
│       ├── repository/          # Spring Data repos
│       ├── service/             # Business logic
│       ├── controller/          # REST controllers
│       ├── dto/                 # Request/response DTOs
│       ├── security/            # JWT + UserDetails
│       └── config/              # Security + CORS config
│
└── frontend/
    ├── package.json
    └── src/
        ├── App.jsx              # Routes
        ├── context/             # Auth context
        ├── services/            # Axios + API helpers
        ├── hooks/               # Custom React hooks
        ├── components/          # Reusable UI components
        ├── pages/               # Full page components
        └── styles/              # Global CSS
```

---

## Deployment

### Backend — Render / Railway
```bash
mvn clean package -DskipTests
# Deploy target/inventory-backend-1.0.0.jar
# Set env vars: SPRING_DATASOURCE_URL, SPRING_DATASOURCE_PASSWORD, APP_JWT_SECRET
```

### Frontend — Vercel / Netlify
```bash
npm run build
# Deploy build/ folder
# Set env: REACT_APP_API_URL=https://your-backend.render.com
```

---

## API Testing with Postman

Import the following base URL: `http://localhost:8080`

1. POST `/api/auth/login` → copy `token` from response
2. Add header `Authorization: Bearer <token>` to subsequent requests
3. Test all CRUD endpoints

---

## License
MIT — free for personal and commercial use.
