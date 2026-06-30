// ---------- State ----------
let salesData = [];

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  setupMenuToggle();
  setupTableControls();
});

function setupMenuToggle() {
  const toggle = document.getElementById('menuToggle');
  const links = document.getElementById('navLinks');
  toggle.addEventListener('click', () => links.classList.toggle('open'));
}

// ---------- Load CSV ----------
function loadData() {
  Papa.parse('data/sales.csv', {
    download: true,
    header: true,
    dynamicTyping: true,
    skipEmptyLines: true,
    complete: (results) => {
      salesData = results.data.map(row => ({
        ...row,
        Total: row.Quantity * row.Price
      }));
      renderDashboard(salesData);
    },
    error: (err) => {
      console.error('Error loading CSV:', err);
      document.querySelector('main').innerHTML =
        '<p style="padding:2rem;text-align:center;">Could not load data/sales.csv. Run this site through a local server (see README).</p>';
    }
  });
}

// ---------- Render everything ----------
function renderDashboard(data) {
  renderKPIs(data);
  renderCharts(data);
  populateCategoryFilter(data);
  renderTable(data);
}

// ---------- KPIs ----------
function renderKPIs(data) {
  const totalRevenue = data.reduce((sum, r) => sum + r.Total, 0);
  const totalOrders = data.length;
  const aov = totalOrders ? totalRevenue / totalOrders : 0;
  const uniqueCustomers = new Set(data.map(r => r.Customer)).size;

  document.getElementById('kpiRevenue').textContent = formatCurrency(totalRevenue);
  document.getElementById('kpiOrders').textContent = totalOrders;
  document.getElementById('kpiAOV').textContent = formatCurrency(aov);
  document.getElementById('kpiCustomers').textContent = uniqueCustomers;
}

function formatCurrency(num) {
  return '₹' + Math.round(num).toLocaleString('en-IN');
}

// ---------- Charts ----------
function renderCharts(data) {
  renderRevenueTrend(data);
  renderCategoryChart(data);
  renderTopProducts(data);
  renderRegionChart(data);
}

function renderRevenueTrend(data) {
  const monthly = {};
  data.forEach(r => {
    const month = r.Date.slice(0, 7); // YYYY-MM
    monthly[month] = (monthly[month] || 0) + r.Total;
  });
  const labels = Object.keys(monthly).sort();
  const values = labels.map(l => monthly[l]);

  new Chart(document.getElementById('revenueTrendChart'), {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Revenue',
        data: values,
        borderColor: '#ff9800',
        backgroundColor: 'rgba(255,152,0,0.15)',
        fill: true,
        tension: 0.3
      }]
    },
    options: chartOptions()
  });
}

function renderCategoryChart(data) {
  const byCategory = {};
  data.forEach(r => {
    byCategory[r.Category] = (byCategory[r.Category] || 0) + r.Total;
  });

  new Chart(document.getElementById('categoryChart'), {
    type: 'doughnut',
    data: {
      labels: Object.keys(byCategory),
      datasets: [{
        data: Object.values(byCategory),
        backgroundColor: ['#ff9800', '#1a1a2e', '#26a69a', '#ef5350', '#42a5f5']
      }]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });
}

function renderTopProducts(data) {
  const byProduct = {};
  data.forEach(r => {
    byProduct[r.Product] = (byProduct[r.Product] || 0) + r.Total;
  });
  const sorted = Object.entries(byProduct).sort((a, b) => b[1] - a[1]).slice(0, 5);

  new Chart(document.getElementById('topProductsChart'), {
    type: 'bar',
    data: {
      labels: sorted.map(s => s[0]),
      datasets: [{
        label: 'Revenue',
        data: sorted.map(s => s[1]),
        backgroundColor: '#26a69a'
      }]
    },
    options: { ...chartOptions(), indexAxis: 'y' }
  });
}

function renderRegionChart(data) {
  const byRegion = {};
  data.forEach(r => {
    byRegion[r.Region] = (byRegion[r.Region] || 0) + r.Total;
  });

  new Chart(document.getElementById('regionChart'), {
    type: 'pie',
    data: {
      labels: Object.keys(byRegion),
      datasets: [{
        data: Object.values(byRegion),
        backgroundColor: ['#ff9800', '#1a1a2e', '#26a69a', '#ef5350']
      }]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });
}

function chartOptions() {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true } }
  };
}

// ---------- Table ----------
function populateCategoryFilter(data) {
  const select = document.getElementById('categoryFilter');
  const categories = [...new Set(data.map(r => r.Category))];
  categories.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    select.appendChild(opt);
  });
}

function renderTable(data) {
  const tbody = document.getElementById('ordersTableBody');
  tbody.innerHTML = data.map(r => `
    <tr>
      <td>${r.OrderID}</td>
      <td>${r.Date}</td>
      <td>${r.Customer}</td>
      <td>${r.Category}</td>
      <td>${r.Product}</td>
      <td>${r.Quantity}</td>
      <td>${formatCurrency(r.Price)}</td>
      <td>${r.Region}</td>
      <td>${formatCurrency(r.Total)}</td>
    </tr>
  `).join('');
}

function setupTableControls() {
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');

  function applyFilters() {
    const term = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const filtered = salesData.filter(r => {
      const matchesSearch =
        r.Customer.toLowerCase().includes(term) ||
        r.Product.toLowerCase().includes(term);
      const matchesCategory = category === 'all' || r.Category === category;
      return matchesSearch && matchesCategory;
    });
    renderTable(filtered);
  }

  searchInput.addEventListener('input', applyFilters);
  categoryFilter.addEventListener('change', applyFilters);
}
