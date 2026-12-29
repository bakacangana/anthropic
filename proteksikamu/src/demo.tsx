import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import '@fontsource/bagel-fat-one/latin-400.css';
import '@fontsource-variable/figtree/wght.css';
import './gaya.css';
import { App } from './App';

// Di demo, ikon menuju halaman depan tiap aplikasi karena akunnya belum diisi.
const sosmed = { instagram: 'https://www.instagram.com/', tiktok: 'https://www.tiktok.com/', facebook: 'https://www.facebook.com/', youtube: 'https://www.youtube.com/' };
createRoot(document.getElementById('root')!).render(<MemoryRouter><App sosmed={sosmed} /></MemoryRouter>);
