import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { App } from './App';

export { daftarRute, meta } from './meta';
export { agenLengkap, situs } from './data/agen';
export { cariProduk } from './data/produk';
export const render = (url: string) => renderToString(<StaticRouter location={url}><App /></StaticRouter>);
