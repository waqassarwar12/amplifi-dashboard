import React, { useState } from 'react';
import { theme } from '../../styles/tokens';

/**
 * Header Component
 * Features: Logo, search, notifications, user menu
 * Extract exact styling from dashboard
 */
export const Header = ({ onMenuClick, user }) => {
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

  const logoStyles = {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.primary[500],
    textDecoration: 'none',
  };

  const rightSectionStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing[4],
  };

  return (
    <header style={headerStyles}>
      <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing[4] }}>
        {/* Mobile menu button */}
        <button
          onClick={onMenuClick}
          style={{
            display: 'none', // Show on mobile
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: theme.spacing[2],
          }}
        >
          ☰
        </button>
        
        {/* Logo */}
        <a href="/" style={logoStyles}>
          {/* Replace with actual logo from dashboard */}
          Project Amplifi
        </a>
      </div>

      <div style={rightSectionStyles}>
        {/* Search Bar - Extract exact styles */}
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
        >
          🔔
          {/* Notification badge if there are unread notifications */}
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
            {user?.initials || 'U'}
          </div>
          <span style={{ fontSize: theme.typography.fontSize.sm }}>
            {user?.name || 'User'}
          </span>
        </div>
      </div>
    </header>
  );
};

/**
 * Sidebar Component
 * Features: Navigation items, collapsible, active states, icons
 * Extract exact styling from dashboard
 */
export const Sidebar = ({ isOpen, onClose }) => {
  const [activeItem, setActiveItem] = useState('dashboard');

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
  };

  const navStyles = {
    padding: theme.spacing[4],
  };

  const navItemStyles = (isActive) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing[3],
    padding: `${theme.spacing[3]} ${theme.spacing[4]}`,
    borderRadius: theme.borderRadius.base,
    cursor: 'pointer',
    transition: `all ${theme.transitions.duration.fast} ${theme.transitions.timing.ease}`,
    backgroundColor: isActive ? theme.colors.primary[50] : 'transparent',
    color: isActive ? theme.colors.primary[700] : theme.colors.text.primary,
    fontWeight: isActive ? theme.typography.fontWeight.semibold : theme.typography.fontWeight.normal,
    marginBottom: theme.spacing[1],
  });

  // Navigation items - Replace with actual dashboard navigation
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'reports', label: 'Reports', icon: '📄' },
    { id: 'projects', label: 'Projects', icon: '📁' },
    { id: 'tasks', label: 'Tasks', icon: '✓' },
    { id: 'team', label: 'Team', icon: '👥' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  return (
    <aside style={sidebarStyles}>
      <nav style={navStyles}>
        {navItems.map((item) => (
          <div
            key={item.id}
            style={navItemStyles(activeItem === item.id)}
            onClick={() => setActiveItem(item.id)}
          >
            <span style={{ fontSize: theme.typography.fontSize.xl }}>
              {item.icon}
            </span>
            <span>{item.label}</span>
          </div>
        ))}
      </nav>

      {/* Sidebar footer - if dashboard has one */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: theme.spacing[4],
          borderTop: `1px solid ${theme.colors.border.light}`,
        }}
      >
        <div style={{ fontSize: theme.typography.fontSize.sm, color: theme.colors.text.secondary }}>
          Version 2.0
        </div>
      </div>
    </aside>
  );
};

/**
 * MainLayout Component
 * Combines Header, Sidebar, and content area
 */
export const MainLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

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

  return (
    <div>
      <Header 
        onMenuClick={() => setSidebarOpen(!sidebarOpen)} 
        user={{ name: 'John Doe', initials: 'JD' }}
      />
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />
      <main style={mainStyles}>
        <div style={contentStyles}>
          {children}
        </div>
      </main>
    </div>
  );
};

/**
 * PageHeader Component
 * For individual page titles and actions
 */
export const PageHeader = ({ title, subtitle, actions }) => {
  const headerStyles = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing[6],
  };

  const titleStyles = {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    margin: 0,
  };

  const subtitleStyles = {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing[1],
  };

  return (
    <div style={headerStyles}>
      <div>
        <h1 style={titleStyles}>{title}</h1>
        {subtitle && <p style={subtitleStyles}>{subtitle}</p>}
      </div>
      {actions && <div>{actions}</div>}
    </div>
  );
};

/**
 * Breadcrumbs Component
 */
export const Breadcrumbs = ({ items }) => {
  const breadcrumbsStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing[2],
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[4],
  };

  return (
    <nav style={breadcrumbsStyles}>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && <span>/</span>}
          {item.href ? (
            <a
              href={item.href}
              style={{
                color: theme.colors.text.secondary,
                textDecoration: 'none',
              }}
            >
              {item.label}
            </a>
          ) : (
            <span style={{ color: theme.colors.text.primary }}>
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default {
  Header,
  Sidebar,
  MainLayout,
  PageHeader,
  Breadcrumbs,
};
