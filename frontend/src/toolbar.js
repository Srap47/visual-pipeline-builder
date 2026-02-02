/**
 * toolbar.js
 * Renders the node palette/toolbar containing draggable node templates.
 * Users drag nodes from this toolbar onto the canvas to create pipeline nodes.
 */

import { DraggableNode } from './draggableNode';

/**
 * PipelineToolbar component
 * Displays a grid of draggable node types organized into two sections:
 * - Original nodes: Input, LLM, Output, Text
 * - New nodes: Filter, Transform, Delay, Conditional, Aggregator
 */
export const PipelineToolbar = () => {
    return (
        <div style={{ 
            padding: '20px',
            backgroundColor: '#f9fafb',
            borderBottom: '2px solid #e5e7eb',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
        }}>
            <h3 style={{
                margin: '0 0 15px 0',
                fontSize: '16px',
                fontWeight: 600,
                color: '#111827',
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
            }}>
                Pipeline Nodes
            </h3>
            <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '12px' 
            }}>
                {/* Original Nodes */}
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                
                {/* New Nodes */}
                <DraggableNode type='filter' label='Filter' />
                <DraggableNode type='transform' label='Transform' />
                <DraggableNode type='delay' label='Delay' />
                <DraggableNode type='conditional' label='Conditional' />
                <DraggableNode type='aggregator' label='Aggregator' />
            </div>
        </div>
    );
};