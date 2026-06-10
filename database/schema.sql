-- ============================================
-- ONLINE SHOPPING SYSTEM - SQL SERVER SCHEMA
-- ============================================

CREATE DATABASE OnlineShoppingDB;
GO
USE OnlineShoppingDB;
GO

-- ── ROLES ──────────────────────────────────
CREATE TABLE roles (
    id   INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(50) NOT NULL UNIQUE  -- ROLE_ADMIN, ROLE_USER
);

-- ── USERS ──────────────────────────────────
CREATE TABLE users (
    id         BIGINT IDENTITY(1,1) PRIMARY KEY,
    name       NVARCHAR(100) NOT NULL,
    email      NVARCHAR(150) NOT NULL UNIQUE,
    password   NVARCHAR(255) NOT NULL,
    phone      NVARCHAR(15),
    enabled    BIT DEFAULT 1,
    created_at DATETIME2 DEFAULT GETDATE()
);

-- ── USER ROLES (many-to-many) ───────────────
CREATE TABLE user_roles (
    user_id BIGINT NOT NULL REFERENCES users(id),
    role_id INT    NOT NULL REFERENCES roles(id),
    PRIMARY KEY (user_id, role_id)
);

-- ── CATEGORIES ─────────────────────────────
CREATE TABLE categories (
    id          INT IDENTITY(1,1) PRIMARY KEY,
    name        NVARCHAR(100) NOT NULL UNIQUE,
    description NVARCHAR(255),
    image_url   NVARCHAR(500)
);

-- ── PRODUCTS ───────────────────────────────
CREATE TABLE products (
    id            BIGINT IDENTITY(1,1) PRIMARY KEY,
    name          NVARCHAR(200) NOT NULL,
    description   NVARCHAR(MAX),
    price         DECIMAL(10,2) NOT NULL,
    stock         INT DEFAULT 0,
    image_url     NVARCHAR(500),
    category_id   INT REFERENCES categories(id),
    brand         NVARCHAR(100),
    rating        DECIMAL(3,2) DEFAULT 0.0,
    review_count  INT DEFAULT 0,
    active        BIT DEFAULT 1,
    created_at    DATETIME2 DEFAULT GETDATE()
);
CREATE INDEX IX_products_category ON products(category_id);
CREATE INDEX IX_products_name     ON products(name);

-- ── ADDRESSES ──────────────────────────────
CREATE TABLE addresses (
    id         BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id    BIGINT NOT NULL REFERENCES users(id),
    street     NVARCHAR(255) NOT NULL,
    city       NVARCHAR(100) NOT NULL,
    state      NVARCHAR(100) NOT NULL,
    pincode    NVARCHAR(10)  NOT NULL,
    is_default BIT DEFAULT 0
);

-- ── CART ───────────────────────────────────
CREATE TABLE cart (
    id         BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id    BIGINT NOT NULL UNIQUE REFERENCES users(id),
    created_at DATETIME2 DEFAULT GETDATE()
);

CREATE TABLE cart_items (
    id         BIGINT IDENTITY(1,1) PRIMARY KEY,
    cart_id    BIGINT NOT NULL REFERENCES cart(id) ON DELETE CASCADE,
    product_id BIGINT NOT NULL REFERENCES products(id),
    quantity   INT NOT NULL DEFAULT 1,
    UNIQUE (cart_id, product_id)
);

-- ── ORDERS ─────────────────────────────────
CREATE TABLE orders (
    id              BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id         BIGINT NOT NULL REFERENCES users(id),
    address_id      BIGINT REFERENCES addresses(id),
    status          NVARCHAR(30) DEFAULT 'PENDING',
                    -- PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED
    total_amount    DECIMAL(10,2) NOT NULL,
    payment_method  NVARCHAR(30) DEFAULT 'COD',
    payment_status  NVARCHAR(20) DEFAULT 'PENDING',
    notes           NVARCHAR(500),
    created_at      DATETIME2 DEFAULT GETDATE(),
    updated_at      DATETIME2 DEFAULT GETDATE()
);
CREATE INDEX IX_orders_user   ON orders(user_id);
CREATE INDEX IX_orders_status ON orders(status);

CREATE TABLE order_items (
    id         BIGINT IDENTITY(1,1) PRIMARY KEY,
    order_id   BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id BIGINT NOT NULL REFERENCES products(id),
    quantity   INT NOT NULL,
    price      DECIMAL(10,2) NOT NULL  -- snapshot price at time of order
);

-- ── REVIEWS ────────────────────────────────
CREATE TABLE reviews (
    id         BIGINT IDENTITY(1,1) PRIMARY KEY,
    product_id BIGINT NOT NULL REFERENCES products(id),
    user_id    BIGINT NOT NULL REFERENCES users(id),
    rating     INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment    NVARCHAR(1000),
    created_at DATETIME2 DEFAULT GETDATE(),
    UNIQUE (product_id, user_id)
);

