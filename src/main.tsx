import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {registerWebMcpTools} from './webmcp';
import './index.css';

// Register WebMCP tools on page load (no-op without navigator.modelContext).
registerWebMcpTools();

createRoot(document.getElementById('root')!).render(<App />);
