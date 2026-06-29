# Smart Supply Chain & Warehouse Management

## Project Overview

Smart Supply Chain & Warehouse Management is a full-stack web application for managing warehouses, products, inventory, suppliers, purchase workflows, customer orders, shipments, dashboards, and AI-based analytics. The system uses a React frontend, Spring Boot REST APIs, JWT-based authentication, MySQL persistence, and a Python analytics service for demand forecasting and inventory optimization.

## Objectives

- Centralize warehouse, product, supplier, inventory, purchase, order, and shipment operations.
- Provide role-based dashboards for administrators, warehouse managers, suppliers, and delivery executives.
- Track stock movement, low-stock conditions, purchase orders, deliveries, and operational history.
- Generate analytical reports with chart visualizations and export options.
- Use AI analytics for demand prediction, sales forecasting, supplier performance, and inventory optimization.
- Support barcode or QR code scanning for faster product and inventory operations.
- Maintain audit logs for accountability and traceability.

## User Roles

| Role | Responsibilities |
| --- | --- |
| Admin | Manage users, roles, warehouses, products, reports, audit logs, and system configuration. |
| Warehouse Manager | Manage warehouse capacity, stock in/out, inventory tracking, low-stock alerts, and goods received. |
| Supplier | Register supplier profile, view purchase orders, update supplier details, and monitor performance. |
| Delivery Executive | View assigned shipments, update delivery status, add delivery updates, and maintain delivery history. |

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React.js, HTML, CSS, JavaScript, Axios, charting library |
| Backend | Java, Spring Boot, Spring MVC, Spring Security, JWT |
| Database | MySQL, Spring Data JPA, Hibernate |
| AI Service | Python, Flask or FastAPI, Pandas, NumPy, Scikit-learn |
| Reporting | Excel export, PDF export |
| Notifications | Email service for low-stock alerts |
| Scanning | Barcode or QR code scanning for products |

## High-Level Architecture

```text
React.js Frontend
HTML | CSS | JavaScript | Axios
        |
        | JSON over HTTP
        v
Spring Boot REST APIs
Java | Spring MVC | Spring Security | JWT
        |
        | Spring Data JPA / Hibernate
        v
MySQL Database

Spring Boot also communicates with:
        |
        v
Python AI Analytics Service
Flask/FastAPI | Pandas | NumPy | Scikit-learn
Demand Prediction | Sales Forecasting | Inventory Optimization
```

## Core Modules

### 1. User Authentication

Features:

- User login
- User registration
- Forgot password
- JWT authentication
- Role-based access control
- Role-based dashboards

Main APIs:

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate user and return JWT |
| POST | `/api/auth/forgot-password` | Start password reset flow |
| POST | `/api/auth/reset-password` | Reset user password |
| GET | `/api/auth/profile` | Get authenticated user profile |

Security rules:

- Passwords must be hashed using BCrypt.
- JWT must include user ID, username, role, issued time, and expiry time.
- Admin-only routes must require `ROLE_ADMIN`.
- Warehouse operations should require `ROLE_ADMIN` or `ROLE_WAREHOUSE_MANAGER`.
- Supplier operations should allow `ROLE_ADMIN` and relevant supplier users.
- Delivery update APIs should require `ROLE_DELIVERY_EXECUTIVE` or `ROLE_ADMIN`.

### 2. Warehouse Management

Features:

- Add warehouse
- Update warehouse capacity
- Manage warehouse location
- Track warehouse status
- View warehouse utilization

Main APIs:

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/warehouses` | List warehouses |
| POST | `/api/warehouses` | Add warehouse |
| GET | `/api/warehouses/{id}` | Get warehouse details |
| PUT | `/api/warehouses/{id}` | Update warehouse |
| DELETE | `/api/warehouses/{id}` | Delete or deactivate warehouse |
| GET | `/api/warehouses/{id}/utilization` | Get capacity utilization |

### 3. Product Management

Features:

- Add products
- Manage categories
- Upload product images
- Maintain product details
- Product search
- Barcode or QR code mapping

Main APIs:

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/products` | List and search products |
| POST | `/api/products` | Add product |
| GET | `/api/products/{id}` | Get product details |
| PUT | `/api/products/{id}` | Update product |
| DELETE | `/api/products/{id}` | Delete product |
| POST | `/api/products/{id}/images` | Upload product image |
| GET | `/api/categories` | List categories |
| POST | `/api/categories` | Add category |
| GET | `/api/products/scan/{code}` | Find product by barcode or QR code |

