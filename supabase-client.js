/* Loads the Supabase SDK on demand and returns one shared client for reviews.html and admin.html.
   The version is pinned and verified: admin.html handles a password, so a changed CDN file must not run.
   To update, change the version and recalculate the hash:
   curl -s <SDK URL> | openssl dgst -sha384 -binary | openssl base64 -A */
(() => {
  const SDK = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js';
  const HASH = 'sha384-52qrr4g2otI6DO3GY9aVkrMvpcIQmZsUFXzMF3SqV/x7cWDxfdXmNBaNj1lio1MV';
  let client;
  window.connectReviews = () => client ??= new Promise((resolve, reject) => {
    const { url, anonKey } = window.RUMYAN1X_SUPABASE;
    const script = document.createElement('script');
    script.src = SDK;
    script.integrity = HASH;
    script.crossOrigin = 'anonymous';
    script.onload = () => resolve(window.supabase.createClient(url, anonKey));
    script.onerror = () => { client = undefined; script.remove(); reject(new Error('Supabase SDK failed to load')); };
    document.head.append(script);
  });
})();
