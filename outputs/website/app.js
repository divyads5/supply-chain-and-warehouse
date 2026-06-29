const modules = [
  { id: "dashboard", label: "Dashboard", icon: "D" },
  { id: "auth", label: "Authentication", icon: "A" },
  { id: "warehouses", label: "Warehouses", icon: "W" },
  { id: "products", label: "Products", icon: "P" },
  { id: "inventory", label: "Inventory", icon: "I" },
  { id: "suppliers", label: "Suppliers", icon: "S" },
  { id: "purchases", label: "Purchases", icon: "R" },
  { id: "orders", label: "Orders", icon: "O" },
  { id: "shipments", label: "Shipments", icon: "T" },
  { id: "reports", label: "Reports", icon: "C" },
  { id: "ai", label: "AI Analytics", icon: "AI" }
];

const data = {
  kpis: [
    ["Warehouses", "8", "72% utilization"],
    ["Products", "1,248", "126 categories"],
    ["Open Orders", "314", "42 dispatch-ready"],
    ["Revenue", "$482K", "+18.4% monthly"]
  ],
  warehouses: [
    ["Central Hub", "Delhi NCR", "72%", "Active"],
    ["West Fulfillment", "Mumbai", "88%", "High Load"],
    ["South Cold Chain", "Bengaluru", "64%", "Active"],
    ["East Dispatch", "Kolkata", "95%", "Near Full"]
  ],
  products: [
    ["SCN-204", "Wireless Barcode Scanner", "Devices", "1,140", "Active"],
    ["BOX-510", "Reinforced Carton", "Packaging", "490", "Low Stock"],
    ["LAB-082", "Thermal Shipping Label", "Consumables", "8,200", "Active"],
    ["PAL-330", "Smart Pallet Tag", "IoT", "145", "Reorder"]
  ],
  inventory: [
    ["Wireless Barcode Scanner", "Central Hub", "1,140", "350", "Healthy"],
    ["Reinforced Carton", "West Fulfillment", "490", "650", "Low Stock"],
    ["Thermal Shipping Label", "South Cold Chain", "8,200", "2,000", "Healthy"],
    ["Smart Pallet Tag", "East Dispatch", "145", "300", "Critical"]
  ],
  suppliers: [
    ["Apex Devices", "98.2%", "2.1 days", "Preferred"],
    ["Rapid Pack Co.", "89.4%", "4.5 days", "Review"],
    ["North Star Labels", "96.7%", "1.8 days", "Preferred"],
    ["TransitSense IoT", "91.1%", "3.4 days", "Active"]
  ],
  orders: [
    ["SO-10482", "Metro Retail", "$18,420", "Dispatch Ready"],
    ["SO-10483", "QuickMart", "$8,910", "Confirmed"],
    ["SO-10484", "Nova Stores", "$26,300", "In Transit"],
    ["SO-10485", "FreshLane", "$5,470", "Delivered"]
  ],
  shipments: [
    ["TRK-77821", "SO-10482", "Aarav Mehta", "Pending"],
    ["TRK-77822", "SO-10484", "Diya Kapoor", "In Transit"],
    ["TRK-77823", "SO-10485", "Kabir Rao", "Delivered"],
    ["TRK-77824", "SO-10480", "Meera Singh", "Delayed"]
  ]
};

let currentModule = "dashboard";
let currentRole = "Admin";

const nav = document.getElementById("moduleNav");
const content = document.getElementById("content");
const pageTitle = document.getElementById("pageTitle");
const roleSelect = document.getElementById("roleSelect");
const searchInput = document.getElementById("searchInput");

function init() {
  nav.innerHTML = modules
    .map((item) => `
      <button class="nav-item ${item.id === currentModule ? "active" : ""}" data-module="${item.id}">
        <span class="nav-icon">${item.icon}</span>
        <span>${item.label}</span>
      </button>
    `)
    .join("");

  nav.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      currentModule = button.dataset.module;
      render();
    });
  });

  roleSelect.addEventListener("change", (event) => {
    currentRole = event.target.value;
    render();
    toast(`Dashboard changed to ${currentRole}.`);
  });

  searchInput.addEventListener("input", () => {
    if (currentModule === "products" || currentModule === "inventory") {
      render();
    }
  });

  document.getElementById("alertButton").addEventListener("click", () => {
    toast("3 low-stock alerts: cartons, smart pallet tags, and packing tape need reorder approval.");
  });

  render();
}

