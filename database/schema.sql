-- ============================================================
-- Inventory Management System — MySQL Schema
-- ============================================================

CREATE DATABASE IF NOT EXISTS inventory_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE inventory_db;

-- ------------------------------------------------------------
-- Users
-- ------------------------------------------------------------
CREATE TABLE users (
    user_id   BIGINT AUTO_INCREMENT PRIMARY KEY,
    name      VARCHAR(100)  NOT NULL,
    email     VARCHAR(150)  UNIQUE NOT NULL,
    password  VARCHAR(255)  NOT NULL,
    role      ENUM('ADMIN','MANAGER','VIEWER') NOT NULL DEFAULT 'VIEWER',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- Products
-- ------------------------------------------------------------
CREATE TABLE products (
    product_id   BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(200) NOT NULL,
    category     VARCHAR(100) NOT NULL,
    quantity     INT NOT NULL DEFAULT 0,
    price        DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    supplier     VARCHAR(200),
    sku          VARCHAR(100) UNIQUE,
    low_stock_threshold INT DEFAULT 10,
    description  TEXT,
    is_active    BOOLEAN DEFAULT TRUE,
    created_by   BIGINT,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(user_id) ON DELETE SET NULL
);

-- ------------------------------------------------------------
-- Transactions
-- ------------------------------------------------------------
CREATE TABLE transactions (
    transaction_id   BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_id       BIGINT NOT NULL,
    quantity         INT NOT NULL,
    transaction_type ENUM('IN','OUT','ADJUSTMENT') NOT NULL,
    reference_note   VARCHAR(500),
    performed_by     BIGINT,
    transaction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id)   REFERENCES products(product_id) ON DELETE CASCADE,
    FOREIGN KEY (performed_by) REFERENCES users(user_id) ON DELETE SET NULL
);

-- ------------------------------------------------------------
-- Indexes
-- ------------------------------------------------------------
CREATE INDEX idx_products_category    ON products(category);
CREATE INDEX idx_products_quantity    ON products(quantity);
CREATE INDEX idx_transactions_product ON transactions(product_id);
CREATE INDEX idx_transactions_date    ON transactions(transaction_date);

-- ------------------------------------------------------------
-- Seed data
-- ------------------------------------------------------------
-- Admin user  (password: Admin@123  — bcrypt hash)
INSERT INTO users (name, email, password, role) VALUES
('System Admin','admin@inventory.com',
 '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lLwq','ADMIN'),
('Jane Manager','manager@inventory.com',
 '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lLwq','MANAGER');

-- Sample products
INSERT INTO products (product_name,category,quantity,price,supplier,sku,low_stock_threshold,created_by) VALUES
('Laptop Pro 15"',     'Electronics',  45, 1299.99,'TechSupply Co.',    'ELEC-001',  5, 1),
('Office Chair Ergo',  'Furniture',    12,  349.00,'FurniturePlus',      'FURN-001', 10, 1),
('Wireless Mouse',     'Electronics',   8,   29.99,'TechSupply Co.',    'ELEC-002', 15, 1),
('Standing Desk',      'Furniture',     3,  599.00,'FurniturePlus',      'FURN-002',  5, 1),
('Monitor 27" 4K',     'Electronics',  20,  449.99,'DisplayTech',       'ELEC-003', 10, 1),
('Mechanical Keyboard','Electronics',   6,   89.99,'TechSupply Co.',    'ELEC-004', 10, 1),
('Printer Laser',      'Electronics',   9,  279.00,'PrintMaster',       'ELEC-005',  5, 1),
('Notebook A4 Pack',   'Stationery',  200,    4.99,'OfficeMart',        'STAT-001', 50, 1),
('Ball Pen Box',       'Stationery',  150,    8.50,'OfficeMart',        'STAT-002', 40, 1),
('USB-C Hub 7-Port',   'Electronics',  18,   49.99,'TechSupply Co.',    'ELEC-006', 10, 1);

-- Sample transactions
INSERT INTO transactions (product_id,quantity,transaction_type,reference_note,performed_by) VALUES
(1, 50,'IN', 'Initial stock — PO-2024-001',1),
(1,  5,'OUT','Issued to Engineering team', 1),
(2, 15,'IN', 'Initial stock — PO-2024-002',1),
(2,  3,'OUT','Conference room setup',      1),
(3, 25,'IN', 'Initial stock',              1),
(3, 17,'OUT','Issued to remote employees', 1),
(8,200,'IN', 'Bulk stationery order',      2),
(9,150,'IN', 'Bulk stationery order',      2);
