/**
 * outputNode.js
 * Output node for pipeline - represents the final output/result.
 * Allows configuration of output name and data type (Text or Image).
 */

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

/**
 * OutputNode component - Pipeline endpoint
 * Receives data from upstream nodes and outputs the final result
 * Configurable output name and type for downstream consumers
 * 
 * @param {string} id - Unique node identifier
 * @param {Object} data - Node configuration data from store
 * @returns {JSX.Element} - Rendered output node using BaseNode
 */
export const OutputNode = ({ id, data }) => {
  /**
   * Configuration object for output node
   * Single input handle on left, fields for naming and typing output
   */
  const config = {
    title: 'Output',
    icon: '📤',
    headerColor: '#ef4444',
    borderColor: '#ef4444',
    fields: [
      {
        type: 'text',
        name: 'outputName',
        label: 'Name',
        defaultValue: id.replace('customOutput-', 'output_'),
        placeholder: 'Enter output name'
      },
      {
        type: 'select',
        name: 'outputType',
        label: 'Type',
        defaultValue: 'Text',
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'Image', label: 'Image' },
        ]
      }
    ],
    handles: [
      {
        type: 'target',
        position: Position.Left,
        id: 'value',
      }
    ],
    minWidth: 220,
    minHeight: 120,
  };

  return <BaseNode id={id} data={data} config={config} />;
};