function render() {
  nav.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.module === currentModule);
  });

  const moduleLabel = modules.find((item) => item.id === currentModule).label;
  pageTitle.textContent = moduleLabel;

  const views = {
    dashboard: dashboardView,
    auth: authView,
    warehouses: warehousesView,
    products: productsView,
    inventory: inventoryView,
    suppliers: suppliersView,
    purchases: purchasesView,
    orders: ordersView,
    shipments: shipmentsView,
    reports: reportsView,
    ai: aiView
  };

  content.innerHTML = views[currentModule]();
  drawCharts();
}

function dashboardView() {
  const roleCards = {
    Admin: ["User roles", "Audit log", "Revenue", "System health"],
    "Warehouse Manager": ["Capacity", "Stock movement", "Low-stock alerts", "Goods received"],
    Supplier: ["Purchase orders", "Goods received", "Performance", "Profile"],
    "Delivery Executive": ["Assigned shipments", "Delivery updates", "Route status", "History"]
  };

  return `
    ${kpiGrid()}
    <div class="wide-grid">
      <section class="panel">
        <div class="section-title">
          <h2>Monthly Sales & Revenue</h2>
          <button type="button" onclick="toast('Excel report queued for export.')">Export</button>
        </div>
        <div class="chart-wrap"><canvas id="salesChart" width="900" height="360"></canvas></div>
      </section>
      <section class="panel">
        <div class="section-title">
          <h2>${currentRole} Workspace</h2>
        </div>
        <div class="module-card">
          <h3>Priority actions</h3>
          <ul>${roleCards[currentRole].map((item) => `<li>${item}</li>`).join("")}</ul>
        </div>
      </section>
    </div>
    <div class="module-grid">
      ${moduleSummary("Inventory Control", ["Stock in/out", "Low-stock email alerts", "Stock history"])}
      ${moduleSummary("Purchase Flow", ["Request approval", "Supplier PO", "Goods received"])}
      ${moduleSummary("Delivery Tracking", ["Shipment status", "Delivery updates", "Delivery history"])}
    </div>
  `;
}

function authView() {
  return `
    <div class="module-grid">
      ${moduleSummary("Login", ["JWT token issue", "BCrypt password check", "Role claim in token"])}
      ${moduleSummary("Registration", ["Admin creates users", "Supplier self-registration", "Status approval"])}
      ${moduleSummary("Forgot Password", ["Email reset link", "Token expiry", "Password policy"])}
      ${moduleSummary("Role-Based Access", ["Admin", "Warehouse Manager", "Supplier", "Delivery Executive"])}
    </div>
    ${apiPanel([
      ["POST", "/api/auth/login", "Authenticate user"],
      ["POST", "/api/auth/register", "Register account"],
      ["POST", "/api/auth/forgot-password", "Send reset email"],
      ["GET", "/api/auth/profile", "Current user profile"]
    ])}
  `;
}

function warehousesView() {
  return `
    <div class="wide-grid">
      <section class="panel">
        <div class="section-title"><h2>Warehouse Capacity Map</h2><button onclick="toast('Add warehouse form opened.')">Add Warehouse</button></div>
        <div class="warehouse-map">${Array.from({ length: 64 }, (_, i) => `<div class="rack ${i % 9 === 0 ? "hot" : i % 4 === 0 ? "full" : ""}"></div>`).join("")}</div>
      </section>
      <section class="panel table-panel">
        <div class="section-title"><h2>Warehouses</h2></div>
        ${table(["Name", "Location", "Utilization", "Status"], data.warehouses)}
      </section>
    </div>
  `;
}

function productsView() {
  const rows = filterRows(data.products);
  return `
    <div class="wide-grid">
      <section class="panel table-panel">
        <div class="section-title"><h2>Product Catalog</h2><button onclick="toast('Product editor opened.')">Add Product</button></div>
        ${table(["SKU", "Product", "Category", "Stock", "Status"], rows)}
      </section>
      <section class="panel">
        <div class="section-title"><h2>Barcode / QR Scan</h2></div>
        <div class="scan-card">
          <div class="qr">${Array.from({ length: 49 }, () => "<span></span>").join("")}</div>
          <strong>SCN-204</strong>
          <span class="muted">Wireless Barcode Scanner found in Central Hub</span>
          <button class="primary-action" onclick="toast('Scanner lookup matched product SCN-204.')">Run Scan</button>
        </div>
      </section>
    </div>
  `;
}

