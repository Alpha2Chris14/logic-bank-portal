import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { FlowProvider } from './context/FlowContext.jsx';
import './styles.css';
createRoot(document.getElementById('root')).render(
  <BrowserRouter><FlowProvider><App /></FlowProvider></BrowserRouter>
);
