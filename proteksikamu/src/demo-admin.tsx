import { createRoot } from 'react-dom/client';
import '@fontsource/bagel-fat-one/latin-400.css';
import '@fontsource-variable/figtree/wght.css';
import './gaya.css';
import './admin/admin.css';
import { Admin } from './admin/Admin';
import { dariContoh } from './admin/contoh';

createRoot(document.getElementById('root')!).render(<Admin ambil={dariContoh} contoh />);
