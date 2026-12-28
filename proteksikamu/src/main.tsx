import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/sansita/latin-800.css';
import '@fontsource-variable/plus-jakarta-sans/wght.css';
import './gaya.css';
import { App } from './App';

const akar = document.getElementById('root')!;
const app = <BrowserRouter><App /></BrowserRouter>;
if (akar.firstElementChild) hydrateRoot(akar, app);
else createRoot(akar).render(app);
