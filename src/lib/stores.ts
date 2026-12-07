/*
 * Where Sakhi can be downloaded, and whether it can be yet.
 *
 * The one place the site decides this. Every download button, the site-wide band, the
 * homepage, the download modal, the closing CTA, the Resources card and the structured
 * data all read from here, so launch day is flipping one of the two flags below and
 * redeploying. Nothing else.
 *
 * Karan's rule is that a flag stays false until that app is actually live.
 *
 * App Store, checked 2026-09-24: Apple's lookup API
 * (itunes.apple.com/lookup?id=6747256551&country=in) answers with Sakhi: Menstrual
 * Companion. The old id 6742219623 was a 404; 6747256551 is the real one.
 *
 * Play Store, checked 2026-11-16: the listing for com.rachna.sakhi answers 200 as
 * "Sakhi: Menstrual Companion" with an install button, so the flag is on. It had been
 * off since the package was first uploaded. The August move to com.rachna.mysakhi,
 * made because no keystore for the original listing was on this machine, was undone by
 * resetting the upload key instead, so com.rachna.sakhi is the live package again
 * (Karan, 2026-11-15; 01-AI/Timeline.md). Android carries its own version number, 1.0
 * and versionCode 1, while iOS is on 2.0.8.
 */

export const appStoreLive = true;
export const playStoreLive = true;

export const appStoreUrl = "https://apps.apple.com/app/id6747256551";

// com.rachna.sakhi is the Android package. The site used to link
// com.galgotiasuniversity.rachnasakhi, which is the iOS bundle id and not an Android app.
export const playStoreUrl = "https://play.google.com/store/apps/details?id=com.rachna.sakhi";

/** True when at least one store can actually be downloaded from. */
export const anyStoreLive = appStoreLive || playStoreLive;

/** True when the app can be downloaded on both phones, which changes the copy. */
export const bothStoresLive = appStoreLive && playStoreLive;
