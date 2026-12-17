import {Capacitor} from '@capacitor/core';
import {
  AdMob,
  BannerAdPosition,
  BannerAdSize,
} from '@capacitor-community/admob';
import {useEffect} from 'react';

const ANDROID_TEST_BANNER_ID = 'ca-app-pub-3940256099942544/6300978111';

export function useNativeAdMobBanner() {
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    let active = true;
    const showBanner = async () => {
      await AdMob.initialize({initializeForTesting: true});
      if (!active) return;

      await AdMob.showBanner({
        adId: ANDROID_TEST_BANNER_ID,
        adSize: BannerAdSize.ADAPTIVE_BANNER,
        position: BannerAdPosition.BOTTOM_CENTER,
        isTesting: true,
        margin: 0,
      });
    };

    showBanner().catch((error: unknown) => {
      console.error('Failed to show native AdMob test banner:', error);
    });

    return () => {
      active = false;
      AdMob.removeBanner().catch((error: unknown) => {
        console.warn('Failed to remove native AdMob banner:', error);
      });
    };
  }, []);
}
