import "../styles/admin-dashboard.css"

interface Worker {
  name: string
  service: string
  experience: string
  location: string
  status: string
  welfare: string
  insurance: string
}

interface Customer {
  name: string
  phone: string
  location: string
  bookings: number
  status: string
}

interface Booking {
  id: string
  customer: string
  service: string
  worker: string
  date: string
  amount: string
  status: "Completed" | "Ongoing" | "Pending" | "Cancelled"
}

interface VerificationRequest {
  name: string
  service: string
  experience: string
  submitted: string
  status: "Pending" | "Approved" | "Rejected"
}

interface Complaint {
  id: string
  customer: string
  issue: string
  date: string
  status: "Pending" | "Resolved"
}

interface Payment {
  id: string
  booking: string
  customer: string
  amount: string
  date: string
  method: string
  status: "Paid" | "Pending" | "Refunded"
}

const workers: Worker[] = [
  {
    name: "Ravi Kumar",
    service: "Electrician",
    experience: "5 yrs",
    location: "Jaipur",
    status: "Verified",
    welfare: "Active",
    insurance: "Covered"
  },
  {
    name: "Mohan Singh",
    service: "Carpenter",
    experience: "10 yrs",
    location: "Jaipur",
    status: "Verified",
    welfare: "Active",
    insurance: "Pending"
  },
  {
    name: "Pooja Devi",
    service: "House Help",
    experience: "6 yrs",
    location: "Ajmer",
    status: "Pending",
    welfare: "Enrolled",
    insurance: "Not Covered"
  },
  {
    name: "Ramesh Kumar",
    service: "Plumber",
    experience: "8 yrs",
    location: "Kota",
    status: "Verified",
    welfare: "Active",
    insurance: "Covered"
  },
  {
    name: "Sunita Sharma",
    service: "Cleaner",
    experience: "4 yrs",
    location: "Jaipur",
    status: "Pending",
    welfare: "Enrolled",
    insurance: "Pending"
  }
]

const customers: Customer[] = [
  {
    name: "Neha Sharma",
    phone: "9876543210",
    location: "Jaipur",
    bookings: 4,
    status: "Active"
  },
  {
    name: "Amit Verma",
    phone: "9876543211",
    location: "Jaipur",
    bookings: 2,
    status: "Active"
  },
  {
    name: "Priya Gupta",
    phone: "9876543212",
    location: "Ajmer",
    bookings: 3,
    status: "Active"
  },
  {
    name: "Rahul Meena",
    phone: "9876543213",
    location: "Kota",
    bookings: 1,
    status: "Inactive"
  }
]

const bookings: Booking[] = [
  {
    id: "#SK00124",
    customer: "Priya Sharma",
    service: "Electrician",
    worker: "Rajesh Kumar",
    date: "04 Sep 2026",
    amount: "₹850",
    status: "Completed"
  },
  {
    id: "#SK00125",
    customer: "Rahul Verma",
    service: "Plumber",
    worker: "Ramesh Kumar",
    date: "04 Sep 2026",
    amount: "₹650",
    status: "Ongoing"
  },
  {
    id: "#SK00126",
    customer: "Anita Singh",
    service: "Carpenter",
    worker: "Pending",
    date: "05 Sep 2026",
    amount: "₹1,200",
    status: "Pending"
  },
  {
    id: "#SK00127",
    customer: "Neha Sharma",
    service: "Cleaner",
    worker: "Sunita Sharma",
    date: "05 Sep 2026",
    amount: "₹500",
    status: "Pending"
  },
  {
    id: "#SK00128",
    customer: "Amit Verma",
    service: "Electrician",
    worker: "Ravi Kumar",
    date: "03 Sep 2026",
    amount: "₹900",
    status: "Completed"
  }
]

const verificationRequests: VerificationRequest[] = [
  {
    name: "Pooja Devi",
    service: "House Help",
    experience: "6 yrs",
    submitted: "03 Sep 2026",
    status: "Pending"
  },
  {
    name: "Sunita Sharma",
    service: "Cleaner",
    experience: "4 yrs",
    submitted: "02 Sep 2026",
    status: "Pending"
  },
  {
    name: "Ravi Kumar",
    service: "Electrician",
    experience: "5 yrs",
    submitted: "01 Sep 2026",
    status: "Approved"
  }
]

const complaints: Complaint[] = [
  {
    id: "#CMP001",
    customer: "Priya Sharma",
    issue: "Worker arrived late",
    date: "03 Sep 2026",
    status: "Pending"
  },
  {
    id: "#CMP002",
    customer: "Rahul Verma",
    issue: "Service quality issue",
    date: "02 Sep 2026",
    status: "Pending"
  },
  {
    id: "#CMP003",
    customer: "Amit Verma",
    issue: "Payment clarification",
    date: "01 Sep 2026",
    status: "Resolved"
  }
]

