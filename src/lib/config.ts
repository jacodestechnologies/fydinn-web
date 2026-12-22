export const APP_CONFIG = {
  name: import.meta.env.VITE_APP_NAME || "MeantGo",
  supportEmail: import.meta.env.VITE_SUPPORT_EMAIL || "hello@meantgo.app",
  privacyEmail: import.meta.env.VITE_PRIVACY_EMAIL || "privacy@meantgo.app",
  downloadUrl:
    import.meta.env.VITE_DOWNLOAD_URL ||
    import.meta.env.VITE_APP_STORE_URL ||
    import.meta.env.VITE_GOOGLE_PLAY_URL ||
    "https://apps.apple.com/ng/app/meantgo/id6814640216",
  /** 1link.si smart link: Android → Google Play, iPhone → App Store, else the site. */
  smartDownloadUrl: import.meta.env.VITE_SMART_DOWNLOAD_URL || "https://get.meantgo.com/apps",
  appStoreUrl:
    import.meta.env.VITE_APP_STORE_URL || "https://apps.apple.com/ng/app/meantgo/id6814640216",
  googlePlayUrl:
    import.meta.env.VITE_GOOGLE_PLAY_URL ||
    "https://play.google.com/store/apps/details?id=com.meantgo",
};
