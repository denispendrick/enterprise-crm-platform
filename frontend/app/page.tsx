import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">
            Enterprise CRM Platform
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Multi-tenant CRM with role-based access control, workflow automation, and powerful analytics
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/auth/register" className="btn btn-primary text-lg px-8 py-3">
              Get Started
            </Link>
            <Link href="/auth/login" className="btn btn-secondary text-lg px-8 py-3">
              Sign In
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="card text-center">
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-xl font-bold mb-2">Contact Management</h3>
            <p className="text-gray-600">
              Organize and manage your contacts and companies with custom fields
            </p>
          </div>
          <div className="card text-center">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-2">Deal Pipeline</h3>
            <p className="text-gray-600">
              Track deals through your sales pipeline with visual boards
            </p>
          </div>
          <div className="card text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-2">Workflow Automation</h3>
            <p className="text-gray-600">
              Automate repetitive tasks with powerful workflow rules
            </p>
          </div>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="text-primary-600 text-2xl">✓</div>
              <div>
                <h4 className="font-semibold mb-1">Multi-tenant Architecture</h4>
                <p className="text-gray-600 text-sm">Secure data isolation for each organization</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-primary-600 text-2xl">✓</div>
              <div>
                <h4 className="font-semibold mb-1">Role-Based Access Control</h4>
                <p className="text-gray-600 text-sm">Granular permissions for different user roles</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-primary-600 text-2xl">✓</div>
              <div>
                <h4 className="font-semibold mb-1">Custom Fields</h4>
                <p className="text-gray-600 text-sm">Flexible field system for all entities</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-primary-600 text-2xl">✓</div>
              <div>
                <h4 className="font-semibold mb-1">Reporting Dashboards</h4>
                <p className="text-gray-600 text-sm">Powerful analytics and insights</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