const payments: Payment[] = [
  {
    id: "#PAY001",
    booking: "#SK00124",
    customer: "Priya Sharma",
    amount: "₹850",
    date: "04 Sep 2026",
    method: "UPI",
    status: "Paid"
  },
  {
    id: "#PAY002",
    booking: "#SK00125",
    customer: "Rahul Verma",
    amount: "₹650",
    date: "04 Sep 2026",
    method: "Card",
    status: "Paid"
  },
  {
    id: "#PAY003",
    booking: "#SK00126",
    customer: "Anita Singh",
    amount: "₹1,200",
    date: "05 Sep 2026",
    method: "UPI",
    status: "Pending"
  },
  {
    id: "#PAY004",
    booking: "#SK00123",
    customer: "Amit Verma",
    amount: "₹700",
    date: "01 Sep 2026",
    method: "UPI",
    status: "Refunded"
  }
]

function statusClass(status: string): string {
  return status.toLowerCase().replaceAll(" ", "-")
}

function detailModal(title: string, body: string): void {
  const old = document.querySelector("#admin-detail-modal")
  old?.remove()

  document.body.insertAdjacentHTML(
    "beforeend",
    `
      <div id="admin-detail-modal" class="admin-modal-overlay">
        <div class="admin-modal">
          <button class="admin-modal-close" id="admin-modal-close">×</button>
          <p class="admin-eyebrow">ADMIN DETAILS</p>
          <h2>${title}</h2>
          <div class="admin-modal-body">${body}</div>
        </div>
      </div>
    `
  )

  document
    .querySelector("#admin-modal-close")
    ?.addEventListener("click", () => {
      document.querySelector("#admin-detail-modal")?.remove()
    })

  document
    .querySelector("#admin-detail-modal")
    ?.addEventListener("click", (event) => {
      if (event.target === event.currentTarget) {
        document.querySelector("#admin-detail-modal")?.remove()
      }
    })
}

