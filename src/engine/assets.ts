// Fichiers audio du jeu (musiques et bruitages libres de droits, voir CREDITS-AUDIO.md).
// Vite les sert comme fichiers en développement, et les intègre au fichier unique
// (debug-quest.html) lors de `npm run build:single`.

function byName(files: Record<string, string>, ext: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [path, url] of Object.entries(files)) out[path.slice(path.lastIndexOf('/') + 1, -ext.length)] = url;
  return out;
}

/** Musiques : clé (nom du fichier sans extension) -> URL. */
export const MUSIC_URLS = byName(
  import.meta.glob('../audio/music/*.mp3', { eager: true, query: '?url', import: 'default' }) as Record<string, string>,
  '.mp3',
);

/** Bruitages : clé -> URL. */
export const SFX_URLS = byName(
  import.meta.glob('../audio/sfx/*.wav', { eager: true, query: '?url', import: 'default' }) as Record<string, string>,
  '.wav',
);
