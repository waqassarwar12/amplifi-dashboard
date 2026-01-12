import React from 'react';
import { theme } from '../../styles/tokens';

/**
 * Button Component
 * Variants: primary, secondary, ghost, outline, danger
 * Sizes: sm, md, lg
 * States: default, hover, active, disabled, loading
 */
export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  loading = false,
  fullWidth = false,
  onClick,
  type = 'button',
  className = '',
  ...props 
}) => {
  // Extract styles from dashboard and implement here
  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.borderRadius.base,
    fontWeight: theme.typography.fontWeight.medium,
    transition: `all ${theme.transitions.duration.base} ${theme.transitions.timing.ease}`,
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    width: fullWidth ? '100%' : 'auto',
  };

  // Size variants - fill from dashboard
  const sizeStyles = {
    sm: {
      padding: `${theme.spacing[2]} ${theme.spacing[3]}`,
      fontSize: theme.typography.fontSize.sm,
      height: '__px', // Extract from dashboard
    },
    md: {
      padding: `${theme.spacing[2.5]} ${theme.spacing[4]}`,
      fontSize: theme.typography.fontSize.base,
      height: '__px', // Extract from dashboard
    },
    lg: {
      padding: `${theme.spacing[3]} ${theme.spacing[6]}`,
      fontSize: theme.typography.fontSize.lg,
      height: '__px', // Extract from dashboard
    },
  };

  // Variant styles - fill from dashboard
  const variantStyles = {
    primary: {
      backgroundColor: theme.colors.primary[500],
      color: theme.colors.text.inverse,
      border: 'none',
      // hover state
      ':hover': {
        backgroundColor: theme.colors.primary[600],
      },
    },
    secondary: {
      backgroundColor: theme.colors.secondary[500],
      color: theme.colors.text.inverse,
      border: 'none',
    },
    ghost: {
      backgroundColor: 'transparent',
      color: theme.colors.text.primary,
      border: 'none',
    },
    outline: {
      backgroundColor: 'transparent',
      color: theme.colors.primary[500],
      border: `1px solid ${theme.colors.border.main}`,
    },
    danger: {
      backgroundColor: theme.colors.error.main,
      color: theme.colors.text.inverse,
      border: 'none',
    },
  };

  const combinedStyles = {
    ...baseStyles,
    ...sizeStyles[size],
    ...variantStyles[variant],
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      style={combinedStyles}
      className={className}
      {...props}
    >
      {loading ? (
        <>
          <span style={{ marginRight: theme.spacing[2] }}>
            {/* Loading spinner - implement based on dashboard */}
            ⟳
          </span>
          {children}
        </>
      ) : (
        children
      )}
    </button>
  );
};

/**
 * Card Component
 * Variants: default, outlined, elevated
 */
export const Card = ({ 
  children, 
  variant = 'default',
  padding = true,
  className = '',
  ...props 
}) => {
  const baseStyles = {
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.background.secondary,
    padding: padding ? theme.layout.card.padding : 0,
  };

  const variantStyles = {
    default: {
      border: `1px solid ${theme.colors.border.light}`,
      boxShadow: 'none',
    },
    outlined: {
      border: `1px solid ${theme.colors.border.main}`,
      boxShadow: 'none',
    },
    elevated: {
      border: 'none',
      boxShadow: theme.boxShadow.md,
    },
  };

  const combinedStyles = {
    ...baseStyles,
    ...variantStyles[variant],
  };

  return (
    <div style={combinedStyles} className={className} {...props}>
      {children}
    </div>
  );
};

/**
 * Input Component
 * Types: text, email, password, search, number
 * States: default, focus, error, disabled
 */
export const Input = ({ 
  type = 'text',
  placeholder = '',
  value,
  onChange,
  error = false,
  disabled = false,
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = {
    width: fullWidth ? '100%' : 'auto',
    padding: `${theme.spacing[2.5]} ${theme.spacing[3]}`,
    fontSize: theme.typography.fontSize.base,
    lineHeight: theme.typography.lineHeight.normal,
    color: theme.colors.text.primary,
    backgroundColor: theme.colors.background.primary,
    border: `1px solid ${error ? theme.colors.error.main : theme.colors.border.main}`,
    borderRadius: theme.borderRadius.base,
    outline: 'none',
    transition: `all ${theme.transitions.duration.base} ${theme.transitions.timing.ease}`,
  };

  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      style={baseStyles}
      className={className}
      {...props}
    />
  );
};

/**
 * Table Component
 * Features: sorting, pagination, row selection, hover states
 */
