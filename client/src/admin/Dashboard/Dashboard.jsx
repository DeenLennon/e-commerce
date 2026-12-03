// import {
//   FiBox,
//   FiShoppingCart,
//   FiUsers,
//   FiDollarSign,
//   FiArrowUp,
//   FiArrowDown,
//   FiMoreVertical,
// } from "react-icons/fi";
// import { useEffect, useState } from "react";

// import { getDashboardStats, getRecentAdminOrders } from "../../services/adminService";

// import "./Dashboard.scss";

// const Dashboard = () => {

//   const [dashboard, setDashboard] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [recentOrders, setRecentOrders] = useState([]);

//   useEffect(() => {
//     const loadDashboard = async () => {
//       try {
//         setLoading(true);

//         const response = await getDashboardStats();

//         if (response.success) {
//           setDashboard(response);
//         } else {
//           setError(
//             response.message || "Failed to load dashboard"
//           );
//         }
//       } catch (error) {
//         console.error("Dashboard error:", error);

//         setError(
//           error.response?.data?.message ||
//           "Failed to load dashboard"
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadDashboard();
//   }, []);



//   useEffect(() => {
//     const loadRecentOrders = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await getRecentAdminOrders(5);

//         if (response.success) {
//           setRecentOrders(response.orders || []);
//         } else {
//           setError(
//             response.message || "Failed to load recent orders."
//           );
//         }
//       } catch (error) {
//         console.error("Recent orders error:", error);

//         setError(
//           error.response?.data?.message ||
//           "Unable to load recent orders."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadRecentOrders();
//   }, []);



//   return (
//     <div className="dashboard">

//       {/* =====================================================
//           PAGE HEADER
//       ===================================================== */}
//       <div className="dashboard-header">
//         <div>
//           <h1>Dashboard</h1>

//           <p>
//             Welcome back. Here's what's happening
//             with your store today.
//           </p>
//         </div>

//         <button className="dashboard-period">
//           This Month
//         </button>
//       </div>

//       {/* =====================================================
//           STATISTICS
//       ===================================================== */}
//       <div className="dashboard-stats">

//         <div className="stat-card">
//           <div className="stat-card-top">
//             <div className="stat-icon">
//               <FiDollarSign />
//             </div>

//             <span className="stat-menu">
//               <FiMoreVertical />
//             </span>
//           </div>

//           <div className="stat-content">
//             <span className="stat-label">
//               Total Revenue
//             </span>

//             <h2>
//               ₦{Number(dashboard?.stats?.totalRevenue || 0).toLocaleString()}
//             </h2>

//             <div className="stat-change positive">
//               <FiArrowUp />
//               <span>0%</span>
//               <small>
//                 vs last month
//               </small>
//             </div>
//           </div>
//         </div>

//         <div className="stat-card">
//           <div className="stat-card-top">
//             <div className="stat-icon">
//               <FiShoppingCart />
//             </div>

//             <span className="stat-menu">
//               <FiMoreVertical />
//             </span>
//           </div>

//           <div className="stat-content">
//             <span className="stat-label">
//               Total Orders
//             </span>

//             <h2>
//               {dashboard?.stats?.totalOrders || 0}
//             </h2>

//             <div className="stat-change positive">
//               <FiArrowUp />
//               <span>0%</span>
//               <small>
//                 vs last month
//               </small>
//             </div>
//           </div>
//         </div>

//         <div className="stat-card">
//           <div className="stat-card-top">
//             <div className="stat-icon">
//               <FiUsers />
//             </div>

//             <span className="stat-menu">
//               <FiMoreVertical />
//             </span>
//           </div>

//           <div className="stat-content">
//             <span className="stat-label">
//               Customers
//             </span>

//             <h2>
//               {dashboard?.stats?.totalCustomers || 0}
//             </h2>

//             <div className="stat-change positive">
//               <FiArrowUp />
//               <span>0%</span>
//               <small>
//                 vs last month
//               </small>
//             </div>
//           </div>
//         </div>

