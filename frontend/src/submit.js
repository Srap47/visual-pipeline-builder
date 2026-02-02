/**
 * submit.js
 * Submit button component that sends the pipeline to the backend for validation.
 * Analyzes the pipeline to check if it forms a valid DAG (Directed Acyclic Graph).
 */

import { useStore } from './store';

/**
 * SubmitButton component
 * Provides UI for submitting the pipeline to the backend API.
 * Displays results including node count, edge count, and DAG validation status.
 */
export const SubmitButton = () => {
    // Get current pipeline state from store
    const nodes = useStore(state => state.nodes);
    const edges = useStore(state => state.edges);

    /**
     * Submits the pipeline to backend for validation and analysis
     * Posts nodes and edges to backend API and displays results
     */
    const handleSubmit = async () => {
        try {
            // Send pipeline to backend API
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nodes, edges }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            // Parse backend response
            const data = await response.json();

            // Format results for display
            const dagStatus = data.is_dag ? '✅ Yes' : '❌ No';
            const message = `
Pipeline Analysis Results:

📊 Number of Nodes: ${data.num_nodes}
🔗 Number of Edges: ${data.num_edges}
🔄 Is DAG (Directed Acyclic Graph): ${dagStatus}

${data.is_dag ? 
    'Great! Your pipeline forms a valid DAG.' : 
    'Warning: Your pipeline contains cycles or is not a valid DAG.'}
            `.trim();

            alert(message);
        } catch (error) {
            console.error('Error submitting pipeline:', error);
            alert(`Error submitting pipeline: ${error.message}\n\nMake sure the backend server is running on http://localhost:8000`);
        }
    };

    return (
        <div style={{
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            padding: '20px',
            backgroundColor: '#f9fafb',
            borderTop: '2px solid #e5e7eb'
        }}>
            <button 
                type="submit" 
                onClick={handleSubmit}
                style={{
                    padding: '12px 32px',
                    fontSize: '15px',
                    fontWeight: 600,
                    color: '#ffffff',
                    backgroundColor: '#3b82f6',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    boxShadow: '0 2px 4px rgba(59, 130, 246, 0.3)',
                    transition: 'all 0.2s ease',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
                }}
                onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#2563eb';
                    e.target.style.transform = 'translateY(-1px)';
                    e.target.style.boxShadow = '0 4px 6px rgba(59, 130, 246, 0.4)';
                }}
                onMouseLeave={(e) => {
                    e.target.style.backgroundColor = '#3b82f6';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 2px 4px rgba(59, 130, 246, 0.3)';
                }}
            >
                Submit Pipeline
            </button>
        </div>
    );
};