export function AdminDashboard(): string {
  return `
    <div class="admin-dashboard">

      <aside class="admin-sidebar">

        <div class="admin-logo">
          <h2>Sahkaar Seva</h2>
          <span>Admin Panel</span>
        </div>

        <nav class="admin-nav">
          <button class="admin-nav-item active">📊 Dashboard</button>
          <button class="admin-nav-item">👷 Workers</button>
          <button class="admin-nav-item">👥 Customers</button>
          <button class="admin-nav-item">🛠️ Services</button>
          <button class="admin-nav-item">📋 Bookings</button>
          <button class="admin-nav-item">✓ Verification</button>
          <button class="admin-nav-item">⚠️ Complaints</button>
          <button class="admin-nav-item">💳 Payments</button>
          <button class="admin-nav-item">📈 Analytics</button>
        </nav>

        <button class="admin-logout">← Logout</button>
      </aside>

      <main class="admin-main">

        <!-- DASHBOARD -->
        <div id="admin-dashboard-view">
          <header class="admin-header">
            <div>
              <p class="admin-eyebrow">ADMIN DASHBOARD</p>
              <h1>Welcome, Admin</h1>
              <p>Manage Sahkaar Seva from one place.</p>
            </div>
            <div class="admin-profile">
              <div class="admin-avatar">A</div>
              <div>
                <strong>Administrator</strong>
                <span>Platform Admin</span>
              </div>
            </div>
          </header>

          <section class="admin-stats">
            <div class="admin-stat-card">
              <span class="stat-icon">👷</span>
              <div><p>Total Workers</p><h2>1,248</h2><small>+12% this month</small></div>
            </div>
            <div class="admin-stat-card">
              <span class="stat-icon">👥</span>
              <div><p>Total Customers</p><h2>3,560</h2><small>+18% this month</small></div>
            </div>
            <div class="admin-stat-card">
              <span class="stat-icon">📋</span>
              <div><p>Active Bookings</p><h2>428</h2><small>Currently ongoing</small></div>
            </div>
            <div class="admin-stat-card">
              <span class="stat-icon">💰</span>
              <div><p>Total Revenue</p><h2>₹2.4L</h2><small>+15% this month</small></div>
            </div>
          </section>

          <section class="admin-content-grid">
            <div class="admin-panel">
              <div class="panel-header">
                <div>
                  <h2>Recent Bookings</h2>
                  <p>Latest service activity</p>
                </div>
                <button class="view-all-btn">View All</button>
              </div>

              <div class="booking-table">
                <div class="table-row table-heading">
                  <span>Booking ID</span><span>Customer</span><span>Service</span><span>Worker</span><span>Status</span>
                </div>
                ${bookings.slice(0, 3).map(booking => `
                  <div class="table-row">
                    <span>${booking.id}</span>
                    <span>${booking.customer}</span>
                    <span>${booking.service}</span>
                    <span>${booking.worker}</span>
                    <span class="status ${statusClass(booking.status)}">${booking.status}</span>
                  </div>
                `).join("")}
              </div>
            </div>

            <div class="admin-panel">
              <div class="panel-header">
                <div>
                  <h2>Verification Requests</h2>
                  <p>Workers awaiting approval</p>
                </div>
                <span class="notification-count">6</span>
              </div>

              ${verificationRequests.map(request => `
                <div class="verification-item">
                  <div class="worker-mini-avatar">${request.name.split(" ").map(x => x[0]).join("")}</div>
                  <div class="verification-info">
                    <strong>${request.name}</strong>
                    <span>${request.service} • ${request.experience} experience</span>
                  </div>
                  <button class="verify-btn" data-verification="${request.name}">Review</button>
                </div>
              `).join("")}
            </div>
          </section>

          <section class="admin-panel analytics-panel">
            <div class="panel-header">
              <div>
                <h2>Service Overview</h2>
                <p>Most requested services this month</p>
              </div>
            </div>
            <div class="service-bars">
              ${[
                ["Electrician", 85],
                ["Plumber", 72],
                ["Cleaner", 64],
                ["Carpenter", 52]
              ].map(([name, value]) => `
                <div class="service-bar">
                  <span>${name}</span>
                  <div class="bar"><div style="width:${value}%"></div></div>
                  <strong>${value}%</strong>
                </div>
              `).join("")}
            </div>
          </section>
        </div>

        <!-- WORKERS -->
        <div id="admin-workers-view" style="display:none">
          <header class="admin-header">
            <div>
              <p class="admin-eyebrow">WORKER MANAGEMENT</p>
              <h1>Workers Management</h1>
              <p>Manage registered workers, verification, welfare and insurance.</p>
            </div>
            <div class="admin-profile">
              <div class="admin-avatar">A</div>
              <div><strong>Administrator</strong><span>Platform Admin</span></div>
            </div>
          </header>

          <section class="admin-stats">
            <div class="admin-stat-card"><span class="stat-icon">👷</span><div><p>Total Workers</p><h2>1,248</h2></div></div>
            <div class="admin-stat-card"><span class="stat-icon">✓</span><div><p>Verified Workers</p><h2>1,182</h2></div></div>
            <div class="admin-stat-card"><span class="stat-icon">⏳</span><div><p>Pending Verification</p><h2>66</h2></div></div>
            <div class="admin-stat-card"><span class="stat-icon">🛡️</span><div><p>Insurance Covered</p><h2>936</h2></div></div>
          </section>

          <section class="admin-panel worker-controls">
            <div class="worker-search">
              <input id="worker-search" type="text" placeholder="Search worker by name..." />
            </div>
            <div class="worker-filter">
              <select id="worker-service-filter">
                <option value="all">All Services</option>
                <option value="Electrician">Electrician</option>
                <option value="Plumber">Plumber</option>
                <option value="Carpenter">Carpenter</option>
                <option value="Cleaner">Cleaner</option>
                <option value="House Help">House Help</option>
              </select>
            </div>
          </section>

          <section class="admin-panel">
            <div class="panel-header">
              <div><h2>Worker List</h2><p>Registered workers on Sahkaar Seva</p></div>
              <span class="notification-count">${workers.length}</span>
            </div>

            <div class="worker-table-wrapper">
              <table class="worker-table">
                <thead><tr><th>Name</th><th>Service</th><th>Experience</th><th>Location</th><th>Status</th><th>Welfare</th><th>Insurance</th><th>Action</th></tr></thead>
                <tbody id="worker-table-body">${renderWorkers(workers)}</tbody>
              </table>
            </div>
          </section>
        </div>

        <!-- CUSTOMERS -->
        <div id="admin-customers-view" style="display:none">
          <header class="admin-header">
            <div>
              <p class="admin-eyebrow">CUSTOMER MANAGEMENT</p>
              <h1>Customers</h1>
              <p>Manage registered customers and their bookings.</p>
            </div>
            <div class="admin-profile">
              <div class="admin-avatar">A</div>
              <div><strong>Administrator</strong><span>Platform Admin</span></div>
            </div>
          </header>

          <section class="admin-stats">
            <div class="admin-stat-card"><span class="stat-icon">👥</span><div><p>Total Customers</p><h2>3,560</h2></div></div>
            <div class="admin-stat-card"><span class="stat-icon">✓</span><div><p>Active Customers</p><h2>3,214</h2></div></div>
            <div class="admin-stat-card"><span class="stat-icon">📋</span><div><p>Total Bookings</p><h2>12,480</h2></div></div>
            <div class="admin-stat-card"><span class="stat-icon">⭐</span><div><p>Returning Customers</p><h2>1,846</h2></div></div>
          </section>

          <section class="admin-panel worker-controls">
            <div class="worker-search">
              <input id="customer-search" type="text" placeholder="Search customer by name..." />
            </div>
          </section>

          <section class="admin-panel">
            <div class="panel-header">
              <div><h2>Customer List</h2><p>Registered customers on Sahkaar Seva</p></div>
              <span class="notification-count">${customers.length}</span>
            </div>
            <div class="worker-table-wrapper">
              <table class="worker-table">
                <thead><tr><th>Name</th><th>Phone</th><th>Location</th><th>Bookings</th><th>Status</th><th>Action</th></tr></thead>
                <tbody id="customer-table-body">${renderCustomers(customers)}</tbody>
              </table>
            </div>
          </section>
        </div>

        <!-- SERVICES -->
        <div id="admin-services-view" class="admin-generic-view" style="display:none">
          ${renderServicesView()}
        </div>

        <!-- BOOKINGS -->
        <div id="admin-bookings-view" class="admin-generic-view" style="display:none">
          ${renderBookingsView()}
        </div>

        <!-- VERIFICATION -->
        <div id="admin-verification-view" class="admin-generic-view" style="display:none">
          ${renderVerificationView()}
        </div>

        <!-- COMPLAINTS -->
        <div id="admin-complaints-view" class="admin-generic-view" style="display:none">
          ${renderComplaintsView()}
        </div>

        <!-- PAYMENTS -->
        <div id="admin-payments-view" class="admin-generic-view" style="display:none">
          ${renderPaymentsView()}
        </div>

        <!-- ANALYTICS -->
        <div id="admin-analytics-view" class="admin-generic-view" style="display:none">
          ${renderAnalyticsView()}
        </div>

      </main>
    </div>
  `
}

