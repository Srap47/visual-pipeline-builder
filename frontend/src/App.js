/**
 * App.js
 * Root component that assembles the pipeline builder application.
 * Integrates the toolbar (node palette), main canvas UI, and submit button.
 */
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

/**
 * Main application component
 * Renders the complete pipeline builder interface with a flexbox layout
 */
function App() {
  return (
    <div style={{ 
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      backgroundColor: '#f3f4f6'
    }}>
      <PipelineToolbar />
      <PipelineUI />
      <SubmitButton />
    </div>
  );
}

export default App;