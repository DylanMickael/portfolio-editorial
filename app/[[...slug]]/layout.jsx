import '../../site/styles.css';
import { preload } from 'react-dom';
import { partsFor } from '../../lib/site.mjs';

const theme = "(function(){var d=document.documentElement;try{var t=localStorage.getItem('dr-theme');if(t)d.dataset.theme=t;if(!localStorage.getItem('dr-ban'))d.classList.add('has-ban')}catch(e){d.classList.add('has-ban')}})()";

export default async function RootLayout({ children, params }) {
  const { slug } = await params;
  const p = partsFor(slug);
  for (const f of ['bricolage', 'geist']) preload(`/assets/${f}.woff2`, { as: 'font', type: 'font/woff2', crossOrigin: '' });
  return (
    <html lang={p.lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: theme }} />
        {p.jsonld ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: p.jsonld }} /> : null}
      </head>
      <body className={p.bodyClass || undefined} suppressHydrationWarning>{children}</body>
    </html>
  );
}
