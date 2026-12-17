import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function usePageMeta(title: string, description = title) {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = title;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')!;
    canonical.href = new URL(pathname.replace(/\/+$/, '') || '/', new URL(canonical.href).origin).href;
    const values: Record<string, string> = {
      'name="description"': description,
      'property="og:title"': title,
      'property="og:description"': description,
      'property="og:type"': pathname.startsWith('/writing/') ? 'article' : 'website',
      'property="og:url"': canonical.href,
    };
    for (const [key, content] of Object.entries(values)) {
      document.querySelector('meta[' + key + ']')?.setAttribute('content', content);
    }
  }, [pathname, title, description]);
}
