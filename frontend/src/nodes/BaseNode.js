/**
 * BaseNode.js
 * Reusable base component for all pipeline nodes.
 * Provides a flexible, configuration-driven abstraction that supports:
 * - Dynamic field rendering (text, select, checkbox, number, textarea)
 * - Configurable styling (colors, sizes, headers)
 * - Handle positioning for connections
 * - Centralized node layout logic
 */

import { useState, useEffect } from 'react';
import { Handle, Position } from 'reactflow';

/**
 * BaseNode component - Universal node renderer
 * 
 * @param {string} id - Unique node identifier
 * @param {Object} data - Node data/state from store
 * @param {Object} config - Configuration object defining node behavior and appearance
 * @param {string} config.title - Display title of the node
 * @param {Array} config.fields - Array of field configurations for node inputs
 * @param {Array} config.handles - Array of handle configurations for connections
 * @param {string} config.icon - Emoji/icon for header display
 * @param {string} config.description - Optional helper text
 * @param {number} config.minWidth - Minimum node width
 * @param {number} config.minHeight - Minimum node height
 * @param {string} config.headerColor - Header background color
 * @param {string} config.borderColor - Border color
 * 
 * @returns {JSX.Element} - Complete rendered node with fields and handles
 */
export const BaseNode = ({ id, data, config }) => {
  const {
    title,
    fields = [],
    handles = [],
    description,
    icon,
    minWidth = 200,
    minHeight = 80,
    backgroundColor = '#ffffff',
    borderColor = '#3b82f6',
    borderWidth = 2,
    headerColor = '#3b82f6',
    headerTextColor = '#ffffff',
  } = config;

  /**
   * Initialize field values from config and data
   * Creates reactive state for all field inputs
   */
  const [fieldValues, setFieldValues] = useState(() => {
    const initialState = {};
    fields.forEach(field => {
      initialState[field.name] = data?.[field.name] || field.defaultValue || '';
    });
    return initialState;
  });

  /**
   * Updates field value and triggers optional onChange callback
   * @param {string} fieldName - Name of field to update
   * @param {*} value - New value for the field
   */
  const handleFieldChange = (fieldName, value) => {
    setFieldValues(prev => ({
      ...prev,
      [fieldName]: value
    }));
    
    // Call onChange callback if provided in field config
    const field = fields.find(f => f.name === fieldName);
    if (field?.onChange) {
      field.onChange(value, id);
    }
  };

  return (
    <div style={{
      minWidth,
      minHeight,
      border: `${borderWidth}px solid ${borderColor}`,
      borderRadius: '8px',
      backgroundColor,
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      {/* Header Section - Title and Icon */}
      <div style={{
        backgroundColor: headerColor,
        color: headerTextColor,
        padding: '10px 12px',
        fontWeight: 600,
        fontSize: '14px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}>
        {icon && <span style={{ fontSize: '16px' }}>{icon}</span>}
        <span>{title}</span>
      </div>

      {/* Body Section - Description and Fields */}
      <div style={{ padding: '12px' }}>
        {/* Optional Description Text */}
        {description && (
          <div style={{
            fontSize: '12px',
            color: '#6b7280',
            marginBottom: '10px',
            fontStyle: 'italic'
          }}>
            {description}
          </div>
        )}

        {/* Dynamic Field Rendering */}
        {fields.map((field, index) => (
          <div key={index} style={{ marginBottom: '10px' }}>
            {/* Text Input Field */}
            {field.type === 'text' && (
              <label style={{ display: 'block' }}>
                <span style={{
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: 500,
                  marginBottom: '4px',
                  color: '#374151'
                }}>
                  {field.label}:
                </span>
                <input
                  type="text"
                  value={fieldValues[field.name]}
                  onChange={(e) => handleFieldChange(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  style={{
                    width: '100%',
                    padding: '6px 8px',
                    border: '1px solid #d1d5db',
                    borderRadius: '4px',
                    fontSize: '13px',
                    boxSizing: 'border-box',
                  }}
                />
              </label>
            )}

            {/* Textarea Field */}
            {field.type === 'textarea' && (
              <label style={{ display: 'block' }}>
                <span style={{
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: 500,
                  marginBottom: '4px',
                  color: '#374151'
                }}>
                  {field.label}:
                </span>
                <textarea
                  value={fieldValues[field.name]}
                  onChange={(e) => handleFieldChange(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  rows={field.rows || 3}
                  style={{
                    width: '100%',
                    padding: '6px 8px',
                    border: '1px solid #d1d5db',
                    borderRadius: '4px',
                    fontSize: '13px',
                    boxSizing: 'border-box',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                  }}
                />
              </label>
            )}

            {/* Dropdown Select Field */}
            {field.type === 'select' && (
              <label style={{ display: 'block' }}>
                <span style={{
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: 500,
                  marginBottom: '4px',
                  color: '#374151'
                }}>
                  {field.label}:
                </span>
                <select
                  value={fieldValues[field.name]}
                  onChange={(e) => handleFieldChange(field.name, e.target.value)}
                  style={{
                    width: '100%',
                    padding: '6px 8px',
                    border: '1px solid #d1d5db',
                    borderRadius: '4px',
                    fontSize: '13px',
                    backgroundColor: '#ffffff',
                    boxSizing: 'border-box',
                  }}
                >
                  {field.options.map((option, i) => (
                    <option key={i} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            )}

            {/* Number Input Field */}
            {field.type === 'number' && (
              <label style={{ display: 'block' }}>
                <span style={{
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: 500,
                  marginBottom: '4px',
                  color: '#374151'
                }}>
                  {field.label}:
                </span>
                <input
                  type="number"
                  value={fieldValues[field.name]}
                  onChange={(e) => handleFieldChange(field.name, e.target.value)}
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  placeholder={field.placeholder}
                  style={{
                    width: '100%',
                    padding: '6px 8px',
                    border: '1px solid #d1d5db',
                    borderRadius: '4px',
                    fontSize: '13px',
                    boxSizing: 'border-box',
                  }}
                />
              </label>
            )}

            {/* Checkbox Field */}
            {field.type === 'checkbox' && (
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer'
              }}>
                <input
                  type="checkbox"
                  checked={fieldValues[field.name]}
                  onChange={(e) => handleFieldChange(field.name, e.target.checked)}
                  style={{ cursor: 'pointer' }}
                />
                <span style={{ fontSize: '13px', color: '#374151' }}>
                  {field.label}
                </span>
              </label>
            )}
          </div>
        ))}
      </div>

      {/* Connection Handles */}
      {handles.map((handle, index) => (
        <Handle
          key={index}
          type={handle.type}
          position={handle.position}
          id={`${id}-${handle.id}`}
          style={{
            ...handle.style,
            backgroundColor: handle.type === 'source' ? '#10b981' : '#3b82f6',
            width: '12px',
            height: '12px',
            border: '2px solid #ffffff',
          }}
        />
      ))}
    </div>
  );
};