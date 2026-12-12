// RUMYAN1X Supabase public client configuration. Never put service_role/secret keys here.
window.RUMYAN1X_SUPABASE = {
  // Put a live Project URL and publishable (or legacy anon) key here, then set enabled: true. See SUPABASE-SETUP.md.
  enabled: false,
  url: 'https://nsecthxkabpdxaalefyc.supabase.co',
  anonKey: 'sb_publishable_AVWG0NXrfMB8tGNc0tNBmA_Ow_k56rR'
};

// Refuse to connect with a key that bypasses RLS.
(config => {
  let role = '';
  try { role = JSON.parse(atob(config.anonKey.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).role; } catch { /* not a JWT */ }
  if (!config.anonKey.startsWith('sb_secret_') && role !== 'service_role') return;
  config.enabled = false;
  console.error('supabase-config.js: secret key detected, connection disabled. Revoke this key.');
})(window.RUMYAN1X_SUPABASE);
