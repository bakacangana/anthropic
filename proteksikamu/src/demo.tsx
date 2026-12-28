import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import '@fontsource/bagel-fat-one/latin-400.css';
import '@fontsource-variable/figtree/wght.css';
import './gaya.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(<MemoryRouter><App /></MemoryRouter>);
