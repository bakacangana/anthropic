import { createRoot } from 'react-dom/client';
import '@fontsource/bagel-fat-one/latin-400.css';
import '@fontsource-variable/figtree/wght.css';
import '../gaya.css';
import './admin.css';
import { Admin } from './Admin';
import { dariServer } from './data';

createRoot(document.getElementById('root')!).render(<Admin ambil={dariServer} />);
