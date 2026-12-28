import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import '@fontsource/sansita/latin-800.css';
import '@fontsource-variable/plus-jakarta-sans/wght.css';
import './gaya.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(<MemoryRouter><App /></MemoryRouter>);
