/**
 * ui.js
 * Main React Flow canvas and drag-drop interface for the pipeline builder.
 * Displays the interactive area where users build their pipelines by connecting nodes.
 */

import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { FilterNode } from './nodes/filterNode';
import { TransformNode } from './nodes/transformNode';
import { DelayNode } from './nodes/delayNode';
import { ConditionalNode } from './nodes/conditionalNode';
import { AggregatorNode } from './nodes/aggregatorNode';
import 'reactflow/dist/style.css';

// Snap grid size for node positioning alignment
const gridSize = 20;

// ReactFlow pro options (hide attribution in demo)
const proOptions = { hideAttribution: true };

/**
 * Node type registry mapping string keys to React components
 * Used by ReactFlow to render the correct component for each node type
 */
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  filter: FilterNode,
  transform: TransformNode,
  delay: DelayNode,
  conditional: ConditionalNode,
  aggregator: AggregatorNode,
};

/**
 * Selector function for Zustand store (with shallow equality)
 * Only re-renders when these specific values change
 */
const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

/**
 * PipelineUI component
 * Main canvas area where users create and manage their pipeline
 */
export const PipelineUI = () => {
    // Reference to the React Flow container for calculating drop position
    const reactFlowWrapper = useRef(null);
    
    // ReactFlow instance for projecting coordinates from screen to canvas space
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    
    // Extract state and actions from store
    const {
      nodes,
      edges,
      getNodeID,
      addNode,
      onNodesChange,
      onEdgesChange,
      onConnect
    } = useStore(selector, shallow);

    /**
     * Creates initial data object for new nodes
     * @param {string} nodeID - Unique ID for the node
     * @param {string} type - Node type identifier
     * @returns {Object} - Initial node data object
     */
    const getInitNodeData = (nodeID, type) => {
      let nodeData = { id: nodeID, nodeType: `${type}` };
      return nodeData;
    }

    /**
     * Handles dropping nodes from the palette onto the canvas
     * Creates new node at the drop position and adds it to the pipeline
     * @param {DragEvent} event - Browser drag drop event
     */
    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            // Validate dropped data contains node type
            if (typeof type === 'undefined' || !type) {
              return;
            }
      
            // Project screen coordinates to canvas coordinates
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });
            
            // Create new node object
            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: getInitNodeData(nodeID, type),
            };
      
            addNode(newNode);
          }
        },
        [reactFlowInstance, getNodeID, addNode]
    );

    /**
     * Handles drag over canvas to enable drop
     * @param {DragEvent} event - Browser drag event
     */
    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
        <>
        <div ref={reactFlowWrapper} style={{
            width: '100vw', 
            height: '70vh',
            backgroundColor: '#fafafa',
            border: '2px solid #e5e7eb',
            borderRadius: '8px',
            overflow: 'hidden'
        }}>
            {/* ReactFlow Canvas */}
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                nodeTypes={nodeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                connectionLineType='smoothstep'
                defaultEdgeOptions={{
                    style: { strokeWidth: 2, stroke: '#3b82f6' },
                    animated: true,
                }}
            >
                {/* Background grid for visual reference */}
                <Background 
                    color="#d1d5db" 
                    gap={gridSize}
                    variant="dots"
                />
                
                {/* Zoom and pan controls */}
                <Controls 
                    style={{
                        button: {
                            backgroundColor: '#ffffff',
                            borderColor: '#e5e7eb',
                        }
                    }}
                />
                
                {/* Mini map for navigation */}
                <MiniMap 
                    nodeColor={(node) => {
                        const colors = {
                            customInput: '#10b981',
                            customOutput: '#ef4444',
                            llm: '#8b5cf6',
                            text: '#f59e0b',
                            filter: '#06b6d4',
                            transform: '#ec4899',
                            delay: '#f97316',
                            conditional: '#14b8a6',
                            aggregator: '#6366f1',
                        };
                        return colors[node.type] || '#3b82f6';
                    }}
                    style={{
                        backgroundColor: '#f9fafb',
                        border: '2px solid #e5e7eb',
                    }}
                />
            </ReactFlow>
        </div>
        </>
    )
}