-- ── SEED DATA ──────────────────────────────
INSERT INTO roles (name) VALUES ('ROLE_ADMIN'), ('ROLE_USER');

INSERT INTO categories (name, description) VALUES
    ('Electronics',  'Phones, Laptops, Gadgets'),
    ('Clothing',     'Men and Women Fashion'),
    ('Books',        'All genres'),
    ('Home & Kitchen','Appliances and Decor');

-- Admin user (password = admin123 BCrypt encoded)
INSERT INTO users (name, email, password, phone) VALUES
    ('Admin User', 'admin@shop.com',
     '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh7y',
     '9999999999');

INSERT INTO user_roles VALUES (1, 1);

-- Electronics (5)
INSERT INTO products (name, description, price, stock, image_url, category_id, brand, rating, review_count) VALUES
    ('Samsung Galaxy S23', '6.1-inch display, 50MP camera', 79999.00, 25, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop', 1, 'Samsung', 4.5, 120),
    ('Apple iPhone 15', '6.1-inch, A16 chip, 48MP camera', 99999.00, 15, 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=300&fit=crop', 1, 'Apple', 4.7, 200),
    ('Sony WH-1000XM5', 'Industry-leading noise cancelling headphones', 29990.00, 30, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop', 1, 'Sony', 4.6, 85),
    ('MacBook Air M2', '13.6-inch Liquid Retina, 8GB RAM, 256GB SSD', 114900.00, 12, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop', 1, 'Apple', 4.8, 150),
    ('Samsung 55" Smart TV', '4K UHD, HDR, built-in streaming apps', 54999.00, 10, 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop', 1, 'Samsung', 4.4, 95);

-- Clothing (5)
INSERT INTO products (name, description, price, stock, image_url, category_id, brand, rating, review_count) VALUES
    ('Men Casual Shirt', 'Cotton slim fit casual shirt', 999.00, 50, 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=300&fit=crop', 2, 'Arrow', 4.2, 45),
    ('Women Denim Jacket', 'Stylish blue denim jacket with button closure, chest pockets, and a comfortable relaxed fit. Perfect for casual outings and layering.', 2499.00, 35, 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=300&fit=crop', 2, 'Levis', 4.3, 62),
    ('Running Sneakers', 'Lightweight mesh, cushioned sole', 3999.00, 40, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop', 2, 'Nike', 4.5, 110),
    ('Silk Saree', 'Elegant handwoven pure silk saree with intricate border design. Includes matching blouse piece. Ideal for weddings, festivals, and celebrations.', 5999.00, 20, 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=300&fit=crop', 2, 'FabIndia', 4.6, 38),
    ('Winter Hoodie', 'Fleece-lined pullover hoodie', 1899.00, 45, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=300&fit=crop', 2, 'H&M', 4.1, 72);

-- Books (5)
INSERT INTO products (name, description, price, stock, image_url, category_id, brand, rating, review_count) VALUES
    ('Clean Code', 'By Robert C. Martin (Uncle Bob). A handbook of agile software craftsmanship covering clean functions, meaningful names, classes, and professional coding practices. Published by Prentice Hall.', 499.00, 30, 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=300&fit=crop', 3, 'Prentice Hall', 4.8, 300),
    ('Atomic Habits', 'By James Clear — build good habits', 399.00, 55, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop', 3, 'Penguin', 4.7, 420),
    ('The Psychology of Money', 'By Morgan Housel — timeless lessons on wealth', 350.00, 40, 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=300&fit=crop', 3, 'Harriman House', 4.6, 280),
    ('Sapiens', 'By Yuval Noah Harari — a brief history of humankind', 450.00, 35, 'https://images.unsplash.com/photo-1512820790801-4152794da337?w=400&h=300&fit=crop', 3, 'Vintage', 4.5, 510),
    ('The Alchemist', 'By Paulo Coelho — inspirational fable', 299.00, 60, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop', 3, 'HarperOne', 4.4, 390);

-- Home & Kitchen (5)
INSERT INTO products (name, description, price, stock, image_url, category_id, brand, rating, review_count) VALUES
    ('Instant Pot Duo', '7-in-1 electric pressure cooker, 6 quart', 8999.00, 25, 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=300&fit=crop', 4, 'Instant Pot', 4.6, 180),
    ('Espresso Coffee Maker', '15-bar pump, milk frother included', 12999.00, 18, 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop', 4, 'Breville', 4.5, 95),
    ('Cotton Bed Sheet Set', 'King size, 300 thread count, 4-piece', 2499.00, 30, 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop', 4, 'Spaces', 4.3, 65),
    ('Non-Stick Cookware Set', '5-piece induction-compatible set', 3499.00, 22, 'https://images.unsplash.com/photo-1556909212-d5b604d0f90c?w=400&h=300&fit=crop', 4, 'Prestige', 4.4, 88),
    ('LED Table Lamp', 'Adjustable warm white desk lamp', 1299.00, 40, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop', 4, 'Philips', 4.2, 54);

GO