### 4. Inventory Management

Features:

- Stock in
- Stock out
- Inventory tracking
- Low-stock alerts
- Stock history
- Email notification for low stock

Main APIs:

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/inventory` | List current inventory |
| GET | `/api/inventory/{productId}` | Get product inventory |
| POST | `/api/inventory/stock-in` | Add stock |
| POST | `/api/inventory/stock-out` | Remove stock |
| GET | `/api/inventory/history` | View stock movement history |
| GET | `/api/inventory/low-stock` | List low-stock items |
| POST | `/api/inventory/alerts/send` | Send low-stock email alerts |

### 5. Supplier Management

Features:

- Supplier registration
- Supplier details
- Purchase orders
- Supplier performance

Main APIs:

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/suppliers` | List suppliers |
| POST | `/api/suppliers` | Register supplier |
| GET | `/api/suppliers/{id}` | Get supplier details |
| PUT | `/api/suppliers/{id}` | Update supplier |
| DELETE | `/api/suppliers/{id}` | Delete or deactivate supplier |
| GET | `/api/suppliers/{id}/performance` | View supplier performance |

### 6. Purchase Management

Features:

- Purchase requests
- Purchase approval
- Purchase orders
- Goods received

Main APIs:

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/purchase-requests` | List purchase requests |
| POST | `/api/purchase-requests` | Create purchase request |
| PUT | `/api/purchase-requests/{id}/approve` | Approve purchase request |
| PUT | `/api/purchase-requests/{id}/reject` | Reject purchase request |
| GET | `/api/purchase-orders` | List purchase orders |
| POST | `/api/purchase-orders` | Create purchase order |
| PUT | `/api/purchase-orders/{id}/goods-received` | Mark goods received |

### 7. Order Management

Features:

- Customer orders
- Order status
- Dispatch orders
- Delivery tracking

Main APIs:

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/orders` | List customer orders |
| POST | `/api/orders` | Create order |
| GET | `/api/orders/{id}` | Get order details |
| PUT | `/api/orders/{id}/status` | Update order status |
| POST | `/api/orders/{id}/dispatch` | Dispatch order |
| GET | `/api/orders/{id}/tracking` | Track order delivery |

### 8. Shipment Tracking

Features:

- Shipment status
- Delivery updates
- Delivery history
- Delivery executive assignment

Main APIs:

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/shipments` | List shipments |
| POST | `/api/shipments` | Create shipment |
| GET | `/api/shipments/{id}` | Get shipment details |
| PUT | `/api/shipments/{id}/status` | Update shipment status |
| POST | `/api/shipments/{id}/updates` | Add delivery update |
| GET | `/api/shipments/{id}/history` | View delivery history |

### 9. Reports & Dashboard

Charts:

- Monthly sales
- Revenue
- Orders
- Inventory
- Top products
- Warehouse utilization
- Supplier performance

Main APIs:

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/dashboard` | Get dashboard summary |
| GET | `/api/reports/monthly-sales` | Monthly sales chart data |
| GET | `/api/reports/revenue` | Revenue chart data |
| GET | `/api/reports/orders` | Order analytics |
| GET | `/api/reports/inventory` | Inventory report |
| GET | `/api/reports/top-products` | Top product analytics |
| GET | `/api/reports/warehouse-utilization` | Warehouse utilization report |
| GET | `/api/reports/export/excel` | Export Excel report |
| GET | `/api/reports/export/pdf` | Export PDF report |

### 10. AI Analytics

Features:

- Demand prediction
- Sales forecasting
- Inventory optimization
- Supplier performance analysis