//         <div className="stat-card">
//           <div className="stat-card-top">
//             <div className="stat-icon">
//               <FiBox />
//             </div>

//             <span className="stat-menu">
//               <FiMoreVertical />
//             </span>
//           </div>

//           <div className="stat-content">
//             <span className="stat-label">
//               Products
//             </span>

//             <h2>
//               {dashboard?.stats?.totalProducts || 0}
//             </h2>

//             <div className="stat-change neutral">
//               <span>—</span>
//               <small>
//                 Current inventory
//               </small>
//             </div>
//           </div>
//         </div>

//       </div>

//       {/* =====================================================
//           MAIN DASHBOARD GRID
//       ===================================================== */}
//       <div className="dashboard-grid">

//         {/* ===================================================
//             SALES OVERVIEW
//         =================================================== */}
//         <section className="dashboard-card sales-card">

//           <div className="card-header">
//             <div>
//               <h2>
//                 Sales Overview
//               </h2>

//               <p>
//                 Revenue performance
//               </p>
//             </div>

//             <button className="card-filter">
//               Monthly
//             </button>
//           </div>

//           <div className="sales-placeholder">

//             <div className="sales-y-axis">
//               <span>₦100k</span>
//               <span>₦75k</span>
//               <span>₦50k</span>
//               <span>₦25k</span>
//               <span>₦0</span>
//             </div>

//             <div className="sales-chart">

//               <div className="chart-grid">
//                 <span />
//                 <span />
//                 <span />
//                 <span />
//                 <span />
//               </div>

//               <div className="chart-empty">
//                 <FiDollarSign />

//                 <span>
//                   No sales data available
//                 </span>
//               </div>

//               <div className="chart-months">
//                 <span>Jan</span>
//                 <span>Feb</span>
//                 <span>Mar</span>
//                 <span>Apr</span>
//                 <span>May</span>
//                 <span>Jun</span>
//                 <span>Jul</span>
//                 <span>Aug</span>
//                 <span>Sep</span>
//                 <span>Oct</span>
//                 <span>Nov</span>
//                 <span>Dec</span>
//               </div>

//             </div>

//           </div>

//         </section>

//         {/* ===================================================
//             ORDER SUMMARY
//         =================================================== */}
//         <section className="dashboard-card order-summary-card">

//           <div className="card-header">
//             <div>
//               <h2>
//                 Order Summary
//               </h2>

//               <p>
//                 Current order status
//               </p>
//             </div>

//             <button className="view-link">
//               View all
//             </button>
//           </div>

//           <div className="order-summary">

//             <div className="order-summary-item">
//               <div className="order-summary-info">
//                 <span className="summary-dot pending" />
//                 <span>Pending</span>
//               </div>

//               <strong>
//                 {dashboard?.orders?.pending || 0}
//               </strong>
//             </div>

//             <div className="order-summary-item">
//               <div className="order-summary-info">
//                 <span className="summary-dot processing" />
//                 <span>Processing</span>
//               </div>

//               <strong>
//                 {dashboard?.orders?.processing || 0}
//               </strong>
//             </div>

//             <div className="order-summary-item">
//               <div className="order-summary-info">
//                 <span className="summary-dot shipped" />
//                 <span>Shipped</span>
//               </div>

//               <strong>
//                 {dashboard?.orders?.shipped || 0}
//               </strong>
//             </div>

//             <div className="order-summary-item">
//               <div className="order-summary-info">
//                 <span className="summary-dot completed" />
//                 <span>Completed</span>
//               </div>

//               <strong>
//                 {dashboard?.orders?.completed || 0}
//               </strong>
//             </div>

//             <div className="order-summary-item">
//               <div className="order-summary-info">
//                 <span className="summary-dot cancelled" />
//                 <span>Cancelled</span>
//               </div>

//               <strong>
//                 {dashboard?.orders?.cancelled || 0}
//               </strong>
//             </div>

//           </div>

//         </section>

//       </div>

//       {/* =====================================================
//           RECENT PRODUCTS
//       ===================================================== */}
//       <section className="dashboard-card recent-products-card">

