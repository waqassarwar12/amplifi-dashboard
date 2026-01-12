import { useState } from 'react';
import {
  ActivityFeed,
  DataTable,
  MetricCard,
  ProgressCard,
  QuickActions,
  StatCard,
} from '../components/dashboard';
import { PageHeader } from '../components/layout';
import { Button } from '../components/ui';
import { theme } from '../styles/tokens';

/**
 * Main Dashboard Page
 * This is a template - fill with actual data and components from the Project Amplifi Dashboard
 */
const Dashboard = () => {
  // Add state for sidebar navigation
  const [activeSidebarItem, setActiveSidebarItem] = useState('dashboard');
  const [showSidebar, setShowSidebar] = useState(true);

  // Handle sidebar navigation clicks
  const handleSidebarNavigation = (itemId) => {
    setActiveSidebarItem(itemId);

    // Log navigation for debugging
    console.log(`Navigated to: ${itemId}`);

    // In a real app, you would:
    // 1. Update URL with React Router
    // 2. Fetch new data for the page
    // 3. Update content accordingly
  };

  // Update MainLayout to pass active state and handlers
  const CustomMainLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(showSidebar);

    const mainStyles = {
      marginTop: theme.layout.header.height,
      marginLeft: sidebarOpen ? theme.layout.sidebar.width : 0,
      transition: `margin-left ${theme.transitions.duration.base} ${theme.transitions.timing.ease}`,
      minHeight: `calc(100vh - ${theme.layout.header.height})`,
      backgroundColor: theme.colors.background.primary,
    };

    const contentStyles = {
      padding: theme.spacing[6],
      maxWidth: theme.layout.container.maxWidth,
      margin: '0 auto',
    };

    // Create enhanced Header
    const EnhancedHeader = () => {
      const headerStyles = {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: theme.layout.header.height,
        backgroundColor: theme.colors.background.primary,
        borderBottom: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: `0 ${theme.spacing[6]}`,
        zIndex: theme.zIndex.sticky,
      };

      return (
        <header style={headerStyles}>
          <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing[4] }}>
            <button
              onClick={() => {
                setSidebarOpen(!sidebarOpen);
                setShowSidebar(!sidebarOpen);
              }}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: theme.spacing[2],
                fontSize: '1.5rem',
                color: theme.colors.text.secondary,
                borderRadius: theme.borderRadius.base,
                transition: 'background-color 0.2s',
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = theme.colors.neutral[100]}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              title="Toggle sidebar"
            >
              {sidebarOpen ? '◀' : '▶'}
            </button>

            <a href="/" style={{
              fontSize: theme.typography.fontSize['2xl'],
              fontWeight: theme.typography.fontWeight.bold,
              color: theme.colors.primary[500],
              textDecoration: 'none',
            }}>
              Project Amplifi
            </a>

            <div style={{
              fontSize: theme.typography.fontSize.sm,
              color: theme.colors.text.secondary,
              marginLeft: theme.spacing[2],
              padding: `${theme.spacing[1]} ${theme.spacing[3]}`,
              backgroundColor: theme.colors.primary[50],
              borderRadius: theme.borderRadius.full,
            }}>
              {activeSidebarItem.charAt(0).toUpperCase() + activeSidebarItem.slice(1)}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing[4] }}>
            {/* Search Bar */}
            <div style={{ position: 'relative' }}>
              <input
                type="search"
                placeholder="Search..."
                style={{
                  padding: `${theme.spacing[2]} ${theme.spacing[10]} ${theme.spacing[2]} ${theme.spacing[3]}`,
                  border: `1px solid ${theme.colors.border.light}`,
                  borderRadius: theme.borderRadius.base,
                  fontSize: theme.typography.fontSize.sm,
                  width: '300px',
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  right: theme.spacing[3],
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: theme.colors.text.secondary,
                }}
              >
                🔍
              </span>
            </div>

            {/* Notifications */}
            <button
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                position: 'relative',
                padding: theme.spacing[2],
                color: theme.colors.text.secondary,
              }}
              onClick={() => handleSidebarNavigation('tasks')}
            >
              🔔
              <span
                style={{
                  position: 'absolute',
                  top: theme.spacing[1],
                  right: theme.spacing[1],
                  width: '8px',
                  height: '8px',
                  backgroundColor: theme.colors.error.main,
                  borderRadius: '50%',
                }}
              />
            </button>

            {/* User Menu */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: theme.spacing[2],
                cursor: 'pointer',
              }}
              onClick={() => handleSidebarNavigation('settings')}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: theme.colors.primary[500],
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: theme.colors.text.inverse,
                  fontSize: theme.typography.fontSize.sm,
                  fontWeight: theme.typography.fontWeight.semibold,
                }}
              >
                JD
              </div>
              <span style={{ fontSize: theme.typography.fontSize.sm }}>
                John Doe
              </span>
            </div>
          </div>
        </header>
      );
    };

    // Create enhanced Sidebar
    const EnhancedSidebar = () => {
      const sidebarStyles = {
        position: 'fixed',
        top: theme.layout.header.height,
        left: 0,
        bottom: 0,
        width: theme.layout.sidebar.width,
        backgroundColor: theme.colors.background.secondary,
        borderRight: `1px solid ${theme.colors.border.light}`,
        overflowY: 'auto',
        transition: `transform ${theme.transitions.duration.base} ${theme.transitions.timing.ease}`,
        zIndex: theme.zIndex.sticky - 1,
        transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
      };

      const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '📊', badge: null },
        { id: 'analytics', label: 'Analytics', icon: '📈', badge: 3 },
        { id: 'reports', label: 'Reports', icon: '📄', badge: 'New' },
        { id: 'projects', label: 'Projects', icon: '📁', badge: 12 },
        { id: 'tasks', label: 'Tasks', icon: '✓', badge: 5 },
        { id: 'team', label: 'Team', icon: '👥', badge: null },
        { id: 'settings', label: 'Settings', icon: '⚙️', badge: null },
        { id: 'help', label: 'Help & Support', icon: '❓', badge: null },
      ];

      return (
        <aside style={sidebarStyles}>
          <nav style={{ padding: theme.spacing[4] }}>
            {navItems.map((item) => {
              const isActive = activeSidebarItem === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => handleSidebarNavigation(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: theme.spacing[3],
                    padding: `${theme.spacing[3]} ${theme.spacing[4]}`,
                    borderRadius: theme.borderRadius.base,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    backgroundColor: isActive ? theme.colors.primary[50] : 'transparent',
                    color: isActive ? theme.colors.primary[700] : theme.colors.text.primary,
                    fontWeight: isActive ? theme.typography.fontWeight.semibold : theme.typography.fontWeight.normal,
                    marginBottom: theme.spacing[1],
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = theme.colors.neutral[100];
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }
                  }}
                  title={item.label}
                >
                  <span style={{ fontSize: theme.typography.fontSize.xl }}>
                    {item.icon}
                  </span>
                  <span style={{ flex: 1 }}>{item.label}</span>
                  {item.badge && (
                    <span
                      style={{
                        backgroundColor: theme.colors.primary[500],
                        color: theme.colors.text.inverse,
                        fontSize: theme.typography.fontSize.xs,
                        fontWeight: theme.typography.fontWeight.bold,
                        padding: `${theme.spacing[0.5]} ${theme.spacing[2]}`,
                        borderRadius: theme.borderRadius.full,
                        minWidth: '20px',
                        textAlign: 'center',
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>
      );
    };

    return (
      <div>
        <EnhancedHeader />
        <EnhancedSidebar />
        <main style={mainStyles}>
          <div style={contentStyles}>
            {children}
          </div>
        </main>
      </div>
    );
  };

  // Sample data - replace with actual dashboard data
  const metrics = [
    {
      label: 'Total Revenue',
      value: '$45,231',
      change: '+20.1%',
      isPositive: true,
      icon: '💰',
    },
    {
      label: 'Active Users',
      value: '2,345',
      change: '+12.5%',
      isPositive: true,
      icon: '👥',
    },
    {
      label: 'Total Projects',
      value: '142',
      change: '+8.3%',
      isPositive: true,
      icon: '📁',
    },
    {
      label: 'Completion Rate',
      value: '94.2%',
      change: '-2.1%',
      isPositive: false,
      icon: '✓',
    },
  ]

  const activities = [
    {
      icon: '📄',
      message: 'New report generated',
      timestamp: '2 minutes ago',
    },
    {
      icon: '👤',
      message: 'John Doe joined the team',
      timestamp: '1 hour ago',
    },
    {
      icon: '✓',
      message: 'Project Alpha completed',
      timestamp: '3 hours ago',
    },
    {
      icon: '💬',
      message: '5 new comments on Project Beta',
      timestamp: '5 hours ago',
    },
    {
      icon: '📊',
      message: 'Weekly analytics ready',
      timestamp: '1 day ago',
    },
  ]

  const quickActions = [
    {
      icon: '➕',
      label: 'New Project',
      onClick: () => console.log('Create new project'),
    },
    {
      icon: '📊',
      label: 'View Reports',
      onClick: () => handleSidebarNavigation('reports'),
    },
    {
      icon: '👥',
      label: 'Invite Team',
      onClick: () => handleSidebarNavigation('team'),
    },
    {
      icon: '⚙️',
      label: 'Settings',
      onClick: () => handleSidebarNavigation('settings'),
    },
  ]

  const tableColumns = [
    { key: 'name', label: 'Project Name', sortable: true },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value) => (
        <span
          style={{
            padding: '4px 12px',
            borderRadius: theme.borderRadius.full,
            fontSize: theme.typography.fontSize.xs,
            fontWeight: theme.typography.fontWeight.medium,
            backgroundColor:
              value === 'Active'
                ? theme.colors.success.light
                : theme.colors.neutral[200],
            color:
              value === 'Active'
                ? theme.colors.success.dark
                : theme.colors.neutral[700],
          }}
        >
          {value}
        </span>
      ),
    },
    { key: 'progress', label: 'Progress', sortable: true },
    { key: 'dueDate', label: 'Due Date', sortable: true },
  ]

  const tableData = [
    {
      name: 'Project Alpha',
      status: 'Active',
      progress: '75%',
      dueDate: 'Jan 15, 2026',
    },
    {
      name: 'Project Beta',
      status: 'Active',
      progress: '45%',
      dueDate: 'Jan 20, 2026',
    },
    {
      name: 'Project Gamma',
      status: 'Completed',
      progress: '100%',
      dueDate: 'Jan 10, 2026',
    },
    {
      name: 'Project Delta',
      status: 'Active',
      progress: '30%',
      dueDate: 'Jan 25, 2026',
    },
    {
      name: 'Project Epsilon',
      status: 'Active',
      progress: '60%',
      dueDate: 'Jan 18, 2026',
    },
  ]

  const stats = [
    { label: 'Tasks Completed', value: '145' },
    { label: 'In Progress', value: '23' },
    { label: 'Pending Review', value: '8' },
    { label: 'Overdue', value: '2' },
  ]

  return (
    <CustomMainLayout>
      <PageHeader
        title="Dashboard"
        subtitle="Welcome back! Here's what's happening with your projects."
        actions={
          <Button
            variant="primary"
            size="md"
            onClick={() => handleSidebarNavigation('projects')}
          >
            New Project
          </Button>
        }
      />

      {/* Show current page info */}
      {activeSidebarItem !== 'dashboard' && (
        <div
          style={{
            padding: theme.spacing[4],
            backgroundColor: theme.colors.primary[50],
            borderRadius: theme.borderRadius.lg,
            marginBottom: theme.spacing[6],
            border: `1px solid ${theme.colors.primary[100]}`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing[2] }}>
            <span style={{ fontSize: theme.typography.fontSize.xl }}>
              {activeSidebarItem === 'analytics' ? '📈' :
               activeSidebarItem === 'reports' ? '📄' :
               activeSidebarItem === 'projects' ? '📁' :
               activeSidebarItem === 'tasks' ? '✓' :
               activeSidebarItem === 'team' ? '👥' :
               activeSidebarItem === 'settings' ? '⚙️' :
               activeSidebarItem === 'help' ? '❓' : '📊'}
            </span>
            <div>
              <div style={{
                fontSize: theme.typography.fontSize.lg,
                fontWeight: theme.typography.fontWeight.semibold,
                color: theme.colors.text.primary,
              }}>
                {activeSidebarItem.charAt(0).toUpperCase() + activeSidebarItem.slice(1)} Page
              </div>
              <div style={{
                fontSize: theme.typography.fontSize.sm,
                color: theme.colors.text.secondary,
              }}>
                You are viewing the {activeSidebarItem} section.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Metrics Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: theme.spacing[6],
          marginBottom: theme.spacing[8],
        }}
      >
        {metrics.map((metric, index) => (
          <div
            key={index}
            onClick={() => handleSidebarNavigation('analytics')}
            style={{ cursor: 'pointer' }}
          >
            <MetricCard {...metric} />
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: theme.spacing[6],
          marginBottom: theme.spacing[8],
        }}
      >
        {/* Chart Area - 8 columns */}
        <div style={{ gridColumn: 'span 8' }}>
          <div
            style={{
              padding: theme.spacing[6],
              borderRadius: theme.borderRadius.lg,
              backgroundColor: theme.colors.background.secondary,
              border: `1px solid ${theme.colors.border.light}`,
              height: '400px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onClick={() => handleSidebarNavigation('analytics')}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = theme.colors.primary[500];
              e.currentTarget.style.boxShadow = theme.boxShadow.md;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = theme.colors.border.light;
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div
              style={{
                textAlign: 'center',
                color: theme.colors.text.secondary,
              }}
            >
              <div
                style={{
                  fontSize: theme.typography.fontSize['3xl'],
                  marginBottom: theme.spacing[2],
                }}
              >
                📈
              </div>
              <div
                style={{
                  fontSize: theme.typography.fontSize.lg,
                  fontWeight: theme.typography.fontWeight.semibold,
                }}
              >
                Revenue Chart
              </div>
              <div
                style={{
                  fontSize: theme.typography.fontSize.sm,
                  marginTop: theme.spacing[1],
                }}
              >
                Click to view detailed analytics
              </div>
            </div>
          </div>
        </div>

        {/* Activity Feed - 4 columns */}
        <div style={{ gridColumn: 'span 4' }}>
          <div
            onClick={() => handleSidebarNavigation('tasks')}
            style={{ cursor: 'pointer' }}
          >
            <ActivityFeed activities={activities} />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ marginBottom: theme.spacing[8] }}>
        <h2
          style={{
            fontSize: theme.typography.fontSize.xl,
            fontWeight: theme.typography.fontWeight.semibold,
            marginBottom: theme.spacing[4],
          }}
        >
          Quick Actions
        </h2>
        <QuickActions actions={quickActions} />
      </div>

      {/* Two Column Layout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: theme.spacing[6],
          marginBottom: theme.spacing[8],
        }}
      >
        {/* Progress Cards - 8 columns */}
        <div style={{ gridColumn: 'span 8' }}>
          <h2
            style={{
              fontSize: theme.typography.fontSize.xl,
              fontWeight: theme.typography.fontWeight.semibold,
              marginBottom: theme.spacing[4],
            }}
          >
            Project Progress
          </h2>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: theme.spacing[4],
            }}
          >
            <div
              onClick={() => handleSidebarNavigation('projects')}
              style={{ cursor: 'pointer' }}
            >
              <ProgressCard
                title="Q1 Goals"
                progress={67}
                total={100}
                description="Overall completion of Q1 objectives"
              />
            </div>
            <div
              onClick={() => handleSidebarNavigation('team')}
              style={{ cursor: 'pointer' }}
            >
              <ProgressCard
                title="Team Capacity"
                progress={42}
                total={50}
                description="Hours utilized this week"
              />
            </div>
          </div>
        </div>

        {/* Stats Card - 4 columns */}
        <div style={{ gridColumn: 'span 4' }}>
          <div
            onClick={() => handleSidebarNavigation('tasks')}
            style={{ cursor: 'pointer' }}
          >
            <StatCard title="Task Overview" stats={stats} />
          </div>
        </div>
      </div>

      {/* Projects Table */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing[4] }}>
          <h2
            style={{
              fontSize: theme.typography.fontSize.xl,
              fontWeight: theme.typography.fontWeight.semibold,
            }}
          >
            Recent Projects
          </h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleSidebarNavigation('projects')}
          >
            View All Projects →
          </Button>
        </div>
        <DataTable
          columns={tableColumns}
          data={tableData}
          sortable={true}
          pagination={false}
          onRowClick={(row) => {
            console.log(`Clicked project: ${row.name}`);
          }}
        />
      </div>
    </CustomMainLayout>
  )
}

export default Dashboard
