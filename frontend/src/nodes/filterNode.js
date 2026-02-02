/**
 * filterNode.js
 * Filter node for pipeline - filters data based on specified conditions.
 * Supports multiple filtering strategies (contains, equals, greater than, less than).
 */

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

/**
 * FilterNode component - Data filtering processor
 * Routes data through pass/fail outputs based on user-defined conditions
 * Includes case-sensitivity option for string comparisons
 * 
 * @param {string} id - Unique node identifier
 * @param {Object} data - Node configuration data from store
 * @returns {JSX.Element} - Rendered filter node using BaseNode
 */
export const FilterNode = ({ id, data }) => {
  /**
   * Configuration for filter node with dual output paths
   * Input on left, separate handles for passed and rejected data on right
   */
  const config = {
    title: 'Filter',
    icon: '🔍',
    description: 'Filter data based on conditions',
    headerColor: '#06b6d4',
    borderColor: '#06b6d4',
    fields: [
      {
        type: 'select',
        name: 'filterType',
        label: 'Filter Type',
        defaultValue: 'contains',
        options: [
          { value: 'contains', label: 'Contains' },
          { value: 'equals', label: 'Equals' },
          { value: 'greaterThan', label: 'Greater Than' },
          { value: 'lessThan', label: 'Less Than' },
        ]
      },
      {
        type: 'text',
        name: 'filterValue',
        label: 'Filter Value',
        defaultValue: '',
        placeholder: 'Enter value to filter by'
      },
      {
        type: 'checkbox',
        name: 'caseSensitive',
        label: 'Case Sensitive',
        defaultValue: false
      }
    ],
    handles: [
      {
        type: 'target',
        position: Position.Left,
        id: 'input',
      },
      {
        type: 'source',
        position: Position.Right,
        id: 'passed',
        style: { top: '40%' }
      },
      {
        type: 'source',
        position: Position.Right,
        id: 'filtered',
        style: { top: '60%' }
      }
    ],
    minWidth: 240,
    minHeight: 180,
  };

  return <BaseNode id={id} data={data} config={config} />;
};