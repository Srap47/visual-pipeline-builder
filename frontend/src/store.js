/**
 * store.js
 * Zustand state management for the pipeline builder.
 * Manages nodes, edges, and their modifications in a centralized store.
 * 
 * State includes:
 * - nodes: Array of node objects in the pipeline
 * - edges: Array of connection objects between nodes
 * - nodeIDs: Object tracking unique ID counters per node type
 */

import { create } from "zustand";
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    MarkerType,
  } from 'reactflow';

/**
 * Global Zustand store for pipeline state management
 * Provides actions for CRUD operations on nodes and edges
 */
export const useStore = create((set, get) => ({
    nodes: [],
    edges: [],
    nodeIDs: {},
    
    /**
     * Generates unique node IDs by type (e.g., 'customInput-1', 'llm-2')
     * @param {string} type - The node type to generate ID for
     * @returns {string} - Unique node ID
     */
    getNodeID: (type) => {
        const newIDs = {...get().nodeIDs};
        if (newIDs[type] === undefined) {
            newIDs[type] = 0;
        }
        newIDs[type] += 1;
        set({nodeIDs: newIDs});
        return `${type}-${newIDs[type]}`;
    },
    
    /**
     * Adds a new node to the pipeline
     * @param {Object} node - Node object with id, type, position, data
     */
    addNode: (node) => {
        set({
            nodes: [...get().nodes, node]
        });
    },
    
    /**
     * Applies node changes (move, delete, select, etc.)
     * Handler for ReactFlow node change events
     * @param {Array} changes - Array of ReactFlow node change objects
     */
    onNodesChange: (changes) => {
      set({
        nodes: applyNodeChanges(changes, get().nodes),
      });
    },
    
    /**
     * Applies edge changes (delete, etc.)
     * Handler for ReactFlow edge change events
     * @param {Array} changes - Array of ReactFlow edge change objects
     */
    onEdgesChange: (changes) => {
      set({
        edges: applyEdgeChanges(changes, get().edges),
      });
    },
    
    /**
     * Connects two nodes with an edge
     * Handler for ReactFlow connection events
     * @param {Object} connection - Connection object with source, target, sourceHandle, targetHandle
     */
    onConnect: (connection) => {
      set({
        edges: addEdge({...connection, type: 'smoothstep', animated: true, markerEnd: {type: MarkerType.Arrow, height: '20px', width: '20px'}}, get().edges),
      });
    },
    
    /**
     * Updates a specific field in a node's data
     * Used to persist node configuration changes
     * @param {string} nodeId - ID of the node to update
     * @param {string} fieldName - Name of the field to update
     * @param {*} fieldValue - New value for the field
     */
    updateNodeField: (nodeId, fieldName, fieldValue) => {
      set({
        nodes: get().nodes.map((node) => {
          if (node.id === nodeId) {
            node.data = { ...node.data, [fieldName]: fieldValue };
          }
  
          return node;
        }),
      });
    },
  }));
