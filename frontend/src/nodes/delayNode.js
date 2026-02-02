/**
 * delayNode.js
 * Delay node for pipeline - introduces time delays in execution.
 * Useful for rate limiting, throttling, or creating timed sequences.
 */

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

/**
 * DelayNode component - Execution delay processor
 * Pauses data flow for a specified duration (ms/sec/minutes)
 * Can be used for coordinating timing in complex pipelines
 * 
 * @param {string} id - Unique node identifier
 * @param {Object} data - Node configuration data from store
 * @returns {JSX.Element} - Rendered delay node using BaseNode
 */
export const DelayNode = ({ id, data }) => {
  /**
   * Configuration for delay node with numeric input
   * Users specify amount and unit of delay
   */
  const config = {
    title: 'Delay',
    icon: '⏱️',
    description: 'Add time delay to execution',
    headerColor: '#f97316',
    borderColor: '#f97316',
    fields: [
      {
        type: 'number',
        name: 'delayAmount',
        label: 'Delay Amount',
        defaultValue: 1000,
        min: 0,
        max: 60000,
        step: 100,
        placeholder: 'Milliseconds'
      },
      {
        type: 'select',
        name: 'unit',
        label: 'Unit',
        defaultValue: 'milliseconds',
        options: [
          { value: 'milliseconds', label: 'Milliseconds' },
          { value: 'seconds', label: 'Seconds' },
          { value: 'minutes', label: 'Minutes' },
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
    minHeight: 140,
  };

  return <BaseNode id={id} data={data} config={config} />;
};