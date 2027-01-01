// Capacitor AdMob + Local Notifications Bridge
(async function initNativePlugins() {
  try {
    const Cap = window.Capacitor;
    if (!Cap || !Cap.isNativePlatform || !Cap.isNativePlatform()) return;

    const AdMob = Cap.Plugins && Cap.Plugins.AdMob;
    if (AdMob) {
      await AdMob.initialize({ initializeForTesting: true });
      // Official Google AdMob Test Banner ID — Replace with your live AdMob Banner ID before Production:
      const BANNER_AD_UNIT_ID = 'ca-app-pub-3940256099942544/6300978111';
      await AdMob.showBanner({
        adId: BANNER_AD_UNIT_ID,
        adSize: 'ADAPTIVE_BANNER',
        position: 'BOTTOM_CENTER',
        margin: 0,
        isTesting: true
      });
    }
  } catch (err) {
    console.warn('Native plugin init skipped:', err);
  }
})();
