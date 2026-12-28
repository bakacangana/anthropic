import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/bagel-fat-one/latin-400.css';
import '@fontsource-variable/figtree/wght.css';
import './gaya.css';
import { App } from './App';
import { mulaiMencatat } from './lib/catat';

mulaiMencatat();
const akar = document.getElementById('root')!;
const app = <BrowserRouter><App /></BrowserRouter>;
if (akar.firstElementChild) hydrateRoot(akar, app);
else createRoot(akar).render(app);