function renderWorkers(list: Worker[]): string {
  return list.map(worker => `
    <tr>
      <td><strong>${worker.name}</strong></td>
      <td>${worker.service}</td>
      <td>${worker.experience}</td>
      <td>${worker.location}</td>
      <td><span class="worker-status-text ${statusClass(worker.status)}">${worker.status}</span></td>
      <td><span class="worker-benefit welfare-${statusClass(worker.welfare)}">${worker.welfare}</span></td>
      <td><span class="worker-benefit insurance-${statusClass(worker.insurance)}">${worker.insurance}</span></td>
      <td><button class="worker-view-btn" data-worker="${worker.name}">View</button></td>
    </tr>
  `).join("")
}

function renderCustomers(list: Customer[]): string {
  return list.map(customer => `
    <tr>
      <td><strong>${customer.name}</strong></td>
      <td>${customer.phone}</td>
      <td>${customer.location}</td>
      <td>${customer.bookings}</td>
      <td><span class="worker-status-text ${customer.status === "Active" ? "verified" : "pending"}">${customer.status}</span></td>
      <td><button class="customer-view-btn" data-customer="${customer.name}">View</button></td>
    </tr>
  `).join("")
}

function renderServicesView(): string {
  const services = [
    ["Electrician", "286", "₹850", "Active"],
    ["Plumber", "241", "₹700", "Active"],
    ["Carpenter", "176", "₹1,100", "Active"],
    ["Cleaner", "154", "₹500", "Active"],
    ["House Help", "132", "₹450", "Active"],
    ["Gardener", "98", "₹600", "Active"]
  ]

  return `
    <header class="admin-header">
      <div><p class="admin-eyebrow">SERVICE MANAGEMENT</p><h1>Services</h1><p>Manage services available on Sahkaar Seva.</p></div>
    </header>

    <section class="admin-stats">
      <div class="admin-stat-card"><span class="stat-icon">🛠️</span><div><p>Total Services</p><h2>6</h2></div></div>
      <div class="admin-stat-card"><span class="stat-icon">📋</span><div><p>Active Requests</p><h2>1,087</h2></div></div>
      <div class="admin-stat-card"><span class="stat-icon">⭐</span><div><p>Top Service</p><h2>Electrician</h2></div></div>
      <div class="admin-stat-card"><span class="stat-icon">₹</span><div><p>Avg. Service Value</p><h2>₹700</h2></div></div>
    </section>

    <section class="admin-panel">
      <div class="panel-header"><div><h2>Available Services</h2><p>Current service catalogue</p></div></div>
      <div class="worker-table-wrapper">
        <table class="worker-table">
          <thead><tr><th>Service</th><th>Requests</th><th>Average Price</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${services.map(service => `
              <tr>
                <td><strong>${service[0]}</strong></td><td>${service[1]}</td><td>${service[2]}</td>
                <td><span class="worker-status-text verified">${service[3]}</span></td>
                <td><button class="service-view-btn" data-service="${service[0]}">View</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `
}

function renderBookingsView(): string {
  return `
    <header class="admin-header">
      <div><p class="admin-eyebrow">BOOKING MANAGEMENT</p><h1>Bookings</h1><p>Track and manage service bookings.</p></div>
    </header>

    <section class="admin-panel worker-controls">
      <div class="worker-search"><input id="booking-search" type="text" placeholder="Search booking, customer or worker..." /></div>
      <div class="worker-filter">
        <select id="booking-status-filter">
          <option value="all">All Status</option>
          <option value="Completed">Completed</option>
          <option value="Ongoing">Ongoing</option>
          <option value="Pending">Pending</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>
    </section>

    <section class="admin-panel">
      <div class="panel-header"><div><h2>All Bookings</h2><p>Current service bookings</p></div><span class="notification-count">${bookings.length}</span></div>
      <div class="worker-table-wrapper">
        <table class="worker-table">
          <thead><tr><th>Booking ID</th><th>Customer</th><th>Service</th><th>Worker</th><th>Date</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
          <tbody id="booking-table-body">${renderBookings(bookings)}</tbody>
        </table>
      </div>
    </section>
  `
}

function renderBookings(list: Booking[]): string {
  return list.map(booking => `
    <tr>
      <td><strong>${booking.id}</strong></td>
      <td>${booking.customer}</td>
      <td>${booking.service}</td>
      <td>${booking.worker}</td>
      <td>${booking.date}</td>
      <td>${booking.amount}</td>
      <td><span class="worker-status-text ${statusClass(booking.status)}">${booking.status}</span></td>
      <td><button class="booking-view-btn" data-booking="${booking.id}">View</button></td>
    </tr>
  `).join("")
}

function renderVerificationView(): string {
  return `
    <header class="admin-header">
      <div><p class="admin-eyebrow">WORKER VERIFICATION</p><h1>Verification</h1><p>Review worker verification requests.</p></div>
    </header>

    <section class="admin-stats">
      <div class="admin-stat-card"><span class="stat-icon">⏳</span><div><p>Pending</p><h2>66</h2></div></div>
      <div class="admin-stat-card"><span class="stat-icon">✓</span><div><p>Approved</p><h2>1,182</h2></div></div>
      <div class="admin-stat-card"><span class="stat-icon">✕</span><div><p>Rejected</p><h2>24</h2></div></div>
    </section>

    <section class="admin-panel">
      <div class="panel-header"><div><h2>Verification Requests</h2><p>Review and update worker applications</p></div></div>
      <div class="worker-table-wrapper">
        <table class="worker-table">
          <thead><tr><th>Name</th><th>Service</th><th>Experience</th><th>Submitted</th><th>Status</th><th>Action</th></tr></thead>
          <tbody id="verification-table-body">${renderVerificationRequests()}</tbody>
        </table>
      </div>
    </section>
  `
}

function renderVerificationRequests(): string {
  return verificationRequests.map(request => `
    <tr>
      <td><strong>${request.name}</strong></td>
      <td>${request.service}</td>
      <td>${request.experience}</td>
      <td>${request.submitted}</td>
      <td><span class="worker-status-text ${statusClass(request.status)}">${request.status}</span></td>
      <td>
        <button class="verification-view-btn" data-verification="${request.name}">View</button>
        ${request.status === "Pending"
          ? `<button class="verification-approve-btn" data-verification="${request.name}">Approve</button>
             <button class="verification-reject-btn" data-verification="${request.name}">Reject</button>`
          : ""}
      </td>
    </tr>
  `).join("")
}

function renderComplaintsView(): string {
  return `
    <header class="admin-header">
      <div><p class="admin-eyebrow">COMPLAINT MANAGEMENT</p><h1>Complaints</h1><p>Review customer complaints and resolve issues.</p></div>
    </header>

    <section class="admin-stats">
      <div class="admin-stat-card"><span class="stat-icon">⚠️</span><div><p>Total Complaints</p><h2>38</h2></div></div>
      <div class="admin-stat-card"><span class="stat-icon">⏳</span><div><p>Pending</p><h2>12</h2></div></div>
      <div class="admin-stat-card"><span class="stat-icon">✓</span><div><p>Resolved</p><h2>26</h2></div></div>
    </section>

    <section class="admin-panel">
      <div class="panel-header"><div><h2>Complaint List</h2><p>Customer issues requiring attention</p></div></div>
      <div class="worker-table-wrapper">
        <table class="worker-table">
          <thead><tr><th>ID</th><th>Customer</th><th>Issue</th><th>Date</th><th>Status</th><th>Action</th></tr></thead>
          <tbody id="complaint-table-body">${renderComplaints()}</tbody>
        </table>
      </div>
    </section>
  `
}

function renderComplaints(): string {
  return complaints.map(complaint => `
    <tr>
      <td><strong>${complaint.id}</strong></td>
      <td>${complaint.customer}</td>
      <td>${complaint.issue}</td>
      <td>${complaint.date}</td>
      <td><span class="worker-status-text ${complaint.status === "Resolved" ? "verified" : "pending"}">${complaint.status}</span></td>
      <td>
        <button class="complaint-view-btn" data-complaint="${complaint.id}">View</button>
        ${complaint.status === "Pending" ? `<button class="complaint-resolve-btn" data-complaint="${complaint.id}">Resolve</button>` : ""}
      </td>
    </tr>
  `).join("")
}

function renderPaymentsView(): string {
  return `
    <header class="admin-header">
      <div><p class="admin-eyebrow">PAYMENT MANAGEMENT</p><h1>Payments</h1><p>View payment records and transaction status.</p></div>
    </header>

    <section class="admin-stats">
      <div class="admin-stat-card"><span class="stat-icon">💳</span><div><p>Total Transactions</p><h2>8,426</h2></div></div>
      <div class="admin-stat-card"><span class="stat-icon">₹</span><div><p>Total Collected</p><h2>₹24.6L</h2></div></div>
      <div class="admin-stat-card"><span class="stat-icon">✓</span><div><p>Successful</p><h2>8,102</h2></div></div>
      <div class="admin-stat-card"><span class="stat-icon">⏳</span><div><p>Pending</p><h2>324</h2></div></div>
    </section>

    <section class="admin-panel">
      <div class="panel-header"><div><h2>Payment Records</h2><p>Recent transactions</p></div></div>
      <div class="worker-table-wrapper">
        <table class="worker-table">
          <thead><tr><th>Transaction</th><th>Booking</th><th>Customer</th><th>Amount</th><th>Date</th><th>Method</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>${renderPayments()}</tbody>
        </table>
      </div>
    </section>
  `
}

function renderPayments(): string {
  return payments.map(payment => `
    <tr>
      <td><strong>${payment.id}</strong></td>
      <td>${payment.booking}</td>
      <td>${payment.customer}</td>
      <td>${payment.amount}</td>
      <td>${payment.date}</td>
      <td>${payment.method}</td>
      <td><span class="worker-status-text ${payment.status === "Paid" ? "verified" : payment.status === "Pending" ? "pending" : "warning"}">${payment.status}</span></td>
      <td><button class="payment-view-btn" data-payment="${payment.id}">View</button></td>
    </tr>
  `).join("")
}

function renderAnalyticsView(): string {
  return `
    <header class="admin-header">
      <div><p class="admin-eyebrow">PLATFORM ANALYTICS</p><h1>Analytics</h1><p>Overview of Sahkaar Seva activity and performance.</p></div>
    </header>

    <section class="admin-stats">
      <div class="admin-stat-card"><span class="stat-icon">📋</span><div><p>Bookings This Month</p><h2>4,286</h2><small>+15% vs last month</small></div></div>
      <div class="admin-stat-card"><span class="stat-icon">₹</span><div><p>Revenue This Month</p><h2>₹8.4L</h2><small>+18% vs last month</small></div></div>
      <div class="admin-stat-card"><span class="stat-icon">👥</span><div><p>New Customers</p><h2>612</h2><small>+11% this month</small></div></div>
      <div class="admin-stat-card"><span class="stat-icon">⭐</span><div><p>Completion Rate</p><h2>92%</h2><small>Across all services</small></div></div>
    </section>

    <section class="admin-panel analytics-panel">
      <div class="panel-header"><div><h2>Bookings by Service</h2><p>Monthly service demand</p></div></div>
      <div class="service-bars">
        ${[
          ["Electrician", 85],
          ["Plumber", 72],
          ["Cleaner", 64],
          ["Carpenter", 52],
          ["House Help", 45]
        ].map(([name, value]) => `
          <div class="service-bar">
            <span>${name}</span>
            <div class="bar"><div style="width:${value}%"></div></div>
            <strong>${value}%</strong>
          </div>
        `).join("")}
      </div>
    </section>

    <section class="admin-content-grid">
      <div class="admin-panel">
        <div class="panel-header"><div><h2>Platform Summary</h2><p>Current operational snapshot</p></div></div>
        <div class="analytics-summary-list">
          <p><strong>Worker verification:</strong> 94.7% verified</p>
          <p><strong>Booking completion:</strong> 92%</p>
          <p><strong>Customer retention:</strong> 68%</p>
          <p><strong>Insurance coverage:</strong> 75%</p>
        </div>
      </div>
      <div class="admin-panel">
        <div class="panel-header"><div><h2>Top Service</h2><p>Highest demand this month</p></div></div>
        <h1>Electrician</h1>
        <p>Leading service category with 85% demand index.</p>
      </div>
    </section>
  `
}

function setupWorkerControls(): void {
  const searchInput = document.querySelector<HTMLInputElement>("#worker-search")
  const serviceFilter = document.querySelector<HTMLSelectElement>("#worker-service-filter")
  const tableBody = document.querySelector<HTMLTableSectionElement>("#worker-table-body")

  if (!searchInput || !serviceFilter || !tableBody) return

  const filterWorkers = (): void => {
    const search = searchInput.value.toLowerCase().trim()
    const service = serviceFilter.value

    const filtered = workers.filter(worker => {
      const matchesSearch = worker.name.toLowerCase().includes(search)
      const matchesService = service === "all" || worker.service === service
      return matchesSearch && matchesService
    })

    tableBody.innerHTML = renderWorkers(filtered)
  }

  searchInput.oninput = filterWorkers
  serviceFilter.onchange = filterWorkers
}

function setupCustomerControls(): void {
  const searchInput = document.querySelector<HTMLInputElement>("#customer-search")
  const tableBody = document.querySelector<HTMLTableSectionElement>("#customer-table-body")

  if (!searchInput || !tableBody) return

  searchInput.oninput = (): void => {
    const search = searchInput.value.toLowerCase().trim()

    const filtered = customers.filter(customer =>
      customer.name.toLowerCase().includes(search) ||
      customer.location.toLowerCase().includes(search) ||
      customer.phone.includes(search)
    )

    tableBody.innerHTML = renderCustomers(filtered)
  }
}

function showCustomer(customer: Customer): void {
  detailModal(
    customer.name,
    `
      <div class="worker-detail-grid">
        <div class="worker-detail-card"><span>Phone</span><strong>${customer.phone}</strong></div>
        <div class="worker-detail-card"><span>Location</span><strong>${customer.location}</strong></div>
        <div class="worker-detail-card"><span>Total Bookings</span><strong>${customer.bookings}</strong></div>
        <div class="worker-detail-card"><span>Status</span><strong>${customer.status}</strong></div>
      </div>
    `
  )
}

function setupActionButtons(): void {
  document.querySelectorAll<HTMLButtonElement>(".worker-view-btn").forEach(button => {
    button.onclick = (): void => {
      const worker = workers.find(item => item.name === button.dataset.worker)
      if (!worker) return
      window.open(
        `/admin/worker?data=${encodeURIComponent(JSON.stringify(worker))}`,
        "_blank"
      )
    }
  })

  document.querySelectorAll<HTMLButtonElement>(".customer-view-btn").forEach(button => {
    button.onclick = (): void => {
      const customer = customers.find(item => item.name === button.dataset.customer)
      if (!customer) return
      showCustomer(customer)
    }
  })

  document.querySelectorAll<HTMLButtonElement>(".service-view-btn").forEach(button => {
    button.onclick = (): void => {
      const name = button.dataset.service || "Service"
      detailModal(
        name,
        `<p><strong>Service:</strong> ${name}</p><p>This service is active and available for customer bookings.</p>`
      )
    }
  })

  document.querySelectorAll<HTMLButtonElement>(".booking-view-btn").forEach(button => {
    button.onclick = (): void => {
      const booking = bookings.find(item => item.id === button.dataset.booking)
      if (!booking) return
      detailModal(
        `Booking ${booking.id}`,
        `
          <div class="worker-detail-grid">
            <div class="worker-detail-card"><span>Customer</span><strong>${booking.customer}</strong></div>
            <div class="worker-detail-card"><span>Service</span><strong>${booking.service}</strong></div>
            <div class="worker-detail-card"><span>Worker</span><strong>${booking.worker}</strong></div>
            <div class="worker-detail-card"><span>Date</span><strong>${booking.date}</strong></div>
            <div class="worker-detail-card"><span>Amount</span><strong>${booking.amount}</strong></div>
            <div class="worker-detail-card"><span>Status</span><strong>${booking.status}</strong></div>
          </div>
        `
      )
    }
  })

  document.querySelectorAll<HTMLButtonElement>(".verification-view-btn").forEach(button => {
    button.onclick = (): void => {
      const request = verificationRequests.find(item => item.name === button.dataset.verification)
      if (!request) return
      detailModal(
        `Verification — ${request.name}`,
        `<p><strong>Service:</strong> ${request.service}</p><p><strong>Experience:</strong> ${request.experience}</p><p><strong>Submitted:</strong> ${request.submitted}</p><p><strong>Status:</strong> ${request.status}</p>`
      )
    }
  })

  document.querySelectorAll<HTMLButtonElement>(".verification-approve-btn").forEach(button => {
    button.onclick = (): void => {
      const request = verificationRequests.find(item => item.name === button.dataset.verification)
      if (!request) return
      request.status = "Approved"
      const body = document.querySelector("#verification-table-body")
      if (body) body.innerHTML = renderVerificationRequests()
      setupActionButtons()
      alert(`${request.name} has been approved.`)
    }
  })

  document.querySelectorAll<HTMLButtonElement>(".verification-reject-btn").forEach(button => {
    button.onclick = (): void => {
      const request = verificationRequests.find(item => item.name === button.dataset.verification)
      if (!request) return
      request.status = "Rejected"
      const body = document.querySelector("#verification-table-body")
      if (body) body.innerHTML = renderVerificationRequests()
      setupActionButtons()
      alert(`${request.name} has been rejected.`)
    }
  })

  document.querySelectorAll<HTMLButtonElement>(".complaint-view-btn").forEach(button => {
    button.onclick = (): void => {
      const complaint = complaints.find(item => item.id === button.dataset.complaint)
      if (!complaint) return
      detailModal(
        `Complaint ${complaint.id}`,
        `<p><strong>Customer:</strong> ${complaint.customer}</p><p><strong>Issue:</strong> ${complaint.issue}</p><p><strong>Date:</strong> ${complaint.date}</p><p><strong>Status:</strong> ${complaint.status}</p>`
      )
    }
  })

  document.querySelectorAll<HTMLButtonElement>(".complaint-resolve-btn").forEach(button => {
    button.onclick = (): void => {
      const complaint = complaints.find(item => item.id === button.dataset.complaint)
      if (!complaint) return
      complaint.status = "Resolved"
      const body = document.querySelector("#complaint-table-body")
      if (body) body.innerHTML = renderComplaints()
      setupActionButtons()
      alert(`${complaint.id} has been marked as resolved.`)
    }
  })

  document.querySelectorAll<HTMLButtonElement>(".payment-view-btn").forEach(button => {
    button.onclick = (): void => {
      const payment = payments.find(item => item.id === button.dataset.payment)
      if (!payment) return
      detailModal(
        `Transaction ${payment.id}`,
        `<p><strong>Booking:</strong> ${payment.booking}</p><p><strong>Customer:</strong> ${payment.customer}</p><p><strong>Amount:</strong> ${payment.amount}</p><p><strong>Method:</strong> ${payment.method}</p><p><strong>Date:</strong> ${payment.date}</p><p><strong>Status:</strong> ${payment.status}</p>`
      )
    }
  })
}

function setupBookingControls(): void {
  const search = document.querySelector<HTMLInputElement>("#booking-search")
  const filter = document.querySelector<HTMLSelectElement>("#booking-status-filter")
  const body = document.querySelector<HTMLTableSectionElement>("#booking-table-body")

  if (!search || !filter || !body) return

  const update = (): void => {
    const term = search.value.toLowerCase().trim()
    const selected = filter.value

    const filtered = bookings.filter(booking => {
      const text = `${booking.id} ${booking.customer} ${booking.worker} ${booking.service}`.toLowerCase()
      return text.includes(term) && (selected === "all" || booking.status === selected)
    })

    body.innerHTML = renderBookings(filtered)
    setupActionButtons()
  }

  search.oninput = update
  filter.onchange = update
}

function showView(viewId: string): void {
  const viewIds = [
    "admin-dashboard-view",
    "admin-workers-view",
    "admin-customers-view",
    "admin-services-view",
    "admin-bookings-view",
    "admin-verification-view",
    "admin-complaints-view",
    "admin-payments-view",
    "admin-analytics-view"
  ]

  viewIds.forEach(id => {
    const element = document.querySelector<HTMLElement>(`#${id}`)
    if (element) element.style.display = id === viewId ? "block" : "none"
  })
}

