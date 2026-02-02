/**
 * conditionalNode.js
 * Conditional branching node for pipeline - routes data based on evaluated conditions.
 * Creates diverging paths in the pipeline (true/false branches).
 */

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

/**
 * ConditionalNode component - Logic branching processor
 * Routes input through either true or false output based on condition evaluation
 * Allows pipelines to have conditional logic and decision paths
 * 
 * @param {string} id - Unique node identifier
 * @param {Object} data - Node configuration data from store
 * @returns {JSX.Element} - Rendered conditional node using BaseNode
 */
export const ConditionalNode = ({ id, data }) => {
  /**
   * Configuration for conditional node with dual output paths
   * Separate handles for true and false conditions on right
   */
  const config = {
    title: 'Conditional',
    icon: '🔀',
    description: 'Route based on condition',
    headerColor: '#14b8a6',
    borderColor: '#14b8a6',
    fields: [
      {
        type: 'select',
        name: 'condition',
        label: 'Condition',
        defaultValue: 'isEmpty',
        options: [
          { value: 'isEmpty', label: 'Is Empty' },
          { value: 'isNotEmpty', label: 'Is Not Empty' },
          { value: 'contains', label: 'Contains Text' },
          { value: 'matches', label: 'Matches Pattern' },
        ]
      },
      {
        type: 'text',
        name: 'conditionValue',
        label: 'Condition Value',
        defaultValue: '',
        placeholder: 'Enter condition value'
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
        id: 'true',
        style: { top: '35%' }
      },
      {
        type: 'source',
        position: Position.Right,
        id: 'false',
        style: { top: '65%' }
      }
    ],
    minWidth: 240,
    minHeight: 160,
  };

  return <BaseNode id={id} data={data} config={config} />;
};