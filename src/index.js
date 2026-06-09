import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

// Import BrowserRouter from react-router-dom
import { BrowserRouter } from 'react-router-dom';
import { SiteContentProvider } from './context/SiteContentContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <BrowserRouter basename={process.env.PUBLIC_URL}>
            <SiteContentProvider>
                <App />
            </SiteContentProvider>
        </BrowserRouter>
    </React.StrictMode>
);

reportWebVitals();