//         <div className="card-header">

//           <div>
//             <h2>
//               Recent Products
//             </h2>

//             <p>
//               Recently added products
//             </p>
//           </div>

//           <a
//             href="/admin/products"
//             className="view-link"
//           >
//             View all
//           </a>

//         </div>

//         {dashboard?.recentProducts?.length > 0 ? (
//           <div className="recent-products-list">
//             {dashboard.recentProducts.map((product) => (
//               <div
//                 className="recent-product-item"
//                 key={product.id}
//               >
//                 <div className="recent-product-info">
//                   <strong>{product.name}</strong>

//                   <span>
//                     {product.category_name || "Uncategorized"}
//                   </span>
//                 </div>

//                 <div className="recent-product-meta">
//                   <strong>
//                     ₦{Number(product.price || 0).toLocaleString()}
//                   </strong>

//                   <span>
//                     Stock: {product.stock_quantity}
//                   </span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="empty-dashboard">
//             <FiBox />

//             <h3>
//               No products yet
//             </h3>

//             <p>
//               Your recently added products
//               will appear here.
//             </p>

//             <a
//               href="/admin/products/create"
//               className="dashboard-action"
//             >
//               Add Product
//             </a>
//           </div>
//         )}

//       </section>


//       {/* RECENT ORDERS */}
//       <section className="dashboard-card recent-orders-card">
//         <div className="card-header">
//           <div>
//             <h2>Recent Orders</h2>
//             <p>Latest customer orders</p>
//           </div>

//           <a href="/admin/orders" className="view-link">
//             View all
//           </a>
//         </div>

//         {loading ? (
//           <div className="empty-dashboard">
//             <p>Loading recent orders...</p>
//           </div>
//         ) : error ? (
//           <div className="empty-dashboard">
//             <FiShoppingCart />
//             <h3>Unable to load orders</h3>
//             <p>{error}</p>
//           </div>
//         ) : recentOrders.length > 0 ? (
//           <div className="recent-orders-list">
//             {recentOrders.map((order) => {
//               const status =
//                 order.order_status || order.status || "pending";

//               const customerName =
//                 [
//                   order.shipping_first_name || order.first_name,
//                   order.shipping_last_name || order.last_name,
//                 ]
//                   .filter(Boolean)
//                   .join(" ") || "Customer";

//               return (
//                 <div className="recent-order-item" key={order.id}>
//                   <div className="recent-order-info">
//                     <strong>
//                       {order.order_number || `Order #${order.id}`}
//                     </strong>

//                     <span>{customerName}</span>

//                     <small>
//                       {order.created_at
//                         ? new Date(order.created_at).toLocaleString(
//                           "en-NG",
//                           {
//                             dateStyle: "medium",
//                             timeStyle: "short",
//                           }
//                         )
//                         : "Date unavailable"}
//                     </small>
//                   </div>

//                   <div className="recent-order-meta">
//                     <strong>
//                       ₦
//                       {Number(order.total_amount || 0).toLocaleString(
//                         "en-NG"
//                       )}
//                     </strong>

//                     <span
//                       className={`order-status-badge ${status.toLowerCase()}`}
//                     >
//                       {status.charAt(0).toUpperCase() +
//                         status.slice(1)}
//                     </span>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         ) : (
//           <div className="empty-dashboard">
//             <FiShoppingCart />

//             <h3>No orders yet</h3>

//             <p>
//               Customer orders will appear here when they are placed.
//             </p>
//           </div>
//         )}
//       </section>



//     </div>
//   );
// };

// export default Dashboard;


import {
  FiBox,
  FiShoppingCart,
  FiUsers,
  FiDollarSign,
  FiArrowUp,
  FiArrowDown,
  FiMoreVertical,
  FiMapPin,
  FiAward,
  FiCreditCard,
} from "react-icons/fi";

import { useEffect, useMemo, useState } from "react";

import {
  getDashboardStats,
  getRecentAdminOrders,
} from "../../services/adminService";

