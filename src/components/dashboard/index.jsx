import React from 'react';
import { theme } from '../../styles/tokens';
import { Card, Badge } from '../ui';

/**
 * MetricCard Component
 * For displaying key metrics on the dashboard
 * Features: value, label, trend indicator, icon
 */
export const MetricCard = ({ 
  label,
  value,
  change,
  changeType = 'increase', // 'increase' or 'decrease'
  icon,
  trend, // optional trend chart data
  isPositive = true,
}) => {
  const cardStyles = {
    padding: theme.spacing[6],
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.background.secondary,
    border: `1px solid ${theme.colors.border.light}`,
  };

  const labelStyles = {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    fontWeight: theme.typography.fontWeight.medium,
    marginBottom: theme.spacing[2],
  };

  const valueStyles = {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  };

  const changeStyles = {
    fontSize: theme.typography.fontSize.sm,
    color: isPositive ? theme.colors.success.main : theme.colors.error.main,
    fontWeight: theme.typography.fontWeight.medium,
  };

  return (
    <div style={cardStyles}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <div style={labelStyles}>{label}</div>
          <div style={valueStyles}>{value}</div>
          {change && (
            <div style={changeStyles}>
              {isPositive ? '↑' : '↓'} {change}
            </div>
          )}
        </div>
        {icon && (
          <div
            style={{
              fontSize: theme.typography.fontSize['2xl'],
              opacity: 0.5,
            }}
          >
            {icon}
          </div>
        )}
      </div>
      {/* Optional mini trend chart */}
      {trend && (
        <div style={{ marginTop: theme.spacing[4], height: '40px' }}>
          {/* Implement mini chart based on dashboard */}
        </div>
      )}
    </div>
  );
};

/**
 * StatCard Component
 * Alternative stat display with different layout
 */
