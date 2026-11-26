// Tout passe par Caddy sur la même origine (voir caddy/Caddyfile du dépôt dromnas).
// Pour tester depuis le PC sans Caddy, surcharger dans config.local.js.
export const config = {
  api: '/api',
  nas: '/nas',
  // dossier FileBrowser où vont les photos envoyées depuis l'appli
  uploadRoot: 'Fichiers/Images/PTCG/Uploads',
  // sprites Home, rangés comme dans l'ancienne appli (1G…9G / 0006.png), vus depuis
  // le dossier de l'utilisateur FileBrowser de l'appli (Fichiers/Images/PTCG)
  spritesRoot: 'Pokemon',
  nasUser: '',
  nasPassword: '',
};

try {
  const local = await import('./config.local.js');
  Object.assign(config, local.default || {});
} catch (_) {
  // pas de config.local.js : on garde les valeurs ci-dessus
}
