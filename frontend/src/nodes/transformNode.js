/**
 * transformNode.js
 * Transform node for pipeline - applies transformations to data.
 * Supports multiple transformation types (uppercase, lowercase, trim, reverse, JSON operations).
 */

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

/**
 * TransformNode component - Data transformation processor
 * Applies selected transformation to input data and outputs the result
 * Useful for format conversion and data cleanup operations
 * 
 * @param {string} id - Unique node identifier
 * @param {Object} data - Node configuration data from store
 * @returns {JSX.Element} - Rendered transform node using BaseNode
 */
export const TransformNode = ({ id, data }) => {
  /**
   * Configuration for transform node with simple input/output flow
   * User selects transformation type from dropdown
   */
  const config = {
    title: 'Transform',
    icon: '⚡',
    description: 'Transform data format',
    headerColor: '#ec4899',
    borderColor: '#ec4899',
    fields: [
      {
        type: 'select',
        name: 'transformation',
        label: 'Transformation',
        defaultValue: 'uppercase',
        options: [
          { value: 'uppercase', label: 'To Uppercase' },
          { value: 'lowercase', label: 'To Lowercase' },
          { value: 'trim', label: 'Trim Whitespace' },
          { value: 'reverse', label: 'Reverse' },
          { value: 'jsonParse', label: 'Parse JSON' },
          { value: 'jsonStringify', label: 'Stringify JSON' },
        ]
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
        id: 'output',
      }
    ],
    minWidth: 220,
    minHeight: 120,
  };

  return <BaseNode id={id} data={data} config={config} />;
};