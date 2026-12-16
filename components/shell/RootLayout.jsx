// <html> for one locale: fonts, stylesheet, and the theme and banner state applied before the first paint.
import { preload } from 'react-dom';
import '@/styles/globals.css';

const beforePaint = "(function(){var d=document.documentElement;try{var t=localStorage.getItem('dr-theme');if(t)d.dataset.theme=t;if(!localStorage.getItem('dr-ban'))d.classList.add('has-ban')}catch(e){d.classList.add('has-ban')}})()";

export const viewport = {
  width: 'device-width', initialScale: 1, viewportFit: 'cover',
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f8f7f5' }, { media: '(prefers-color-scheme: dark)', color: '#13100e' }],
};

export default function RootLayout({ lang, children }) {
  for (const font of ['bricolage', 'geist']) preload(`/assets/${font}.woff2`, { as: 'font', type: 'font/woff2', crossOrigin: '' });
  return (
    <html lang={lang} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: beforePaint }} /></head>
      <body>{children}</body>
    </html>
  );
}
