import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#1a1a1a',
            color: '#f0ece4',
            border: '1px solid #2e2e2e',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.9rem',
          },
          success: { iconTheme: { primary: '#e8c547', secondary: '#0f0f0f' } },
          error:   { iconTheme: { primary: '#e05252', secondary: '#fff' } },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
);