function inventoryView() {
  const rows = filterRows(data.inventory);
  return `
    ${kpiGrid([["Stock Value", "$1.84M", "+9.2%"], ["Low Stock", "3", "Needs approval"], ["Stock In", "18K", "This month"], ["Stock Out", "14K", "This month"]])}
    <section class="panel table-panel">
      <div class="section-title">
        <h2>Inventory Tracking</h2>
        <div><button class="secondary-action" onclick="toast('Stock out workflow started.')">Stock Out</button> <button onclick="toast('Stock in workflow started.')">Stock In</button></div>
      </div>
      ${table(["Product", "Warehouse", "Quantity", "Reorder Level", "Status"], rows)}
    </section>
  `;
}

function suppliersView() {
  return `
    <section class="panel table-panel">
      <div class="section-title"><h2>Supplier Performance</h2><button onclick="toast('Supplier registration opened.')">Add Supplier</button></div>
      ${table(["Supplier", "On-Time Rate", "Lead Time", "Status"], data.suppliers)}
    </section>
    <section class="panel">
      <div class="section-title"><h2>Performance Factors</h2></div>
      <div class="forecast-band">
        ${forecastCard("Quality score", "96.1%", "Defect and return trend")}
        ${forecastCard("Average delay", "2.7 days", "Across active purchase orders")}
        ${forecastCard("Preferred suppliers", "2", "Eligible for auto-approval")}
      </div>
    </section>
  `;
}

function purchasesView() {
  return `
    <div class="module-grid">
      ${moduleSummary("Purchase Requests", ["Create request", "Manager approval", "Budget validation"])}
      ${moduleSummary("Purchase Orders", ["Supplier assignment", "Order status", "Line items"])}
      ${moduleSummary("Goods Received", ["Quantity check", "Inventory update", "Supplier rating"])}
    </div>
    ${apiPanel([
      ["POST", "/api/purchase-requests", "Create purchase request"],
      ["PUT", "/api/purchase-requests/{id}/approve", "Approve request"],
      ["POST", "/api/purchase-orders", "Create purchase order"],
      ["PUT", "/api/purchase-orders/{id}/goods-received", "Receive goods"]
    ])}
  `;
}

function ordersView() {
  return `
    <section class="panel table-panel">
      <div class="section-title"><h2>Customer Orders</h2><button onclick="toast('New order screen opened.')">Create Order</button></div>
      ${table(["Order", "Customer", "Amount", "Status"], data.orders)}
    </section>
  `;
}

function shipmentsView() {
  return `
    <section class="panel table-panel">
      <div class="section-title"><h2>Shipment Tracking</h2><button onclick="toast('Shipment update recorded.')">Update Status</button></div>
      ${table(["Tracking", "Order", "Delivery Executive", "Status"], data.shipments)}
    </section>
    <section class="panel">
      <div class="section-title"><h2>Delivery History</h2></div>
      <div class="module-grid">
        ${moduleSummary("In Transit", ["TRK-77822 left Mumbai hub", "ETA 30 Jun, 18:00"])}
        ${moduleSummary("Delivered", ["TRK-77823 signed by customer", "Order SO-10485 closed"])}
        ${moduleSummary("Delayed", ["TRK-77824 weather exception", "Customer notified"])}
      </div>
    </section>
  `;
}

function reportsView() {
  return `
    <div class="wide-grid">
      <section class="panel">
        <div class="section-title">
          <h2>Warehouse Utilization</h2>
          <button onclick="toast('PDF report queued for export.')">PDF</button>
        </div>
        <div class="chart-wrap"><canvas id="utilChart" width="900" height="360"></canvas></div>
      </section>
      <section class="panel">
        <div class="section-title"><h2>Report Library</h2></div>
        <div class="module-card">
          <ul>
            <li>Monthly sales</li>
            <li>Revenue</li>
            <li>Orders</li>
            <li>Inventory</li>
            <li>Top products</li>
            <li>Warehouse utilization</li>
          </ul>
        </div>
      </section>
    </div>
  `;
}

function aiView() {
  return `
    <section class="panel">
      <div class="section-title"><h2>AI Analytics Forecast</h2><button onclick="toast('Forecast refreshed from Python service.')">Refresh</button></div>
      <div class="forecast-band">
        ${forecastCard("Predicted demand", "18,450 units", "Next 30 days")}
        ${forecastCard("Recommended reorder", "5,220 units", "For low-stock SKUs")}
        ${forecastCard("Confidence", "86%", "Based on sales and lead time")}
      </div>
    </section>
    ${apiPanel([
      ["GET", "/api/forecast", "Demand forecast"],
      ["POST", "/api/forecast/sales", "Sales forecasting"],
      ["POST", "/api/analytics/inventory-optimization", "Reorder recommendation"],
      ["POST", "/api/analytics/supplier-performance", "Supplier scoring"]
    ])}
  `;
}

