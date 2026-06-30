# E-Commerce Sales Analytics Dashboard

A responsive, mobile-friendly web dashboard for analyzing e-commerce sales transactions — built with plain **HTML, CSS, and JavaScript** (no frameworks).

## 🔍 Overview

E-commerce businesses rely on analytics to improve sales and profitability. This project analyzes sales transaction data to surface customer behavior, product performance, and growth opportunities through an interactive dashboard.

## ✨ Features

- **KPI cards**: Total Revenue, Total Orders, Average Order Value, Unique Customers
- **Monthly Revenue Trend** (line chart)
- **Revenue by Category** (doughnut chart)
- **Top 5 Products by Revenue** (bar chart)
- **Sales by Region** (pie chart)
- **Searchable, filterable order table**
- Fully **responsive** layout (desktop, tablet, mobile) with a collapsible nav menu
- Clean, modular code with a clear folder structure

## 🗂️ Project Structure

```
ecommerce-dashboard/
├── index.html          # Main dashboard page
├── css/
│   └── style.css       # All styling, responsive breakpoints
├── js/
│   └── main.js         # Data loading, chart rendering, table logic
├── data/
│   └── sales.csv        # Sample sales transaction data
└── README.md
```

## 🛠️ Tech Stack

- HTML5 / CSS3 (Flexbox, Grid, media queries)
- Vanilla JavaScript (ES6+)
- [Chart.js](https://www.chartjs.org/) — charts/graphs
- [PapaParse](https://www.papaparse.com/) — CSV parsing

Both libraries are loaded via CDN, so no build step or npm install is required.

## ▶️ How to Run

Because the dashboard loads `data/sales.csv` via JavaScript `fetch`, you must serve the folder through a local web server (opening `index.html` directly with `file://` will block the CSV load in most browsers).

**Option 1 — Python**
```bash
cd ecommerce-dashboard
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

**Option 2 — VS Code**
Install the "Live Server" extension, right-click `index.html`, and choose **Open with Live Server**.





