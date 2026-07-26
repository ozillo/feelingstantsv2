import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import useLenis from './hooks/useLenis';

const Root = () => {
  useLenis(); // activa scroll suave global

  return <App />;
};

ReactDOM.createRoot(document.getElementById('root')).render(<Root />);
