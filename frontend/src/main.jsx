import React from 'react';
import { createRoot } from 'react-dom/client';
import AOS from 'aos';
import App from './app.jsx';
import 'aos/dist/aos.css';
import './styles/app.css';

AOS.init({
    duration: 600,
    easing: 'ease-out-cubic',
    once: true,
    offset: 40,
    disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
});

const container = document.getElementById('root');
if (container) {
    const root = createRoot(container);
    root.render(<App />);
}