export const StatCard = ({ title, stats }) => {
  const cardStyles = {
    padding: theme.spacing[6],
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.background.secondary,
    border: `1px solid ${theme.colors.border.light}`,
  };

  const titleStyles = {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[4],
  };

  const statItemStyles = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: `${theme.spacing[3]} 0`,
    borderBottom: `1px solid ${theme.colors.border.light}`,
  };

  return (
    <div style={cardStyles}>
      <h3 style={titleStyles}>{title}</h3>
      <div>
        {stats.map((stat, index) => (
          <div
            key={index}
            style={{
              ...statItemStyles,
              borderBottom: index === stats.length - 1 ? 'none' : statItemStyles.borderBottom,
            }}
          >
            <span style={{ color: theme.colors.text.secondary }}>{stat.label}</span>
            <span style={{ fontWeight: theme.typography.fontWeight.semibold }}>
              {stat.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * ActivityFeed Component
 * For displaying recent activities/notifications
 */
export const ActivityFeed = ({ activities, maxItems = 5 }) => {
  const feedStyles = {
    padding: theme.spacing[6],
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.background.secondary,
    border: `1px solid ${theme.colors.border.light}`,
  };

  const titleStyles = {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[4],
  };

  const activityItemStyles = {
    display: 'flex',
    gap: theme.spacing[3],
    padding: `${theme.spacing[3]} 0`,
    borderBottom: `1px solid ${theme.colors.border.light}`,
  };

  const activityIconStyles = {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: theme.colors.primary[100],
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  };

  return (
    <div style={feedStyles}>
      <h3 style={titleStyles}>Recent Activity</h3>
      <div>
        {activities.slice(0, maxItems).map((activity, index) => (
          <div
            key={index}
            style={{
              ...activityItemStyles,
              borderBottom: index === maxItems - 1 ? 'none' : activityItemStyles.borderBottom,
            }}
          >
            <div style={activityIconStyles}>
              {activity.icon || '•'}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: theme.typography.fontSize.sm, marginBottom: theme.spacing[1] }}>
                {activity.message}
              </div>
              <div style={{ fontSize: theme.typography.fontSize.xs, color: theme.colors.text.secondary }}>
                {activity.timestamp}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * ProgressCard Component
 * For showing progress on tasks/goals
 */
export const ProgressCard = ({ title, progress, total, description }) => {
  const percentage = (progress / total) * 100;

  const cardStyles = {
    padding: theme.spacing[6],
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.background.secondary,
    border: `1px solid ${theme.colors.border.light}`,
  };

  const titleStyles = {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  };

  const progressBarBgStyles = {
    width: '100%',
    height: '8px',
    backgroundColor: theme.colors.neutral[200],
    borderRadius: theme.borderRadius.full,
    overflow: 'hidden',
    marginTop: theme.spacing[3],
  };

  const progressBarFillStyles = {
    height: '100%',
    backgroundColor: theme.colors.primary[500],
    width: `${percentage}%`,
    transition: `width ${theme.transitions.duration.slow} ${theme.transitions.timing.ease}`,
  };

  return (
    <div style={cardStyles}>
      <h3 style={titleStyles}>{title}</h3>
      {description && (
        <p style={{ fontSize: theme.typography.fontSize.sm, color: theme.colors.text.secondary }}>
          {description}
        </p>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: theme.spacing[2] }}>
        <span style={{ fontSize: theme.typography.fontSize.sm, color: theme.colors.text.secondary }}>
          {progress} of {total}
        </span>
        <span style={{ fontSize: theme.typography.fontSize.sm, fontWeight: theme.typography.fontWeight.semibold }}>
          {percentage.toFixed(0)}%
        </span>
      </div>
      <div style={progressBarBgStyles}>
        <div style={progressBarFillStyles} />
      </div>
    </div>
  );
};

/**
 * QuickActions Component
 * For common actions on the dashboard
 */
export const QuickActions = ({ actions }) => {
  const containerStyles = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: theme.spacing[4],
  };

  const actionCardStyles = {
    padding: theme.spacing[4],
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.background.secondary,
    border: `1px solid ${theme.colors.border.light}`,
    cursor: 'pointer',
    transition: `all ${theme.transitions.duration.fast} ${theme.transitions.timing.ease}`,
    textAlign: 'center',
  };

  return (
    <div style={containerStyles}>
      {actions.map((action, index) => (
        <div
          key={index}
          style={actionCardStyles}
          onClick={action.onClick}
        >
          <div
            style={{
              fontSize: theme.typography.fontSize['3xl'],
              marginBottom: theme.spacing[2],
            }}
          >
            {action.icon}
          </div>
          <div
            style={{
              fontSize: theme.typography.fontSize.sm,
              fontWeight: theme.typography.fontWeight.medium,
              color: theme.colors.text.primary,
            }}
          >
            {action.label}
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * DataTable Component (Enhanced)
 * For displaying tabular data with sorting, filtering, pagination
 */
export const DataTable = ({ 
  data,
  columns,
  onRowClick,
  sortable = true,
  pagination = true,
  rowsPerPage = 10,
}) => {
  const [currentPage, setCurrentPage] = React.useState(1);
  const [sortConfig, setSortConfig] = React.useState({ key: null, direction: 'asc' });

  const tableStyles = {
    width: '100%',
    borderCollapse: 'separate',
    borderSpacing: 0,
    backgroundColor: theme.colors.background.secondary,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    border: `1px solid ${theme.colors.border.light}`,
  };

  const thStyles = {
    padding: `${theme.spacing[3]} ${theme.spacing[4]}`,
    textAlign: 'left',
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.secondary,
    backgroundColor: theme.colors.background.tertiary,
    borderBottom: `1px solid ${theme.colors.border.light}`,
  };

  const tdStyles = {
    padding: `${theme.spacing[3]} ${theme.spacing[4]}`,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.primary,
    borderBottom: `1px solid ${theme.colors.border.light}`,
  };

  // Sorting logic
  const sortedData = React.useMemo(() => {
    if (!sortConfig.key) return data;

    return [...data].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [data, sortConfig]);

  // Pagination logic
  const paginatedData = React.useMemo(() => {
    if (!pagination) return sortedData;
    const startIndex = (currentPage - 1) * rowsPerPage;
    return sortedData.slice(startIndex, startIndex + rowsPerPage);
  }, [sortedData, currentPage, rowsPerPage, pagination]);

  const totalPages = Math.ceil(data.length / rowsPerPage);

  const handleSort = (key) => {
    if (!sortable) return;
    
    setSortConfig((current) => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  return (
    <div>
      <table style={tableStyles}>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th
                key={index}
                style={{
                  ...thStyles,
                  cursor: sortable && column.sortable !== false ? 'pointer' : 'default',
                }}
                onClick={() => column.sortable !== false && handleSort(column.key)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing[2] }}>
                  {column.label}
                  {sortable && column.sortable !== false && sortConfig.key === column.key && (
                    <span>{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              style={{
                cursor: onRowClick ? 'pointer' : 'default',
                transition: `background-color ${theme.transitions.duration.fast}`,
              }}
              onClick={() => onRowClick && onRowClick(row)}
            >
              {columns.map((column, colIndex) => (
                <td key={colIndex} style={tdStyles}>
                  {column.render ? column.render(row[column.key], row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {pagination && totalPages > 1 && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: theme.spacing[4],
            borderTop: `1px solid ${theme.colors.border.light}`,
          }}
        >
          <div style={{ fontSize: theme.typography.fontSize.sm, color: theme.colors.text.secondary }}>
            Showing {(currentPage - 1) * rowsPerPage + 1} to{' '}
            {Math.min(currentPage * rowsPerPage, data.length)} of {data.length} entries
          </div>
          <div style={{ display: 'flex', gap: theme.spacing[2] }}>
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              style={{
                padding: `${theme.spacing[2]} ${theme.spacing[3]}`,
                border: `1px solid ${theme.colors.border.main}`,
                borderRadius: theme.borderRadius.base,
                backgroundColor: theme.colors.background.primary,
                cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                opacity: currentPage === 1 ? 0.5 : 1,
              }}
            >
              Previous
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              style={{
                padding: `${theme.spacing[2]} ${theme.spacing[3]}`,
                border: `1px solid ${theme.colors.border.main}`,
                borderRadius: theme.borderRadius.base,
                backgroundColor: theme.colors.background.primary,
                cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                opacity: currentPage === totalPages ? 0.5 : 1,
              }}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default {
  MetricCard,
  StatCard,
  ActivityFeed,
  ProgressCard,
  QuickActions,
  DataTable,
};