export const Table = ({ 
  columns = [],
  data = [],
  onSort,
  sortColumn,
  sortDirection,
  className = '',
  ...props 
}) => {
  const tableStyles = {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: theme.typography.fontSize.sm,
  };

  const thStyles = {
    padding: `${theme.spacing[3]} ${theme.spacing[4]}`,
    textAlign: 'left',
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.secondary,
    backgroundColor: theme.colors.background.tertiary,
    borderBottom: `1px solid ${theme.colors.border.light}`,
  };

  const tdStyles = {
    padding: `${theme.spacing[3]} ${theme.spacing[4]}`,
    borderBottom: `1px solid ${theme.colors.border.light}`,
    color: theme.colors.text.primary,
  };

  return (
    <table style={tableStyles} className={className} {...props}>
      <thead>
        <tr>
          {columns.map((column, index) => (
            <th 
              key={index} 
              style={thStyles}
              onClick={() => column.sortable && onSort && onSort(column.key)}
            >
              {column.label}
              {column.sortable && sortColumn === column.key && (
                <span style={{ marginLeft: theme.spacing[1] }}>
                  {sortDirection === 'asc' ? '↑' : '↓'}
                </span>
              )}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {columns.map((column, colIndex) => (
              <td key={colIndex} style={tdStyles}>
                {row[column.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

/**
 * Modal Component
 * Features: overlay, close on outside click, close button, animations
 */
export const Modal = ({ 
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  className = '',
  ...props 
}) => {
  if (!isOpen) return null;

  const overlayStyles = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: theme.zIndex.modal,
  };

  const sizeMap = {
    sm: '400px',
    md: '600px',
    lg: '800px',
    xl: '1000px',
  };

  const modalStyles = {
    backgroundColor: theme.colors.background.primary,
    borderRadius: theme.borderRadius.xl,
    boxShadow: theme.boxShadow['2xl'],
    maxWidth: sizeMap[size],
    width: '90%',
    maxHeight: '90vh',
    overflow: 'auto',
  };

  const headerStyles = {
    padding: theme.spacing[6],
    borderBottom: `1px solid ${theme.colors.border.light}`,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const bodyStyles = {
    padding: theme.spacing[6],
  };

  return (
    <div style={overlayStyles} onClick={onClose}>
      <div style={modalStyles} onClick={(e) => e.stopPropagation()} className={className}>
        <div style={headerStyles}>
          <h2 style={{ margin: 0, fontSize: theme.typography.fontSize['2xl'] }}>
            {title}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: theme.typography.fontSize['2xl'],
              cursor: 'pointer',
              color: theme.colors.text.secondary,
            }}
          >
            ×
          </button>
        </div>
        <div style={bodyStyles}>{children}</div>
      </div>
    </div>
  );
};

/**
 * Badge Component
 * Variants: default, success, warning, error, info
 */
export const Badge = ({ 
  children, 
  variant = 'default',
  size = 'md',
  className = '',
  ...props 
}) => {
  const sizeStyles = {
    sm: {
      padding: `${theme.spacing[0.5]} ${theme.spacing[2]}`,
      fontSize: theme.typography.fontSize.xs,
    },
    md: {
      padding: `${theme.spacing[1]} ${theme.spacing[2.5]}`,
      fontSize: theme.typography.fontSize.sm,
    },
  };

  const variantStyles = {
    default: {
      backgroundColor: theme.colors.neutral[100],
      color: theme.colors.neutral[800],
    },
    success: {
      backgroundColor: theme.colors.success.light,
      color: theme.colors.success.dark,
    },
    warning: {
      backgroundColor: theme.colors.warning.light,
      color: theme.colors.warning.dark,
    },
    error: {
      backgroundColor: theme.colors.error.light,
      color: theme.colors.error.dark,
    },
    info: {
      backgroundColor: theme.colors.info.light,
      color: theme.colors.info.dark,
    },
  };

  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: theme.borderRadius.full,
    fontWeight: theme.typography.fontWeight.medium,
    ...sizeStyles[size],
    ...variantStyles[variant],
  };

  return (
    <span style={baseStyles} className={className} {...props}>
      {children}
    </span>
  );
};

/**
 * Dropdown Component
 * Features: searchable, multi-select, custom options
 */
export const Dropdown = ({ 
  options = [],
  value,
  onChange,
  placeholder = 'Select...',
  className = '',
  ...props 
}) => {
  const selectStyles = {
    width: '100%',
    padding: `${theme.spacing[2.5]} ${theme.spacing[3]}`,
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    backgroundColor: theme.colors.background.primary,
    border: `1px solid ${theme.colors.border.main}`,
    borderRadius: theme.borderRadius.base,
    cursor: 'pointer',
    outline: 'none',
  };

  return (
    <select
      value={value}
      onChange={onChange}
      style={selectStyles}
      className={className}
      {...props}
    >
      <option value="">{placeholder}</option>
      {options.map((option, index) => (
        <option key={index} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

/**
 * Skeleton Loader Component
 * For loading states
 */
export const Skeleton = ({ 
  width = '100%',
  height = '20px',
  borderRadius = theme.borderRadius.base,
  className = '',
  ...props 
}) => {
  const skeletonStyles = {
    width,
    height,
    borderRadius,
    backgroundColor: theme.colors.neutral[200],
    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  };

  return <div style={skeletonStyles} className={className} {...props} />;
};

export default {
  Button,
  Card,
  Input,
  Table,
  Modal,
  Badge,
  Dropdown,
  Skeleton,
};
