# 🛒 Online Shopping System — Full Stack Project

**Tech Stack:** React.js · Spring Boot · SQL Server · JWT · Bootstrap · Spring Security

---

## 📁 Project Structure

```
shopping-project/
├── database/
│   └── schema.sql              ← Run this first in SQL Server
├── backend/                    ← Spring Boot (Port 8080)
│   ├── pom.xml
│   └── src/main/java/com/shopping/
│       ├── entity/             ← JPA Entities
│       ├── repository/         ← Spring Data JPA Repos
│       ├── controller/         ← REST API Controllers
│       ├── security/           ← JWT + Spring Security
│       └── dto/                ← Request/Response DTOs
└── frontend/                   ← React.js (Port 3000)
    └── src/
        ├── context/            ← AuthContext, CartContext
        ├── services/api.js     ← Axios + JWT interceptor
        ├── components/         ← Navbar, ProductCard, Footer
        └── pages/              ← All page components
```

---

## ✅ Features

| Feature              | Customer | Admin |
|----------------------|----------|-------|
| Register / Login     | ✅       | ✅    |
| Browse Products      | ✅       | ✅    |
| Search & Filter      | ✅       | ✅    |
| Add to Cart          | ✅       | —     |
| Checkout & Orders    | ✅       | —     |
| Write Reviews        | ✅       | —     |
| Manage Products      | —        | ✅    |
| Update Order Status  | —        | ✅    |
| View All Orders      | —        | ✅    |

---

## 🚀 Setup & Run Guide

### Step 1 — Database (SQL Server)

1. Open **SQL Server Management Studio (SSMS)**
2. Run `database/schema.sql`
3. This creates:
   - Database: `OnlineShoppingDB`
   - All 9 tables with indexes
   - Seed data (4 categories, 4 products, admin user)

**Admin login credentials (pre-seeded):**
- Email: `admin@shop.com`
- Password: `admin123`

---

### Step 2 — Backend (Spring Boot)

1. Open `backend/` folder in **IntelliJ IDEA** or **Eclipse**

2. Update `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=OnlineShoppingDB;encrypt=true;trustServerCertificate=true
spring.datasource.username=sa
spring.datasource.password=YOUR_SQL_SERVER_PASSWORD
```

3. Run the application:
```bash
cd backend
mvn spring-boot:run
```

4. Backend starts at: **http://localhost:8080**

---

### Step 3 — Frontend (React.js)

```bash
cd frontend
npm install
npm start
```

Frontend starts at: **http://localhost:3000**

---

## 🔗 API Endpoints Reference

### Auth
| Method | Endpoint              | Access  | Description     |
|--------|-----------------------|---------|-----------------|
| POST   | /api/auth/register    | Public  | Register user   |
| POST   | /api/auth/login       | Public  | Login → JWT     |

### Products
| Method | Endpoint                     | Access  | Description           |
|--------|------------------------------|---------|-----------------------|
| GET    | /api/products                | Public  | List all (paginated)  |
| GET    | /api/products/{id}           | Public  | Single product        |
| GET    | /api/products/search?q=...   | Public  | Search products       |
| GET    | /api/products/featured       | Public  | Top rated 8           |
| GET    | /api/products/category/{id}  | Public  | Filter by category    |
| POST   | /api/products/admin          | Admin   | Create product        |
| PUT    | /api/products/admin/{id}     | Admin   | Update product        |
| DELETE | /api/products/admin/{id}     | Admin   | Deactivate product    |

### Cart
| Method | Endpoint                          | Access | Description      |
|--------|-----------------------------------|--------|------------------|
| GET    | /api/cart                         | User   | Get user cart    |
| POST   | /api/cart/add?productId=&quantity= | User  | Add item         |
| PUT    | /api/cart/update?productId=&quantity= | User | Update qty    |
| DELETE | /api/cart/remove?productId=       | User   | Remove item      |
| DELETE | /api/cart/clear                   | User   | Clear cart       |

### Orders
| Method | Endpoint                          | Access | Description         |
|--------|-----------------------------------|--------|---------------------|
| POST   | /api/orders/place?addressId=      | User   | Place order         |
| GET    | /api/orders/my                    | User   | My order history    |
| GET    | /api/orders/{id}                  | User   | Order detail        |
| GET    | /api/orders/admin/all             | Admin  | All orders          |
| PUT    | /api/orders/admin/{id}/status     | Admin  | Update status       |

### Reviews
| Method | Endpoint                        | Access | Description     |
|--------|---------------------------------|--------|-----------------|
| GET    | /api/reviews/product/{id}       | Public | Get reviews     |
| POST   | /api/reviews/product/{id}       | User   | Add review      |
| DELETE | /api/reviews/{id}               | User   | Delete review   |

---

## 🔐 Security Flow

```
1. User sends POST /api/auth/login
2. Spring Security authenticates via BCrypt
3. JWT token generated (HS256, 24hr expiry)
4. Frontend stores token in localStorage
5. Axios interceptor adds: Authorization: Bearer <token>
6. JwtAuthFilter validates token on each request
7. @PreAuthorize("hasRole('ADMIN')") protects admin routes
```

---

## 🗃️ Database Tables

```
users ──────┐
roles ──────┤ (many-to-many via user_roles)
            │
categories ─┤
products ───┤
            │
cart ───────┤ (one-to-one with user)
cart_items ─┤
            │
orders ─────┤
order_items ┤
            │
reviews ────┤
addresses ──┘
```

---

## 🧪 Test with Postman

1. Register: `POST http://localhost:8080/api/auth/register`
```json
{
  "name": "Pinku J",
  "email": "pinku@test.com",
  "password": "password123",
  "phone": "9876543210"
}
```

2. Login: `POST http://localhost:8080/api/auth/login`
```json
{ "email": "pinku@test.com", "password": "password123" }
```

3. Copy the `token` from response

4. Add header to all protected requests:
```
Authorization: Bearer eyJhbGciOiJ...
```

---

## 🛠️ Tools Required

| Tool                        | Purpose               |
|-----------------------------|-----------------------|
| Java 17+                    | Backend runtime       |
| Maven 3.8+                  | Build tool            |
| Node.js 18+                 | Frontend runtime      |
| SQL Server 2019+            | Database              |
| IntelliJ IDEA / Eclipse     | Backend IDE           |
| VS Code                     | Frontend IDE          |
| Postman                     | API testing           |
| SSMS                        | DB management         |

---

*Built by Pinku J — Full Stack Developer Project*