import "./Dashboard.scss";

const formatCurrency = (value) =>
  `₦${Number(value || 0).toLocaleString("en-NG", {
    maximumFractionDigits: 0,
  })}`;

const formatNumber = (value) =>
  Number(value || 0).toLocaleString("en-NG");

const getLast12Months = () => {
  const months = [];
  const now = new Date();

  for (let i = 11; i >= 0; i--) {
    const date = new Date(
      now.getFullYear(),
      now.getMonth() - i,
      1
    );

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");

    months.push({
      key: `${year}-${month}`,
      label: date.toLocaleDateString("en-NG", {
        month: "short",
      }),
      revenue: 0,
      orders: 0,
    });
  }

  return months;
};

const Dashboard = () => {
  const [dashboard, setDashboard] = useState(null);

  const [dashboardLoading, setDashboardLoading] = useState(true);
  const [ordersLoading, setOrdersLoading] = useState(true);

  const [dashboardError, setDashboardError] = useState("");
  const [ordersError, setOrdersError] = useState("");

  const [recentOrders, setRecentOrders] = useState([]);

  // --------------------------------------------------------
  // Load dashboard analytics
  // --------------------------------------------------------
  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setDashboardLoading(true);
        setDashboardError("");

        const response = await getDashboardStats();

        if (response.success) {
          setDashboard(response);
        } else {
          setDashboardError(
            response.message || "Failed to load dashboard."
          );
        }
      } catch (error) {
        console.error("Dashboard error:", error);

        setDashboardError(
          error.response?.data?.message ||
          "Failed to load dashboard."
        );
      } finally {
        setDashboardLoading(false);
      }
    };

    loadDashboard();
  }, []);

  // --------------------------------------------------------
  // Load recent orders independently
  // --------------------------------------------------------
  useEffect(() => {
    const loadRecentOrders = async () => {
      try {
        setOrdersLoading(true);
        setOrdersError("");

        const response = await getRecentAdminOrders(5);

        if (response.success) {
          setRecentOrders(response.orders || []);
        } else {
          setOrdersError(
            response.message || "Failed to load recent orders."
          );
        }
      } catch (error) {
        console.error("Recent orders error:", error);

        setOrdersError(
          error.response?.data?.message ||
          "Unable to load recent orders."
        );
      } finally {
        setOrdersLoading(false);
      }
    };

    loadRecentOrders();
  }, []);

  // --------------------------------------------------------
  // Dashboard data
  // --------------------------------------------------------
  const stats = dashboard?.stats || {};
  const orders = dashboard?.orders || {};

  const monthlySales = dashboard?.monthlySales || [];
  const topProducts = dashboard?.topProducts || [];
  const customerLocations = dashboard?.customerLocations || [];

  const paymentStatuses = dashboard?.paymentStatuses || {};

  // Fill months with zero values when no sales occurred.
  const monthlyChartData = useMemo(() => {
    const months = getLast12Months();

    const salesMap = new Map(
      monthlySales.map((item) => [item.month, item])
    );

    return months.map((month) => {
      const sales = salesMap.get(month.key);

      return {
        ...month,
        revenue: Number(sales?.revenue || 0),
        orders: Number(sales?.orders || 0),
      };
    });
  }, [monthlySales]);

  const maxMonthlyRevenue = Math.max(
    ...monthlyChartData.map((item) => item.revenue),
    1
  );

  const totalPaymentCount = Object.values(paymentStatuses).reduce(
    (total, value) => total + Number(value || 0),
    0
  );

  const paymentItems = [
    { key: "paid", label: "Paid" },
    { key: "pending", label: "Pending" },
    { key: "failed", label: "Failed" },
    { key: "refunded", label: "Refunded" },
    { key: "partially_refunded", label: "Partially refunded" },
  ];

  // --------------------------------------------------------
  // Loading and error states
  // --------------------------------------------------------
  if (dashboardLoading && !dashboard) {
    return (
      <div className="dashboard">
        <div className="dashboard-loading">
          Loading dashboard analytics...
        </div>
      </div>
    );
  }

  if (dashboardError && !dashboard) {
    return (
      <div className="dashboard">
        <div className="dashboard-error">
          <h3>Unable to load dashboard</h3>
          <p>{dashboardError}</p>

          <button onClick={() => window.location.reload()}>
            Try again
          </button>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------
  // Dashboard UI
  // --------------------------------------------------------
  return (
    <div className="dashboard">

      {/* PAGE HEADER */}
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>

          <p>
            Welcome back. Here's what's happening with your store today.
          </p>
        </div>

        <span className="dashboard-period">
          Last 12 Months
        </span>
      </div>

      {/* STATISTICS */}
      <div className="dashboard-stats">

        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-icon">
              <FiDollarSign />
            </div>
            <span className="stat-menu">
              <FiMoreVertical />
            </span>
          </div>

          <div className="stat-content">
            <span className="stat-label">Total Revenue</span>

            <h2>{formatCurrency(stats.totalRevenue)}</h2>

            <div className="stat-change positive">
              <FiArrowUp />
              <span>{formatNumber(stats.paidOrders)}</span>
              <small>paid orders</small>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-icon">
              <FiShoppingCart />
            </div>
            <span className="stat-menu">
              <FiMoreVertical />
            </span>
          </div>

          <div className="stat-content">
            <span className="stat-label">Total Orders</span>

            <h2>{formatNumber(stats.totalOrders)}</h2>

            <div className="stat-change neutral">
              <span>—</span>
              <small>All order statuses</small>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-icon">
              <FiUsers />
            </div>
            <span className="stat-menu">
              <FiMoreVertical />
            </span>
          </div>

          <div className="stat-content">
            <span className="stat-label">Customers</span>

            <h2>{formatNumber(stats.totalCustomers)}</h2>

            <div className="stat-change neutral">
              <span>—</span>
              <small>Registered customers</small>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-icon">
              <FiBox />
            </div>
            <span className="stat-menu">
              <FiMoreVertical />
            </span>
          </div>

          <div className="stat-content">
            <span className="stat-label">Products</span>

            <h2>{formatNumber(stats.totalProducts)}</h2>

            <div className="stat-change neutral">
              <span>—</span>
              <small>Current inventory</small>
            </div>
          </div>
        </div>

      </div>

      {/* SALES AND ORDER SUMMARY */}
      <div className="dashboard-grid">

        {/* SALES OVERVIEW */}
        <section className="dashboard-card sales-card">

          <div className="card-header">
            <div>
              <h2>Sales Overview</h2>

              <p>Monthly paid revenue performance</p>
            </div>

            <span className="card-filter">
              Last 12 Months
            </span>
          </div>

          <div className="sales-chart-summary">
            <div>
              <span>Total Revenue</span>
              <strong>{formatCurrency(stats.totalRevenue)}</strong>
            </div>

            <div>
              <span>Average Order Value</span>
              <strong>
                {formatCurrency(stats.averageOrderValue)}
              </strong>
            </div>
          </div>

          <div className="analytics-chart">

            <div className="analytics-y-axis">
              {[1, 0.75, 0.5, 0.25, 0].map((value) => (
                <span key={value}>
                  {formatCurrency(maxMonthlyRevenue * value)}
                </span>
              ))}
            </div>

            <div className="analytics-bars-area">

              <div className="analytics-grid-lines">
                {[0, 1, 2, 3, 4].map((line) => (
                  <span key={line} />
                ))}
              </div>

              <div className="analytics-bars">
                {monthlyChartData.map((item) => {
                  const height =
                    item.revenue > 0
                      ? Math.max(
                          (item.revenue / maxMonthlyRevenue) * 100,
                          2
                        )
                      : 0;

                  return (
                    <div
                      className="analytics-bar-column"
                      key={item.key}
                      title={`${item.label}: ${formatCurrency(item.revenue)} | ${item.orders} paid orders`}
                    >
                      <div className="analytics-bar-track">
                        <div
                          className="analytics-bar"
                          style={{ height: `${height}%` }}
                        />
                      </div>

                      <span className="analytics-bar-label">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

          {monthlyChartData.every((item) => item.revenue === 0) && (
            <p className="analytics-empty-message">
              No paid sales recorded in the last 12 months.
            </p>
          )}

        </section>

        {/* ORDER SUMMARY */}
        <section className="dashboard-card order-summary-card">

          <div className="card-header">
            <div>
              <h2>Order Summary</h2>
              <p>Current order status</p>
            </div>

            <a href="/admin/orders" className="view-link">
              View all
            </a>
          </div>

          <div className="order-summary">

            {[
              ["pending", "Pending"],
              ["processing", "Processing"],
              ["shipped", "Shipped"],
              ["completed", "Completed"],
              ["cancelled", "Cancelled"],
            ].map(([key, label]) => (
              <div className="order-summary-item" key={key}>
                <div className="order-summary-info">
                  <span className={`summary-dot ${key}`} />
                  <span>{label}</span>
                </div>

                <strong>{formatNumber(orders[key])}</strong>
              </div>
            ))}

          </div>

        </section>

      </div>

      {/* TOP PRODUCTS AND CUSTOMER LOCATIONS */}
      <div className="dashboard-grid analytics-secondary-grid">

        {/* TOP SELLING PRODUCTS */}
        <section className="dashboard-card top-products-card">

          <div className="card-header">
            <div>
              <h2>Top Selling Products</h2>
              <p>Best-performing products by units sold</p>
            </div>

            <FiAward className="analytics-heading-icon" />
          </div>

          {topProducts.length > 0 ? (
            <div className="analytics-list">

              {topProducts.map((product, index) => (
                <div
                  className="top-product-item"
                  key={`${product.productId}-${product.sku || index}`}
                >
                  <span className="top-product-rank">
                    {index + 1}
                  </span>

                  <div className="top-product-info">
                    <strong>{product.productName}</strong>

                    <span>
                      SKU: {product.sku || "N/A"}
                    </span>

                    <small>
                      {formatNumber(product.orderCount)} orders
                    </small>
                  </div>

                  <div className="top-product-sales">
                    <strong>
                      {formatNumber(product.unitsSold)}
                    </strong>

                    <span>units sold</span>

                    <small>
                      {formatCurrency(product.revenue)}
                    </small>
                  </div>
                </div>
              ))}

            </div>
          ) : (
            <div className="analytics-empty">
              <FiBox />
              <p>No paid product sales available yet.</p>
            </div>
          )}

        </section>

        {/* CUSTOMER LOCATIONS */}
        <section className="dashboard-card customer-locations-card">

          <div className="card-header">
            <div>
              <h2>Customer Locations</h2>
              <p>Top shipping destinations</p>
            </div>

            <FiMapPin className="analytics-heading-icon" />
          </div>

          {customerLocations.length > 0 ? (
            <div className="analytics-list">

              {customerLocations.map((location, index) => (
                <div
                  className="customer-location-item"
                  key={`${location.city}-${location.state}-${index}`}
                >
                  <div className="location-name">
                    <strong>{location.city}</strong>

                    <span>
                      {location.state}, {location.country}
                    </span>
                  </div>

                  <div className="location-stats">
                    <strong>
                      {formatNumber(location.totalOrders)}
                    </strong>

                    <span>
                      {location.totalCustomers} customers
                    </span>

                    <small>
                      {formatCurrency(location.revenue)}
                    </small>
                  </div>
                </div>
              ))}

            </div>
          ) : (
            <div className="analytics-empty">
              <FiMapPin />
              <p>No customer location data available yet.</p>
            </div>
          )}

        </section>

      </div>

      {/* PAYMENT BREAKDOWN */}
      <section className="dashboard-card payment-card">

        <div className="card-header">
          <div>
            <h2>Payment Overview</h2>
            <p>Breakdown of customer payment statuses</p>
          </div>

          <FiCreditCard className="analytics-heading-icon" />
        </div>

        <div className="payment-overview">

          <div className="payment-total">
            <span>Total payments</span>
            <strong>{formatNumber(totalPaymentCount)}</strong>
          </div>

          <div className="payment-status-list">

            {paymentItems.map((item) => {
              const count = Number(paymentStatuses[item.key] || 0);

              const percentage =
                totalPaymentCount > 0
                  ? (count / totalPaymentCount) * 100
                  : 0;

              return (
                <div className="payment-status-item" key={item.key}>
                  <div className="payment-status-heading">
                    <span>{item.label}</span>
                    <strong>{formatNumber(count)}</strong>
                  </div>

                  <div className="payment-progress-track">
                    <div
                      className={`payment-progress-fill ${item.key}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}

          </div>

        </div>

      </section>

      {/* RECENT PRODUCTS */}
      <section className="dashboard-card recent-products-card">

        <div className="card-header">
          <div>
            <h2>Recent Products</h2>
            <p>Recently added products</p>
          </div>

          <a href="/admin/products" className="view-link">
            View all
          </a>
        </div>

        {dashboard?.recentProducts?.length > 0 ? (
          <div className="recent-products-list">

            {dashboard.recentProducts.map((product) => (
              <div
                className="recent-product-item"
                key={product.id}
              >
                <div className="recent-product-info">
                  <strong>{product.name}</strong>

                  <span>
                    {product.category_name || "Uncategorized"}
                  </span>
                </div>

                <div className="recent-product-meta">
                  <strong>{formatCurrency(product.price)}</strong>

                  <span>
                    Stock: {formatNumber(product.stock_quantity)}
                  </span>
                </div>
              </div>
            ))}

          </div>
        ) : (
          <div className="empty-dashboard">
            <FiBox />
            <h3>No products yet</h3>
            <p>Your recently added products will appear here.</p>

            <a
              href="/admin/products/create"
              className="dashboard-action"
            >
              Add Product
            </a>
          </div>
        )}

      </section>

      {/* RECENT ORDERS */}
      <section className="dashboard-card recent-orders-card">

        <div className="card-header">
          <div>
            <h2>Recent Orders</h2>
            <p>Latest customer orders</p>
          </div>

          <a href="/admin/orders" className="view-link">
            View all
          </a>
        </div>

        {ordersLoading ? (
          <div className="empty-dashboard">
            <p>Loading recent orders...</p>
          </div>
        ) : ordersError ? (
          <div className="empty-dashboard">
            <FiShoppingCart />
            <h3>Unable to load orders</h3>
            <p>{ordersError}</p>
          </div>
        ) : recentOrders.length > 0 ? (
          <div className="recent-orders-list">

            {recentOrders.map((order) => {
              const status =
                order.order_status || order.status || "pending";

              const customerName = [
                order.shipping_first_name || order.first_name,
                order.shipping_last_name || order.last_name,
              ]
                .filter(Boolean)
                .join(" ") || "Customer";

              return (
                <div className="recent-order-item" key={order.id}>

                  <div className="recent-order-info">
                    <strong>
                      {order.order_number || `Order #${order.id}`}
                    </strong>

                    <span>{customerName}</span>

                    <small>
                      {order.created_at
                        ? new Date(order.created_at).toLocaleString(
                            "en-NG",
                            {
                              dateStyle: "medium",
                              timeStyle: "short",
                            }
                          )
                        : "Date unavailable"}
                    </small>
                  </div>

                  <div className="recent-order-meta">
                    <strong>
                      {formatCurrency(order.total_amount)}
                    </strong>

                    <span
                      className={`order-status-badge ${status.toLowerCase()}`}
                    >
                      {status.charAt(0).toUpperCase() +
                        status.slice(1)}
                    </span>
                  </div>

                </div>
              );
            })}

          </div>
        ) : (
          <div className="empty-dashboard">
            <FiShoppingCart />
            <h3>No orders yet</h3>
            <p>Customer orders will appear here when they are placed.</p>
          </div>
        )}

      </section>

    </div>
  );
};

export default Dashboard;
