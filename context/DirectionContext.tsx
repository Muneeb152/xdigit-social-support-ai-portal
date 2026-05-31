'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface DirectionContextValue {
  direction: 'ltr' | 'rtl';
  setDirection: (dir: 'ltr' | 'rtl') => void;
}

const DirectionContext = createContext<DirectionContextValue>({
  direction: 'ltr',
  setDirection: () => {},
});

export function DirectionProvider({ children }: { children: ReactNode }) {
  const [direction, setDirectionState] = useState<'ltr' | 'rtl'>('ltr');

  useEffect(() => {
    const saved = localStorage.getItem('xdigit_lang');
    if (saved === 'ar') {
      setDirectionState('rtl');
      document.documentElement.setAttribute('dir', 'rtl');
      document.documentElement.setAttribute('lang', 'ar');
    }
  }, []);

  function setDirection(dir: 'ltr' | 'rtl') {
    setDirectionState(dir);
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', dir === 'rtl' ? 'ar' : 'en');
  }

  return (
    <DirectionContext.Provider value={{ direction, setDirection }}>
      {children}
    </DirectionContext.Provider>
  );
}

export function useDirection() {
  return useContext(DirectionContext);
}