Python service APIs:

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/forecast` | Get sales or demand forecast |
| POST | `/api/forecast/demand` | Predict product demand |
| POST | `/api/forecast/sales` | Forecast future sales |
| POST | `/api/analytics/inventory-optimization` | Recommend inventory levels |
| POST | `/api/analytics/supplier-performance` | Analyze supplier performance |

Recommended AI input data:

- Historical sales orders
- Product categories
- Seasonal sales trends
- Current stock levels
- Lead time from suppliers
- Purchase order history
- Shipment delay history

## Database Tables

### users

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT | Primary key |
| name | VARCHAR | Full name |
| email | VARCHAR | Unique |
| password_hash | VARCHAR | BCrypt hash |
| phone | VARCHAR | Optional |
| status | VARCHAR | ACTIVE, INACTIVE, LOCKED |
| created_at | DATETIME | Created timestamp |
| updated_at | DATETIME | Updated timestamp |

### roles

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT | Primary key |
| name | VARCHAR | ADMIN, WAREHOUSE_MANAGER, SUPPLIER, DELIVERY_EXECUTIVE |
| description | VARCHAR | Role description |

### user_roles

| Column | Type | Notes |
| --- | --- | --- |
| user_id | BIGINT | Foreign key to users |
| role_id | BIGINT | Foreign key to roles |

### warehouses

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT | Primary key |
| name | VARCHAR | Warehouse name |
| location | VARCHAR | Address or region |
| capacity | INT | Maximum capacity |
| used_capacity | INT | Current used capacity |
| status | VARCHAR | ACTIVE, INACTIVE, FULL, MAINTENANCE |
| created_at | DATETIME | Created timestamp |

### categories

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT | Primary key |
| name | VARCHAR | Category name |
| description | TEXT | Category description |

### products

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT | Primary key |
| category_id | BIGINT | Foreign key to categories |
| sku | VARCHAR | Unique stock keeping unit |
| barcode | VARCHAR | Barcode or QR code value |
| name | VARCHAR | Product name |
| description | TEXT | Product details |
| image_url | VARCHAR | Product image path |
| unit_price | DECIMAL | Sale price |
| reorder_level | INT | Low-stock threshold |
| status | VARCHAR | ACTIVE, INACTIVE |

### inventory

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT | Primary key |
| product_id | BIGINT | Foreign key to products |
| warehouse_id | BIGINT | Foreign key to warehouses |
| quantity | INT | Current stock quantity |
| last_updated | DATETIME | Last update timestamp |

### stock_history

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT | Primary key |
| product_id | BIGINT | Foreign key to products |
| warehouse_id | BIGINT | Foreign key to warehouses |
| movement_type | VARCHAR | STOCK_IN or STOCK_OUT |
| quantity | INT | Quantity moved |
| reason | VARCHAR | Purchase, sale, adjustment, return |
| changed_by | BIGINT | Foreign key to users |
| created_at | DATETIME | Movement timestamp |

### suppliers

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT | Primary key |
| user_id | BIGINT | Optional foreign key to users |
| company_name | VARCHAR | Supplier company |
| contact_person | VARCHAR | Contact name |
| email | VARCHAR | Supplier email |
| phone | VARCHAR | Supplier phone |
| address | TEXT | Supplier address |
| rating | DECIMAL | Performance rating |
| status | VARCHAR | ACTIVE, INACTIVE |

### purchase_orders

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT | Primary key |
| supplier_id | BIGINT | Foreign key to suppliers |
| warehouse_id | BIGINT | Foreign key to warehouses |
| order_number | VARCHAR | Unique PO number |
| status | VARCHAR | REQUESTED, APPROVED, ORDERED, RECEIVED, CANCELLED |
| total_amount | DECIMAL | Total purchase amount |
| created_by | BIGINT | Foreign key to users |
| created_at | DATETIME | Created timestamp |

### purchase_order_items

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT | Primary key |
| purchase_order_id | BIGINT | Foreign key to purchase_orders |
| product_id | BIGINT | Foreign key to products |
| quantity | INT | Ordered quantity |
| unit_cost | DECIMAL | Purchase unit cost |
| received_quantity | INT | Received quantity |

### customers

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT | Primary key |
| name | VARCHAR | Customer name |
| email | VARCHAR | Customer email |
| phone | VARCHAR | Customer phone |
| address | TEXT | Delivery address |

### sales_orders

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT | Primary key |
| customer_id | BIGINT | Foreign key to customers |
| order_number | VARCHAR | Unique order number |
| status | VARCHAR | CREATED, CONFIRMED, DISPATCHED, DELIVERED, CANCELLED |
| total_amount | DECIMAL | Total order value |
| created_at | DATETIME | Created timestamp |

### sales_order_items

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT | Primary key |
| sales_order_id | BIGINT | Foreign key to sales_orders |
| product_id | BIGINT | Foreign key to products |
| quantity | INT | Ordered quantity |
| unit_price | DECIMAL | Sale unit price |

### shipments

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT | Primary key |
| sales_order_id | BIGINT | Foreign key to sales_orders |
| delivery_executive_id | BIGINT | Foreign key to users |
| tracking_number | VARCHAR | Unique tracking number |
| status | VARCHAR | PENDING, IN_TRANSIT, DELIVERED, FAILED |
| current_location | VARCHAR | Latest location |
| estimated_delivery_date | DATE | Estimated delivery |
| delivered_at | DATETIME | Actual delivery timestamp |

### shipment_updates

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT | Primary key |
| shipment_id | BIGINT | Foreign key to shipments |
| status | VARCHAR | Updated shipment status |
| location | VARCHAR | Update location |
| notes | TEXT | Delivery notes |
| updated_by | BIGINT | Foreign key to users |
| created_at | DATETIME | Update timestamp |

### reports

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT | Primary key |
| report_type | VARCHAR | SALES, INVENTORY, REVENUE, WAREHOUSE |
| generated_by | BIGINT | Foreign key to users |
| file_url | VARCHAR | Exported report path |
| created_at | DATETIME | Generated timestamp |

### audit_logs

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT | Primary key |
| user_id | BIGINT | Foreign key to users |
| action | VARCHAR | CREATE, UPDATE, DELETE, LOGIN, EXPORT |
| entity_name | VARCHAR | Affected table/entity |
| entity_id | BIGINT | Affected record ID |
| old_value | TEXT | Previous value snapshot |
| new_value | TEXT | New value snapshot |
| ip_address | VARCHAR | Request IP address |
| created_at | DATETIME | Action timestamp |

## Backend Package Structure

```text
com.smartwarehouse
├── SmartWarehouseApplication.java
├── config
│   ├── SecurityConfig.java
│   ├── JwtAuthenticationFilter.java
│   └── CorsConfig.java
├── controller
│   ├── AuthController.java
│   ├── ProductController.java
│   ├── WarehouseController.java
│   ├── InventoryController.java
│   ├── SupplierController.java
│   ├── PurchaseController.java
│   ├── OrderController.java
│   ├── ShipmentController.java
│   ├── DashboardController.java
│   └── ForecastController.java
├── dto
├── entity
├── repository
├── service
├── exception
├── security
└── util
```

## Frontend Structure

```text
src
├── api
│   └── axiosConfig.js
├── auth
│   ├── Login.jsx
│   ├── Register.jsx
│   └── ForgotPassword.jsx
├── components
│   ├── Sidebar.jsx
│   ├── Navbar.jsx
│   ├── ProtectedRoute.jsx
│   └── DataTable.jsx
├── pages
│   ├── AdminDashboard.jsx
│   ├── WarehouseDashboard.jsx
│   ├── SupplierDashboard.jsx
│   ├── DeliveryDashboard.jsx
│   ├── Products.jsx
│   ├── Warehouses.jsx
│   ├── Inventory.jsx
│   ├── Suppliers.jsx
│   ├── Purchases.jsx
│   ├── Orders.jsx
│   ├── Shipments.jsx
│   └── Reports.jsx
├── services
├── utils
└── App.jsx
```

## Role-Based Dashboard Views

### Admin Dashboard

- Total warehouses
- Total products
- Total inventory value
- Monthly revenue
- Total orders
- Low-stock products
- Supplier performance summary
- Audit log preview

### Warehouse Manager Dashboard

- Warehouse capacity utilization
- Stock in/out summary
- Low-stock alerts
- Pending goods received
- Product search and scan actions
- Inventory history

### Supplier Dashboard

- Assigned purchase orders
- Purchase order status
- Goods received confirmation
- Supplier performance score
- Profile management

### Delivery Executive Dashboard

- Assigned shipments
- Shipment status updates
- Delivery history
- Current location updates
- Failed delivery notes

## Important Business Rules

- Stock out cannot exceed available inventory.
- Warehouse used capacity cannot exceed total capacity.
- Low-stock alert should trigger when inventory quantity is less than or equal to product reorder level.
- Goods received should increase warehouse inventory automatically.
- Dispatching an order should decrease inventory automatically.
- Purchase orders must be approved before being marked as ordered.
- Delivered shipments should update the related sales order status to delivered.
- All create, update, delete, login, and export actions should be written to audit logs.

## AI Analytics Workflow

1. Spring Boot collects historical sales, inventory, supplier, and shipment data.
2. Spring Boot sends cleaned data to the Python analytics service.
3. Python service runs forecasting or optimization models.
4. Python service returns predicted demand, forecast values, recommended reorder quantities, or supplier performance insights.
5. Spring Boot stores forecast results and exposes them to React dashboards.

Recommended initial model:

- Use moving average or linear regression for the first version.
- Upgrade to Random Forest, XGBoost, Prophet, or LSTM after collecting enough historical data.

## Notification Workflow

1. Inventory is updated through stock in, stock out, goods received, or order dispatch.
2. Backend checks product quantity against reorder level.
3. If quantity is low, system records an alert.
4. Email notification is sent to warehouse managers and admins.
5. Dashboard displays low-stock warning.

## Report Export Workflow

Excel export:

- Use Apache POI from Spring Boot.
- Generate tabular reports for inventory, sales, revenue, and suppliers.

PDF export:

- Use OpenPDF, iText, JasperReports, or a similar Java PDF library.
- Include summary metrics, charts, and generated date.

## Implementation Phases

### Phase 1: Foundation

- Create Spring Boot project.
- Configure MySQL.
- Build user, role, JWT authentication, and role-based access.
- Create React app with login, registration, protected routes, and layouts.

### Phase 2: Core Warehouse Operations

- Implement warehouse management.
- Implement category and product management.
- Add product image upload.
- Add barcode or QR code field and scan lookup.

### Phase 3: Inventory

- Implement stock in and stock out.
- Track stock history.
- Add low-stock alerts.
- Add email notifications.

### Phase 4: Supplier and Purchase

- Implement supplier registration and management.
- Implement purchase requests and approvals.
- Implement purchase orders.
- Implement goods received and automatic inventory updates.

### Phase 5: Orders and Shipments

- Implement customer orders.
- Implement dispatch workflow.
- Implement shipment creation and delivery executive assignment.
- Add shipment updates and delivery history.

### Phase 6: Dashboard and Reports

- Add chart-based dashboard.
- Add role-based dashboard views.
- Implement Excel and PDF exports.
- Add warehouse utilization, revenue, monthly sales, orders, inventory, and top product reports.

### Phase 7: AI Analytics

- Create Python Flask or FastAPI service.
- Implement demand prediction.
- Implement sales forecasting.
- Implement inventory optimization.
- Add supplier performance analysis.
- Integrate AI results into dashboards.

### Phase 8: Hardening

- Add audit logs.
- Add validation and centralized exception handling.
- Add API documentation using Swagger/OpenAPI.
- Add backend unit and integration tests.
- Add frontend form validation and UI polish.

## Suggested MVP Scope

For a first working version, implement:

- Login, registration, JWT, and roles
- Admin and warehouse manager dashboards
- Warehouse CRUD
- Product and category CRUD
- Inventory stock in/out
- Low-stock alerts
- Supplier CRUD
- Purchase order creation and goods received
- Customer order creation and dispatch
- Shipment status tracking
- Basic dashboard charts
- Excel export

AI analytics, PDF export, audit logs, and advanced supplier performance can be added after the core workflows are stable.

## Sample API Response: Dashboard

```json
{
  "totalWarehouses": 5,
  "totalProducts": 320,
  "totalOrders": 1280,
  "monthlyRevenue": 245000.75,
  "lowStockCount": 18,
  "topProducts": [
    {
      "productId": 12,
      "name": "Wireless Scanner",
      "soldQuantity": 240
    }
  ],
  "warehouseUtilization": [
    {
      "warehouseId": 1,
      "warehouseName": "Central Warehouse",
      "capacity": 10000,
      "usedCapacity": 7200,
      "utilizationPercentage": 72
    }
  ]
}
```

## Sample API Response: Forecast

```json
{
  "productId": 12,
  "productName": "Wireless Scanner",
  "forecastPeriod": "2026-07",
  "predictedDemand": 450,
  "recommendedReorderQuantity": 520,
  "confidenceScore": 0.86
}
```

## Recommended Development Tools

- Java 17 or newer
- Spring Boot 3.x
- MySQL 8.x
- Node.js LTS
- React with Vite
- Postman or Insomnia
- Swagger/OpenAPI
- Git and GitHub
- Docker for optional containerized deployment

## Optional Deployment Architecture

```text
React Build
   |
   v
Nginx or Static Hosting

Spring Boot API
   |
   v
MySQL Database

Python AI Service
   |
   v
Model files and analytics jobs
```

## Future Enhancements

- Multi-warehouse stock transfer
- Return management
- Vendor invoice management
- Payment tracking
- Real-time shipment location integration
- Push notifications
- Mobile app for delivery executives
- Advanced forecasting models
- Batch and expiry tracking
- Role-based approval limits
- SLA tracking for supplier deliveries
