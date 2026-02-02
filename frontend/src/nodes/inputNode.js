/**
 * inputNode.js
 * Input node for pipeline - represents the starting point for data entry.
 * Allows configuration of input name and data type (Text or File).
 */

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

/**
 * InputNode component - Pipeline entry point
 * Provides fields for naming inputs and selecting input data type
 * Emits output through right-side handle for downstream nodes
 * 
 * @param {string} id - Unique node identifier
 * @param {Object} data - Node configuration data from store
 * @returns {JSX.Element} - Rendered input node using BaseNode
 */
export const InputNode = ({ id, data }) => {
  /**
   * Configuration object defining node appearance and behavior
   * Specifies fields, styling, and connection handles
   */
  const config = {
    title: 'Input',
    icon: '📥',
    headerColor: '#10b981',
    borderColor: '#10b981',
    fields: [
      {
        type: 'text',
        name: 'inputName',
        label: 'Name',
        defaultValue: id.replace('customInput-', 'input_'),
        placeholder: 'Enter input name'
      },
      {
        type: 'select',
        name: 'inputType',
        label: 'Type',
        defaultValue: 'Text',
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'File', label: 'File' },
        ]
      }
    ],
    handles: [
      {
        type: 'source',
        position: Position.Right,
        id: 'value',
      }
    ],
    minWidth: 220,
    minHeight: 120,
  };

  return <BaseNode id={id} data={data} config={config} />;
};