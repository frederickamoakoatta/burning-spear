"use client"
import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import store, { persistor } from '../redux/store';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import Preloader from '@/components/common/Preloader';
import { loadHeroSlides } from '@/utils/heroSlides';

const MIN_LOADING_TIME = 4000;
const MAX_LOADING_TIME = 12000;

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const ReduxProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const pathname = usePathname();
  const [waitForSlides] = useState(pathname === '/');

  useEffect(() => {
    let isActive = true;

    // Load the homepage slides behind the loader so they are ready when it closes.
    const slidesReady = waitForSlides
      ? Promise.race([loadHeroSlides(), wait(MAX_LOADING_TIME)])
      : Promise.resolve();

    void Promise.all([wait(MIN_LOADING_TIME), slidesReady]).then(() => {
      if (isActive) setIsLoading(false);
    });

    return () => { isActive = false; };
  }, [waitForSlides]);

  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        {
          isLoading ?
            <>
              <Preloader />
            </>
            :
            <>
              {children}
            </>
        }
      </PersistGate>
    </Provider>
  );
};

export default ReduxProvider;
