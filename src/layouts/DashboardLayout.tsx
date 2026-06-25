import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { useUiStore } from '@/stores/uiStore';

const navItems = [
  { to: '/', label: 'Dashboard', icon: '📊' },
  { to: '/apis', label: 'APIs', icon: '🔌' },
  { to: '/logs', label: 'Request Logs', icon: '📋' },
];

const breadcrumbMap: Record<string, string> = {
  '/': 'Dashboard',
  '/apis': 'APIs',
  '/apis/new': 'New API',
  '/logs': 'Request Logs',
};

export function DashboardLayout() {
  const { sidebarOpen, toggleSidebar } = useUiStore();
  const location = useLocation();

  const pathParts = location.pathname.split('/').filter(Boolean);
  const breadcrumbs: { label: string; path: string }[] = [];
  let accumulated = '';
  for (const part of pathParts) {
    accumulated += `/${part}`;
    const label = breadcrumbMap[accumulated] || part;
    breadcrumbs.push({ label, path: accumulated });
  }
  if (breadcrumbs.length === 0) {
    breadcrumbs.push({ label: 'Dashboard', path: '/' });
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-0 -translate-x-full'
        } transition-all duration-300 bg-white border-r border-gray-200 overflow-hidden flex-shrink-0 md:relative md:translate-x-0 ${
          sidebarOpen ? 'md:w-64' : 'md:w-16'
        }`}
      >
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-lg font-bold text-brand-700">APIM Platform</h1>
        </div>
        <nav className="p-2 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <span>{item.icon}</span>
              <span className={sidebarOpen ? '' : 'md:hidden'}>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="p-1 rounded-md hover:bg-gray-100 text-gray-500"
            aria-label="Toggle sidebar"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.path} className="flex items-center gap-2">
                {idx > 0 && <span>/</span>}
                <span className={idx === breadcrumbs.length - 1 ? 'text-gray-900 font-medium' : ''}>
                  {crumb.label}
                </span>
              </span>
            ))}
          </nav>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
