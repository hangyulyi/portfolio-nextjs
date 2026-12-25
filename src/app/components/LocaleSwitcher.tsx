'use client';

import { useState, useEffect, useTransition } from 'react';
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl';
import { setUserLocale } from '@/i18n/locale';
import { Locale } from '@/config';

export default function LocaleSwitcher() {
  const t = useTranslations('LocaleSwitcher');
  const currentLocale = useLocale();
  const [isPending, startTransition] = useTransition();
  const [locale, setLocale] = useState<Locale>(currentLocale as Locale);

  useEffect(() => {
    setLocale(currentLocale as Locale);
  }, [currentLocale]);

//   update local state to reflect new locale
  function onChange(value: Locale) {
    startTransition(() => {
      setUserLocale(value);
      setLocale(value);
    });
  }

  const handleClick = () => {
    const nextLocale = locale === 'en' ? 'kr' : 'en';
    onChange(nextLocale);
  };

  const currentIconSrc = locale === 'en' ? '/assets/kr.svg' : '/assets/ca.svg';

  return (
    <div >
      <button
        type="button"
        onClick={handleClick}
        aria-label={locale === 'en' ? t('switchToKorean') : t('switchToEnglish')}
        className={`rounded-md transition-transform hover:translate-y-[2px] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${isPending ? 'pointer-events-none opacity-60' : ''}`}
      >
        <Image  
            src={currentIconSrc} 
            alt=""
            width={50}
            height={50}
            className='w-8 h-6 rounded-md' />
      </button>
    </div>
  );
}
