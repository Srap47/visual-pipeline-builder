/**
 * draggableNode.js
 * Represents a single draggable node template in the toolbar.
 * Each instance represents a different node type users can add to the pipeline.
 */

/**
 * DraggableNode component
 * A styled, draggable palette item that initiates node creation when dragged onto the canvas.
 * 
 * @param {string} type - Node type identifier (e.g., 'customInput', 'llm')
 * @param {string} label - Display label shown on the palette button
 * @returns {JSX.Element} - Draggable node palette item
 */
export const DraggableNode = ({ type, label }) => {
    /**
     * Initiates drag operation and sets transfer data
     * Encodes node type for canvas drop handler to decode
     * @param {DragEvent} event - Browser drag event
     * @param {string} nodeType - Type of node being dragged
     */
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };

    /**
     * Maps node types to their corresponding color codes
     * Used for visual differentiation in the toolbar
     * @param {string} type - Node type
     * @returns {string} - Hex color code for the node type
     */
    const getNodeColor = (type) => {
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
      return colors[type] || '#3b82f6';
    };
  
    return (
      <div
        className={type}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        style={{ 
          cursor: 'grab', 
          minWidth: '90px', 
          height: '50px',
          display: 'flex', 
          alignItems: 'center', 
          borderRadius: '6px',
          backgroundColor: getNodeColor(type),
          justifyContent: 'center', 
          flexDirection: 'column',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
          transition: 'all 0.2s ease',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          userSelect: 'none'
        }} 
        draggable
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.3)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.2)';
        }}
      >
          <span style={{ 
            color: '#fff', 
            fontSize: '13px',
            fontWeight: 600
          }}>
            {label}
          </span>
      </div>
    );
  };