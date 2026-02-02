/**
 * aggregatorNode.js
 * Aggregator node for pipeline - combines multiple inputs into a single output.
 * Supports concatenation, object merging, and numeric aggregation operations.
 */

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

/**
 * AggregatorNode component - Multi-input data aggregation processor
 * Combines up to 3 separate inputs using the selected aggregation strategy
 * Outputs the aggregated result for downstream nodes
 * 
 * @param {string} id - Unique node identifier
 * @param {Object} data - Node configuration data from store
 * @returns {JSX.Element} - Rendered aggregator node using BaseNode
 */
export const AggregatorNode = ({ id, data }) => {
  /**
   * Configuration for aggregator node with multiple input handles
   * Three separate input handles at different vertical positions
   */
  const config = {
    title: 'Aggregator',
    icon: '📊',
    description: 'Combine multiple inputs',
    headerColor: '#6366f1',
    borderColor: '#6366f1',
    fields: [
      {
        type: 'select',
        name: 'aggregationType',
        label: 'Aggregation Type',
        defaultValue: 'concat',
        options: [
          { value: 'concat', label: 'Concatenate' },
          { value: 'merge', label: 'Merge Objects' },
          { value: 'sum', label: 'Sum Numbers' },
          { value: 'average', label: 'Average' },
        ]
      },
      {
        type: 'text',
        name: 'separator',
        label: 'Separator',
        defaultValue: ', ',
        placeholder: 'Separator for concat'
      }
    ],
    handles: [
      {
        type: 'target',
        position: Position.Left,
        id: 'input1',
        style: { top: '30%' }
      },
      {
        type: 'target',
        position: Position.Left,
        id: 'input2',
        style: { top: '50%' }
      },
      {
        type: 'target',
        position: Position.Left,
        id: 'input3',
        style: { top: '70%' }
      },
      {
        type: 'source',
        position: Position.Right,
        id: 'output',
      }
    ],
    minWidth: 240,
    minHeight: 160,
  };

  return <BaseNode id={id} data={data} config={config} />;
};