
import { Link } from 'react-router-dom';

const stats = [
  {
    title: 'Listed Products',
    value: '12',
    icon: '📦',
    note: 'Products in your store',
  },
  {
    title: 'Active Orders',
    value: '08',
    icon: '🛍️',
    note: 'Orders being processed',
  },
  {
    title: 'Pending Requests',
    value: '05',
    icon: '⏳',
    note: 'Requests need attention',
  },
  {
    title: 'Total Earnings',
    value: '₹8,450',
    icon: '💰',
    note: 'Sample earnings',
  },
];

const recentOrders = [
  {
    id: '#DD1024',
    product: 'Study Table',
    buyer: 'Rahul',
    amount: '₹1,500',
    status: 'Pending',
  },
  {
    id: '#DD1025',
    product: 'Desk Lamp',
    buyer: 'Priya',
    amount: '₹450',
    status: 'Processing',
  },
  {
    id: '#DD1026',
    product: 'Engineering Books',
    buyer: 'Aman',
    amount: '₹800',
    status: 'Completed',
  },
];

export default function SellerDashboard() {
  return (
    <div className="min-h-screen bg-[#F8F7F3] text-slate-800">
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white p-6 md:block">

          <h1 className="text-2xl font-bold text-violet-700">
            Dorm Deals<span className="text-orange-500">.</span>
          </h1>

          <p className="mb-10 mt-1 text-xs text-slate-500">
            Seller workspace
          </p>

          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Main Menu
          </p>

          <nav className="space-y-2">

            <Link
              to="/seller"
              className="block rounded-xl bg-violet-100 px-4 py-3 font-semibold text-violet-700"
            >
              🏠 Dashboard
            </Link>

            <Link
              to="/seller/my-products"
              className="block rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100"
            >
              📦 My Products
            </Link>

            <Link
              to="/seller/add-product"
              className="block rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100"
            >
              ➕ Add Product
            </Link>

            <Link
              to="/seller/orders"
              className="block rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100"
            >
              🛍️ Manage Orders
            </Link>

            <Link
              to="/customization-requests"
              className="block rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100"
            >
              🎨 Customization Requests
            </Link>

            <Link
              to="/rentals/history"
              className="block rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100"
            >
              🏷️ Rental Requests
            </Link>

            <Link
              to="/seller/earnings"
              className="block rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100"
            >
              💰 Earnings
            </Link>

          </nav>

          <div className="mt-12 rounded-2xl bg-violet-50 p-4">
            <p className="font-semibold text-violet-800">
              Need help?
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Manage your campus store with Dorm Deals.
            </p>
          </div>

        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-5 sm:p-8">

          {/* Header */}
          <header className="mb-8 flex flex-wrap items-center justify-between gap-4">

            <div>
              <p className="text-sm text-slate-500">
                Seller workspace / Overview
              </p>

              <h2 className="mt-1 text-3xl font-bold">
                Seller Dashboard
              </h2>

              <p className="mt-1 text-slate-500">
                Welcome back! Here's what's happening with your store.
              </p>
            </div>

            <Link
              to="/seller/add-product"
              className="rounded-xl bg-violet-700 px-5 py-3 font-semibold text-white shadow-sm hover:bg-violet-800"
            >
              + Add Product
            </Link>

          </header>

          {/* Statistics */}
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

            {stats.map((stat) => (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>

                  <span className="text-2xl">
                    {stat.icon}
                  </span>
                </div>

                <h3 className="mt-4 text-3xl font-bold">
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs text-slate-400">
                  {stat.note}
                </p>
              </div>
            ))}

          </section>

          {/* Quick Actions */}
          <section className="mt-8">

            <h3 className="mb-4 text-xl font-bold">
              Quick Actions
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

              <Link
                to="/seller/add-product"
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm hover:border-violet-300"
              >
                <span className="text-2xl">➕</span>
                <h4 className="mt-3 font-semibold">
                  Add New Product
                </h4>
                <p className="mt-1 text-sm text-slate-500">
                  List something for students.
                </p>
              </Link>

              <Link
                to="/seller/my-products"
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm hover:border-violet-300"
              >
                <span className="text-2xl">📦</span>
                <h4 className="mt-3 font-semibold">
                  Manage Products
                </h4>
                <p className="mt-1 text-sm text-slate-500">
                  Update your listings and stock.
                </p>
              </Link>

              <Link
                to="/seller/orders"
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm hover:border-violet-300"
              >
                <span className="text-2xl">🛍️</span>
                <h4 className="mt-3 font-semibold">
                  View Orders
                </h4>
                <p className="mt-1 text-sm text-slate-500">
                  Review and manage orders.
                </p>
              </Link>

            </div>
          </section>

          {/* Recent Orders */}
          <section className="mt-8 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

              <div>
                <h3 className="text-xl font-bold">
                  Recent Orders
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Example data for dashboard preview
                </p>
              </div>

              <Link
                to="/seller/orders"
                className="text-sm font-semibold text-violet-700 hover:underline"
              >
                View All →
              </Link>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full min-w-[550px] text-left text-sm">

                <thead>
                  <tr className="border-b border-slate-100 text-slate-500">
                    <th className="px-3 py-3 font-medium">Order ID</th>
                    <th className="px-3 py-3 font-medium">Product</th>
                    <th className="px-3 py-3 font-medium">Buyer</th>
                    <th className="px-3 py-3 font-medium">Amount</th>
                    <th className="px-3 py-3 font-medium">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {recentOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-b border-slate-50 last:border-0"
                    >
                      <td className="px-3 py-4 font-medium">
                        {order.id}
                      </td>

                      <td className="px-3 py-4">
                        {order.product}
                      </td>

                      <td className="px-3 py-4">
                        {order.buyer}
                      </td>

                      <td className="px-3 py-4 font-medium">
                        {order.amount}
                      </td>

                      <td className="px-3 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            order.status === 'Completed'
                              ? 'bg-green-100 text-green-700'
                              : order.status === 'Pending'
                              ? 'bg-orange-100 text-orange-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          </section>

          {/* Footer */}
          <p className="mt-8 text-center text-xs text-slate-400">
            Dorm Deals © 2026 · Seller Dashboard
          </p>

        </main>
      </div>
    </div>
  );
}