function kpiGrid(cards = data.kpis) {
  return `<section class="kpi-grid">${cards.map(([label, value, note]) => `<article class="kpi-card"><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`).join("")}</section>`;
}

function moduleSummary(title, items) {
  return `<article class="module-card"><h3>${title}</h3><ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul></article>`;
}

function apiPanel(rows) {
  return `<section class="panel table-panel"><div class="section-title"><h2>REST API Map</h2></div>${table(["Method", "Endpoint", "Purpose"], rows)}</section>`;
}

function forecastCard(label, value, note) {
  return `<article class="forecast-card"><span class="muted">${label}</span><strong>${value}</strong><span class="table-label">${note}</span></article>`;
}

function table(headers, rows) {
  return `
    <table class="table">
      <thead><tr>${headers.map((header) => `<th>${header}</th>`).join("")}</tr></thead>
      <tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${statusCell(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>
  `;
}

function statusCell(value) {
  const text = String(value);
  const statusWords = ["Active", "Healthy", "Preferred", "Delivered", "Confirmed", "Dispatch Ready"];
  const warnWords = ["High Load", "Low Stock", "Review", "In Transit", "Pending", "Reorder"];
  const dangerWords = ["Near Full", "Critical", "Delayed"];
  if (statusWords.includes(text)) return `<span class="status">${text}</span>`;
  if (warnWords.includes(text)) return `<span class="status warn">${text}</span>`;
  if (dangerWords.includes(text)) return `<span class="status danger">${text}</span>`;
  return text;
}

function filterRows(rows) {
  const term = searchInput.value.trim().toLowerCase();
  if (!term) return rows;
  return rows.filter((row) => row.join(" ").toLowerCase().includes(term));
}

function drawCharts() {
  const salesCanvas = document.getElementById("salesChart");
  if (salesCanvas) drawLineChart(salesCanvas, [42, 58, 51, 72, 88, 96, 110], ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"]);

  const utilCanvas = document.getElementById("utilChart");
  if (utilCanvas) drawBarChart(utilCanvas, [72, 88, 64, 95, 57, 69], ["Delhi", "Mumbai", "BLR", "Kolkata", "Pune", "Hyd"]);
}

function drawLineChart(canvas, points, labels) {
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);
  drawGrid(ctx, width, height);
  const max = Math.max(...points) * 1.15;
  const stepX = (width - 90) / (points.length - 1);
  const coords = points.map((point, index) => [50 + index * stepX, height - 45 - (point / max) * (height - 90)]);

  ctx.beginPath();
  coords.forEach(([x, y], index) => (index ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#1f7a8c";
  ctx.stroke();

  coords.forEach(([x, y], index) => {
    ctx.fillStyle = "#3aa981";
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#66736d";
    ctx.fillText(labels[index], x - 10, height - 18);
  });
}

function drawBarChart(canvas, bars, labels) {
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);
  drawGrid(ctx, width, height);
  const barWidth = (width - 110) / bars.length;
  bars.forEach((bar, index) => {
    const barHeight = (bar / 100) * (height - 90);
    const x = 52 + index * barWidth;
    const y = height - 45 - barHeight;
    ctx.fillStyle = bar > 90 ? "#c4514a" : bar > 80 ? "#d49b28" : "#3aa981";
    ctx.fillRect(x, y, barWidth - 16, barHeight);
    ctx.fillStyle = "#17211d";
    ctx.fillText(`${bar}%`, x + 6, y - 10);
    ctx.fillStyle = "#66736d";
    ctx.fillText(labels[index], x, height - 18);
  });
}

function drawGrid(ctx, width, height) {
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "#dce5df";
  ctx.lineWidth = 1;
  ctx.font = "15px Inter, Arial";
  for (let i = 0; i < 5; i += 1) {
    const y = 28 + i * ((height - 80) / 4);
    ctx.beginPath();
    ctx.moveTo(42, y);
    ctx.lineTo(width - 28, y);
    ctx.stroke();
  }
}

function toast(message) {
  let node = document.querySelector(".toast");
  if (!node) {
    node = document.createElement("div");
    node.className = "toast";
    document.body.appendChild(node);
  }
  node.textContent = message;
  node.classList.add("show");
  setTimeout(() => node.classList.remove("show"), 2600);
}

init();
