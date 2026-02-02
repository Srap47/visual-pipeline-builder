/**
 * llmNode.js
 * LLM (Large Language Model) node for pipeline.
 * Receives system prompt and user prompt as inputs, outputs model response.
 */

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

/**
 * LLMNode component - Language model processing node
 * Accepts two separate inputs (system and prompt) and produces one output
 * Positioned at different heights to organize multiple input streams
 * 
 * @param {string} id - Unique node identifier
 * @param {Object} data - Node configuration data from store
 * @returns {JSX.Element} - Rendered LLM node using BaseNode
 */
export const LLMNode = ({ id, data }) => {
  /**
   * Configuration for LLM node with dual input handles
   * System input and prompt input at different vertical positions
   */
  const config = {
    title: 'LLM',
    icon: '🤖',
    description: 'Large Language Model',
    headerColor: '#8b5cf6',
    borderColor: '#8b5cf6',
    fields: [],
    handles: [
      {
        type: 'target',
        position: Position.Left,
        id: 'system',
        style: { top: '33%' }
      },
      {
        type: 'target',
        position: Position.Left,
        id: 'prompt',
        style: { top: '66%' }
      },
      {
        type: 'source',
        position: Position.Right,
        id: 'response',
      }
    ],
    minWidth: 200,
    minHeight: 100,
  };

  return <BaseNode id={id} data={data} config={config} />;
};