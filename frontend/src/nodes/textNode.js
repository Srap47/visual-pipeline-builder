/**
 * textNode.js
 * Text template node with dynamic variable support.
 * Allows composition of text with variable interpolation using {{variableName}} syntax.
 * Automatically creates input handles for each detected variable.
 */

import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';

/**
 * TextNode component - Template string processor
 * Features:
 * - Dynamic variable detection from {{variable}} syntax
 * - Auto-resizing textarea based on content
 * - Dynamic input handle generation for each variable
 * - Real-time content analysis
 * 
 * @param {string} id - Unique node identifier
 * @param {Object} data - Node data including text content
 * @returns {JSX.Element} - Rendered text node with dynamic handles
 */
export const TextNode = ({ id, data }) => {
  // Textarea content with support for {{variable}} syntax
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  
  // Array of unique variable names extracted from text
  const [variables, setVariables] = useState([]);
  
  // Reference to textarea for dynamic sizing
  const textareaRef = useRef(null);

  /**
   * Extract variables from text using regex pattern
   * Looks for {{variableName}} and creates input handles for each
   * Deduplicates variables if they appear multiple times
   */
  useEffect(() => {
    const variablePattern = /\{\{(\s*\w+\s*)\}\}/g;
    const matches = [...currText.matchAll(variablePattern)];
    const foundVariables = matches.map(match => match[1].trim());
    // Remove duplicates by converting to Set and back to Array
    const uniqueVariables = [...new Set(foundVariables)];
    setVariables(uniqueVariables);
  }, [currText]);

  /**
   * Auto-resize textarea to fit content
   * Dynamically adjust height as user types
   */
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [currText]);

  /**
   * Update text state on user input
   * @param {Event} e - Change event from textarea
   */
  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  /**
   * Calculate node width based on longest line of text
   * Prevents horizontal overflow and maintains readability
   * @returns {number} - Width in pixels
   */
  const calculateWidth = () => {
    const baseWidth = 220;
    const charWidth = 7;
    const lines = currText.split('\n');
    const maxLineLength = Math.max(...lines.map(line => line.length), 10);
    return Math.max(baseWidth, Math.min(maxLineLength * charWidth + 60, 500));
  };

  /**
   * Calculate node height based on content and number of variables
   * Each variable gets an input handle which affects node height
   * @returns {number} - Height in pixels
   */
  const calculateHeight = () => {
    const baseHeight = 120;
    const lineHeight = 20;
    const lines = currText.split('\n').length;
    const variableHandles = variables.length * 25;
    return Math.max(baseHeight, lineHeight * Math.max(lines, 3) + 70 + variableHandles);
  };

  return (
    <div style={{
      width: calculateWidth(),
      minHeight: calculateHeight(),
      border: '2px solid #f59e0b',
      borderRadius: '8px',
      backgroundColor: '#ffffff',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      {/* Header Section */}
      <div style={{
        backgroundColor: '#f59e0b',
        color: '#ffffff',
        padding: '10px 12px',
        fontWeight: 600,
        fontSize: '14px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}>
        <span style={{ fontSize: '16px' }}>📝</span>
        <span>Text</span>
      </div>

      {/* Body Section - Text Input */}
      <div style={{ padding: '12px' }}>
        <label style={{ display: 'block' }}>
          <span style={{
            display: 'block',
            fontSize: '12px',
            fontWeight: 500,
            marginBottom: '4px',
            color: '#374151'
          }}>
            Text:
          </span>
          <textarea
            ref={textareaRef}
            value={currText}
            onChange={handleTextChange}
            placeholder="Enter text... Use {{variableName}} for dynamic inputs"
            style={{
              width: '100%',
              padding: '8px',
              border: '1px solid #d1d5db',
              borderRadius: '4px',
              fontSize: '13px',
              boxSizing: 'border-box',
              resize: 'none',
              overflow: 'hidden',
              minHeight: '60px',
              fontFamily: 'monospace',
            }}
          />
        </label>

        {/* Variable Display Section */}
        {variables.length > 0 && (
          <div style={{
            marginTop: '10px',
            fontSize: '11px',
            color: '#6b7280',
          }}>
            <strong>Variables:</strong> {variables.join(', ')}
          </div>
        )}
      </div>

      {/* Input Handles - Created dynamically for each variable */}
      {variables.map((variable, index) => (
        <Handle
          key={variable}
          type="target"
          position={Position.Left}
          id={`${id}-${variable}`}
          style={{
            top: `${50 + (index * 25)}px`,
            backgroundColor: '#f59e0b',
            width: '12px',
            height: '12px',
            border: '2px solid #ffffff',
          }}
        />
      ))}

      {/* Output Handle - Sends processed text downstream */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{
          backgroundColor: '#10b981',
          width: '12px',
          height: '12px',
          border: '2px solid #ffffff',
        }}
      />
    </div>
  );
};