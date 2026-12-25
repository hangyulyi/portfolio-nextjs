'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

interface ThemeFaviconProps {
  alt?: string;
  className?: string;
  height: number;
  width: number;
}

export default function ThemeFavicon({ alt = '', className, height, width }: ThemeFaviconProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const updateSiteTheme = () => setIsDark(document.documentElement.classList.contains('dark'));
    updateSiteTheme();

    const observer = new MutationObserver(updateSiteTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return (
    <Image
      src={isDark ? '/favicon-dark.ico' : '/favicon-light.ico'}
      alt={alt}
      width={width}
      height={height}
      className={className}
    />
  );
}