export function setupAdminDashboard(): void {
  const navItems = document.querySelectorAll<HTMLButtonElement>(".admin-nav-item")

  const viewMap: Record<string, string> = {
    "Dashboard": "admin-dashboard-view",
    "Workers": "admin-workers-view",
    "Customers": "admin-customers-view",
    "Services": "admin-services-view",
    "Bookings": "admin-bookings-view",
    "Verification": "admin-verification-view",
    "Complaints": "admin-complaints-view",
    "Payments": "admin-payments-view",
    "Analytics": "admin-analytics-view"
  }

  navItems.forEach(button => {
    button.onclick = (): void => {
      navItems.forEach(item => item.classList.remove("active"))
      button.classList.add("active")

      const text = button.textContent?.replace(/[^\w\s]/g, "").trim() || ""

      const matchedKey = Object.keys(viewMap).find(key => text.includes(key))
      if (!matchedKey) return

      showView(viewMap[matchedKey])

      if (matchedKey === "Workers") setupWorkerControls()
      if (matchedKey === "Customers") setupCustomerControls()
      if (matchedKey === "Bookings") setupBookingControls()

      setupActionButtons()
    }
  })

  document.querySelector<HTMLButtonElement>(".view-all-btn")?.addEventListener("click", () => {
    const bookingButton = [...navItems].find(button =>
      button.textContent?.includes("Bookings")
    )
    bookingButton?.click()
  })

  document.querySelectorAll<HTMLButtonElement>(".verify-btn").forEach(button => {
    button.onclick = (): void => {
      const name = button.dataset.verification || button.closest(".verification-item")?.querySelector("strong")?.textContent?.trim()
      const request = verificationRequests.find(item => item.name === name)
      if (!request) return
      detailModal(
        `Verification — ${request.name}`,
        `<p><strong>Service:</strong> ${request.service}</p><p><strong>Experience:</strong> ${request.experience}</p><p><strong>Submitted:</strong> ${request.submitted}</p><p><strong>Status:</strong> ${request.status}</p>`
      )
    }
  })

  document.querySelector<HTMLButtonElement>(".admin-logout")?.addEventListener("click", () => {
    if (confirm("Are you sure you want to logout from the Admin Panel?")) {
      window.location.href = "/"
    }
  })

  setupActionButtons()

  const customerParam = new URLSearchParams(window.location.search).get("customer")
  if (customerParam) {
    const customer = customers.find(item => item.name === customerParam)
    if (customer) showCustomer(customer)
  }
}
