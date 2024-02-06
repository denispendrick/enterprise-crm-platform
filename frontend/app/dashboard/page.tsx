'use client';

export default function DashboardPage() {
  const stats = [
    { name: 'Total Contacts', value: '1,234', change: '+12%', icon: '👥' },
    { name: 'Active Deals', value: '56', change: '+8%', icon: '💼' },
    { name: 'Pending Tasks', value: '89', change: '-5%', icon: '✓' },
    { name: 'Revenue (MTD)', value: '$245K', change: '+23%', icon: '💰' },
  ];

  const recentDeals = [
    { id: 1, title: 'Enterprise License - Acme Corp', value: '$50,000', stage: 'Negotiation', probability: 75 },
    { id: 2, title: 'Professional Plan - TechStart', value: '$15,000', stage: 'Proposal', probability: 60 },
    { id: 3, title: 'Custom Implementation - Global Inc', value: '$120,000', stage: 'Qualified', probability: 45 },
  ];

  const recentTasks = [
    { id: 1, title: 'Follow up with Acme Corp', due: 'Today', priority: 'High' },
    { id: 2, title: 'Send proposal to TechStart', due: 'Tomorrow', priority: 'Medium' },
    { id: 3, title: 'Schedule demo with Global Inc', due: 'In 3 days', priority: 'High' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="card">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-gray-600">{stat.name}</p>
              <span className="text-2xl">{stat.icon}</span>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
            <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
              {stat.change} from last month
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Deals */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Deals</h2>
          <div className="space-y-4">
            {recentDeals.map((deal) => (
              <div key={deal.id} className="border-b pb-4 last:border-0 last:pb-0">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{deal.title}</h3>
                  <span className="text-sm font-medium text-primary-600">{deal.value}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{deal.stage}</span>
                  <span className="text-gray-600">{deal.probability}% probability</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Tasks */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Upcoming Tasks</h2>
          <div className="space-y-4">
            {recentTasks.map((task) => (
              <div key={task.id} className="flex items-center gap-3 border-b pb-4 last:border-0 last:pb-0">
                <input type="checkbox" className="w-5 h-5 rounded border-gray-300" />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{task.title}</h3>
                  <p className="text-sm text-gray-600">Due {task.due}</p>
                </div>
                <span
                  className={`px-2 py-1 text-xs font-medium rounded-full ${
                    task.priority === 'High'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}
                >
                  {task.priority}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
