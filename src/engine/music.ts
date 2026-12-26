// Pistes musicales originales au format "tracker" :
//   une note par pas ("C5", "F#4", "Bb2"), "-" = tenir, "." = silence, "|" = barre de mesure (ignorée).
//   Canal "noise" : k = grosse caisse, s = caisse claire, h = charleston, o = charleston ouvert.
// Chaque canal boucle sur sa propre longueur.
import type { Wave } from './audio';

export interface ChannelDef { wave: Wave; v: number; p: string }
export interface TrackDef { bpm: number; spb: number; loop: boolean; ch: ChannelDef[] }

export const TRACKS: Record<string, TrackDef> = {
  title: {
    bpm: 104, spb: 2, loop: true,
    ch: [
      { wave: 'p25', v: 0.1, p: `
        C5 - - G4 C5 - E5 - | A5 - - - G5 - E5 - | F5 - - E5 F5 - A5 - | G5 - - - - - . . |
        E5 - - D5 E5 - G5 - | C6 - - - B5 - A5 - | D5 - F5 - B4 - D5 - | C5 - - - - - . . ` },
      { wave: 'p12', v: 0.05, p: `
        E4 - - - G4 - - - | C5 - - - E4 - - - | A4 - - - C5 - - - | B4 - - - D5 - - - |
        G4 - - - E4 - - - | E5 - - - C5 - - - | F4 - - - G4 - - - | E4 - - - - - . . ` },
      { wave: 'tri', v: 0.22, p: `
        C3 . G2 . C3 . G2 . | A2 . E3 . A2 . E3 . | F2 . C3 . F2 . C3 . | G2 . D3 . G2 . B2 . |
        C3 . G2 . C3 . G2 . | A2 . E3 . A2 . E3 . | D3 . A2 . G2 . D3 . | C3 . G2 . C3 . . . ` },
      { wave: 'noise', v: 0.06, p: `k . h . s . h h` },
    ],
  },

  map: {
    bpm: 126, spb: 2, loop: true,
    ch: [
      { wave: 'p25', v: 0.09, p: `
        D5 . B4 . G4 . B4 . | C5 . E5 . G5 - E5 . | D5 . B4 . G4 . D5 . | F#5 - - - A5 - - . |
        G5 . E5 . B4 . E5 . | E5 . C5 . G4 . C5 . | A4 . C5 . F#5 . A5 . | G5 - - - - . . . ` },
      { wave: 'p12', v: 0.04, p: `
        . B3 . D4 . B3 . D4 | . C4 . E4 . C4 . E4 | . B3 . D4 . B3 . D4 | . A3 . D4 . F#4 . D4 |
        . B3 . E4 . G4 . E4 | . C4 . E4 . G4 . E4 | . C4 . E4 . D4 . F#4 | . B3 . D4 . G4 . . ` },
      { wave: 'tri', v: 0.22, p: `
        G2 . . G2 D3 . . . | C3 . . C3 G2 . . . | G2 . . G2 D3 . . . | D3 . . D3 A2 . . . |
        E2 . . E2 B2 . . . | C3 . . C3 G2 . . . | A2 . . A2 D3 . . . | G2 . D3 . G2 . . . ` },
      { wave: 'noise', v: 0.05, p: `k . h . s . h . | k . h k s . h h` },
    ],
  },

  battle: {
    bpm: 152, spb: 2, loop: true,
    ch: [
      { wave: 'p25', v: 0.09, p: `
        A4 . C5 . E5 . A5 . | G5 - F5 . C5 . A4 . | B4 . D5 . G5 - F5 . | E5 - - - G#4 - B4 - |
        A4 . C5 . E5 . A5 . | C6 - A5 . F5 . C5 . | D5 . G5 . B5 - A5 . | G#5 - - - E5 - - - ` },
      { wave: 'p12', v: 0.035, p: `
        A3 C4 E4 C4 A3 C4 E4 C4 | F3 A3 C4 A3 F3 A3 C4 A3 |
        G3 B3 D4 B3 G3 B3 D4 B3 | E3 G#3 B3 G#3 E3 G#3 B3 G#3 ` },
      { wave: 'tri', v: 0.24, p: `
        A2 A2 A3 A2 A2 A2 A3 A2 | F2 F2 F3 F2 F2 F2 F3 F2 |
        G2 G2 G3 G2 G2 G2 G3 G2 | E2 E2 E3 E2 E2 E2 E3 E2 ` },
      { wave: 'noise', v: 0.06, p: `k h s h k k s h` },
    ],
  },

  boss: {
    bpm: 168, spb: 2, loop: true,
    ch: [
      { wave: 'p25', v: 0.09, p: `
        D5 - - A4 D5 - E5 F5 | - - E5 D5 F5 - - . | E5 - - C5 E5 - F5 G5 | - - F5 E5 C#5 - - . |
        D5 - F5 - A5 - D6 - | C#6 - - Bb5 A5 - G5 - | F5 - G5 - A5 - Bb5 - | A5 - - - C#5 - E5 - ` },
      { wave: 'p12', v: 0.035, p: `
        F4 . F4 . F4 . F4 . | F4 . F4 . F4 . F4 . | G4 . G4 . G4 . G4 . | E4 . E4 . E4 . E4 . ` },
      { wave: 'tri', v: 0.25, p: `
        D2 D3 D2 D3 D2 D3 C3 D3 | Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 A2 Bb2 |
        C2 C3 C2 C3 C2 C3 Bb2 C3 | A1 A2 A1 A2 A1 A2 G2 A2 ` },
      { wave: 'noise', v: 0.065, p: `k h s h k k s h | k h s h k s s s` },
    ],
  },

  calm: {
    bpm: 92, spb: 2, loop: true,
    ch: [
      { wave: 'p12', v: 0.07, p: `
        A4 - C5 - F5 - E5 - | D5 - - - A4 - - - | Bb4 - D5 - F5 - D5 - | C5 - - - - - . . |
        A4 - C5 - F5 - A5 - | G5 - F5 - D5 - Bb4 - | C5 - E5 - G5 - E5 - | F5 - - - - - . . ` },
      { wave: 'tri', v: 0.2, p: `
        F2 . C3 . A2 . C3 . | D2 . A2 . F2 . A2 . | Bb1 . F2 . D2 . F2 . | C2 . G2 . E2 . G2 . |
        F2 . C3 . A2 . C3 . | G2 . D3 . Bb2 . D3 . | C2 . G2 . E2 . G2 . | F2 . C3 . F2 . . . ` },
      { wave: 'noise', v: 0.025, p: `h . h . h . h h` },
    ],
  },

  victory: {
    bpm: 150, spb: 2, loop: false,
    ch: [
      { wave: 'p25', v: 0.11, p: `G4 C5 E5 G5 - E5 G5 - | C6 - - - - - - .` },
      { wave: 'p12', v: 0.06, p: `E4 G4 C5 E5 - C5 E5 - | G5 - - - - - - .` },
      { wave: 'tri', v: 0.24, p: `C3 . C3 . C3 . G2 . | C3 - - - - - - .` },
      { wave: 'noise', v: 0.07, p: `k . . . k . k . | s . . . . . . .` },
    ],
  },

  gameover: {
    bpm: 76, spb: 2, loop: false,
    ch: [
      { wave: 'p25', v: 0.1, p: `E5 - D5 - C5 - B4 - | A4 - - - - - . .` },
      { wave: 'tri', v: 0.22, p: `A2 - - - E2 - - - | A1 - - - - - . .` },
    ],
  },

  fanfare: {
    bpm: 132, spb: 2, loop: false,
    ch: [
      { wave: 'p25', v: 0.11, p: `C5 . C5 . G5 - - - | F5 . E5 . D5 . F5 . | E5 - - - C6 - - - | - - - - - - - .` },
      { wave: 'p12', v: 0.06, p: `E4 . E4 . B4 - - - | A4 . G4 . F4 . A4 . | G4 - - - E5 - - - | - - - - - - - .` },
      { wave: 'tri', v: 0.24, p: `C3 . C3 . G2 . G2 . | F2 . F2 . G2 . G2 . | C3 . G2 . C3 . . . | C2 - - - - - - .` },
      { wave: 'noise', v: 0.07, p: `k . k . s . h . | k . k . s . s s | k . h . s . h . | o . . . . . . .` },
    ],
  },
  // ================= Cartouche C : « Les Abysses du Malloc » =================
  sea_map: {
    bpm: 100, spb: 2, loop: true,
    ch: [
      { wave: 'p25', v: 0.08, p: `
        A4 - D5 - F5 - E5 D5 | B4 - D5 - G5 - - . | A4 - D5 - F5 - A5 G5 | E5 - - - C5 - - . |
        D5 - F5 - Bb5 - A5 G5 | A5 - - - F5 - - . | G5 - F5 - D5 - Bb4 - | C#5 - - - E5 - - . ` },
      { wave: 'p12', v: 0.032, p: `
        D4 F4 A4 F4 D4 F4 A4 F4 | D4 G4 B4 G4 D4 G4 B4 G4 | D4 F4 A4 F4 D4 F4 A4 F4 | C4 E4 A4 E4 C4 E4 A4 E4 |
        D4 F4 Bb4 F4 D4 F4 Bb4 F4 | C4 F4 A4 F4 C4 F4 A4 F4 | D4 G4 Bb4 G4 D4 G4 Bb4 G4 | C#4 E4 A4 E4 C#4 E4 A4 E4 ` },
      { wave: 'tri', v: 0.2, p: `
        D2 - - - A2 - - - | G2 - - - D3 - - - | D2 - - - A2 - - - | A1 - - - E2 - - - |
        Bb1 - - - F2 - - - | F2 - - - C3 - - - | G1 - - - D2 - - - | A1 - - - E2 - - - ` },
      { wave: 'noise', v: 0.03, p: `o . . . h . . . | o . . h . . h .` },
    ],
  },

  sea_battle: {
    bpm: 144, spb: 2, loop: true,
    ch: [
      { wave: 'p25', v: 0.09, p: `
        E5 . G5 . B5 - A5 G5 | E5 - - . C5 . E5 . | F#5 . A5 . D6 - C6 B5 | B5 - - - D#5 - F#5 - |
        G5 . E5 . B4 . E5 G5 | C6 - B5 . A5 . G5 . | A5 . C6 . E6 - D6 C6 | B5 - - - F#5 - D#5 - ` },
      { wave: 'p12', v: 0.04, p: `
        . G4 . G4 . G4 . G4 | . E4 . E4 . E4 . E4 | . F#4 . F#4 . A4 . A4 | . D#4 . D#4 . F#4 . F#4 ` },
      { wave: 'tri', v: 0.24, p: `
        E2 E2 B2 E2 E3 E2 B2 E2 | C2 C2 G2 C2 C3 C2 G2 C2 |
        D2 D2 A2 D2 D3 D2 A2 D2 | B1 B1 F#2 B1 B2 B1 F#2 B1 ` },
      { wave: 'noise', v: 0.06, p: `k h s h k h s s` },
    ],
  },

  sea_boss: {
    bpm: 158, spb: 2, loop: true,
    ch: [
      { wave: 'p25', v: 0.09, p: `
        C5 - Eb5 - G5 - F#5 - | G5 - - - Eb5 - D5 - | C5 - Eb5 - Ab5 - G5 - | F5 - Eb5 - D5 - B4 - |
        C6 - - Bb5 Ab5 - G5 - | Ab5 - G5 - F5 - Eb5 - | F5 - Ab5 - C6 - D6 - | B5 - - - G5 - - - ` },
      { wave: 'p12', v: 0.04, p: `
        Eb4 . Eb4 . Eb4 . Eb4 . | Eb4 . Eb4 . D4 . D4 . | Ab3 . Ab3 . Eb4 . Eb4 . | D4 . D4 . G4 . G4 . ` },
      { wave: 'tri', v: 0.25, p: `
        C2 C3 C2 C3 Eb2 Eb3 D2 D3 | Ab1 Ab2 Ab1 Ab2 G1 G2 G1 G2 |
        F1 F2 F1 F2 Ab1 Ab2 G1 G2 | C2 C3 C2 C3 B1 B2 B1 B2 ` },
      { wave: 'noise', v: 0.065, p: `k h s h k k s h | k h s h k s k s` },
    ],
  },

  sea_calm: {
    bpm: 84, spb: 2, loop: true,
    ch: [
      { wave: 'p12', v: 0.07, p: `
        E5 - G5 - B5 - A5 - | G5 - - - D5 - - - | F#5 - A5 - C6 - B5 - | G5 - - - - - . . |
        E5 - G5 - D6 - C6 - | B5 - A5 - G5 - E5 - | F#5 - G5 - A5 - D5 - | C5 - - - - - . . ` },
      { wave: 'tri', v: 0.18, p: `
        C3 . G3 . E3 . G3 . | D3 . A3 . F#3 . A3 . | D3 . A3 . F#3 . A3 . | G2 . D3 . B2 . D3 . |
        C3 . G3 . E3 . G3 . | E3 . B3 . G3 . B3 . | D3 . A3 . F#3 . A3 . | C3 . G3 . C3 . . . ` },
      { wave: 'noise', v: 0.02, p: `h . . . h . . .` },
    ],
  },
  // ================= Cartouche Rust : « La Forge du Borrow Checker » =================
  // ---------- cartouche JS : les îles du ciel ----------
  sky_map: {
    bpm: 120, spb: 2, loop: true,
    ch: [
      { wave: 'p25', v: 0.08, p: `
        D5 . G5 . B5 - D6 . | E6 - D6 . C6 . G5 . | B5 . E5 . G5 - B5 . | A5 - - - F#5 . D5 . |
        G5 . B5 . D6 . G6 . | E6 - C6 . G5 . E6 . | D6 . B5 . G5 . E5 . | F#5 - A5 . D6 - - . ` },
      { wave: 'p12', v: 0.035, p: `
        G4 B4 D5 B4 G4 B4 D5 B4 | C4 E4 G4 E4 C4 E4 G4 E4 | E4 G4 B4 G4 E4 G4 B4 G4 | D4 F#4 A4 F#4 D4 F#4 A4 F#4 ` },
      { wave: 'tri', v: 0.2, p: `
        G2 . . G2 D3 . G2 . | C2 . . C2 G2 . C2 . | E2 . . E2 B2 . E2 . | D2 . . D2 A2 . D2 . ` },
      { wave: 'noise', v: 0.04, p: `k . h . s . h . | k . h k s . h h` },
    ],
  },

  sky_battle: {
    bpm: 152, spb: 2, loop: true,
    ch: [
      { wave: 'p25', v: 0.09, p: `
        E5 . G5 . B5 . E6 . | D6 - C6 . G5 . E5 . | F#5 . A5 . D6 . F#6 . | D#6 - - - B5 - F#5 - |
        G5 . B5 . E6 - D6 . | C6 . B5 . C6 . E6 . | D6 . C6 . A5 . F#5 . | B5 - - - D#6 - - . ` },
      { wave: 'p12', v: 0.04, p: `
        . E4 . G4 . B4 . G4 | . C4 . E4 . G4 . E4 | . D4 . F#4 . A4 . F#4 | . B3 . D#4 . F#4 . D#4 ` },
      { wave: 'tri', v: 0.24, p: `
        E2 E2 B2 E2 E3 E2 B2 E2 | C2 C2 G2 C2 C3 C2 G2 C2 |
        D2 D2 A2 D2 D3 D2 A2 D2 | B1 B1 F#2 B1 B2 B1 F#2 B1 ` },
      { wave: 'noise', v: 0.06, p: `k h s h k k s h | k h s h k s s s` },
    ],
  },

  sky_boss: {
    bpm: 164, spb: 2, loop: true,
    ch: [
      { wave: 'p25', v: 0.09, p: `
        C5 - Eb5 - G5 - C6 - | Bb5 - Ab5 - Eb5 - C5 - | D5 - F5 - Bb5 - D6 - | B5 - - - G5 - D5 - |
        Eb6 - D6 - C6 - G5 - | Ab5 - C6 - Eb6 - C6 - | D6 - Bb5 - F5 - D6 - | B5 - - - - - G5 - ` },
      { wave: 'p12', v: 0.04, p: `
        Eb4 . Eb4 . G4 . G4 . | C4 . C4 . Eb4 . Eb4 . | D4 . D4 . F4 . F4 . | D4 . D4 . B3 . B3 . ` },
      { wave: 'tri', v: 0.25, p: `
        C2 C3 C2 C3 C2 C3 Bb1 Bb2 | Ab1 Ab2 Ab1 Ab2 Ab1 Ab2 Ab1 Ab2 |
        Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 | G1 G2 G1 G2 G1 G2 B1 B2 ` },
      { wave: 'noise', v: 0.065, p: `k k s h k h s k | k h s s k k s s` },
    ],
  },

  sky_calm: {
    bpm: 84, spb: 2, loop: true,
    ch: [
      { wave: 'p12', v: 0.07, p: `
        A5 - C6 - F5 - A5 - | D6 - - - C6 - A5 - | Bb5 - A5 - G5 - F5 - | G5 - - - - - . . |
        A5 - C6 - F6 - E6 - | D6 - C6 - A5 - F5 - | G5 - A5 - Bb5 - G5 - | F5 - - - - - . . ` },
      { wave: 'tri', v: 0.18, p: `
        F2 . C3 . A2 . C3 . | D2 . A2 . F2 . A2 . | Bb1 . F2 . D2 . F2 . | C2 . G2 . E2 . G2 . |
        F2 . C3 . A2 . C3 . | D2 . A2 . F2 . A2 . | Bb1 . F2 . C2 . G2 . | F2 . C3 . F2 . . . ` },
      { wave: 'noise', v: 0.02, p: `h . . . s . . . | h . . . s . . .` },
    ],
  },

  // Le marteau tombe toujours au même endroit : la caisse claire tient lieu d'enclume.
  forge_map: {
    bpm: 96, spb: 2, loop: true,
    ch: [
      { wave: 'p25', v: 0.08, p: `
        E4 - - G4 A4 - B4 - | C5 - B4 - G4 - - . | E4 - - G4 A4 - B4 - | D5 - C5 - B4 - - . |
        E5 - - D5 C5 - B4 - | A4 - C5 - B4 - G4 - | F4 - A4 - C5 - A4 - | B4 - - - - - . . ` },
      { wave: 'p12', v: 0.034, p: `
        . B3 . E4 . B3 . E4 | . C4 . E4 . C4 . E4 | . B3 . E4 . B3 . E4 | . B3 . D4 . B3 . D4 |
        . B3 . E4 . B3 . E4 | . C4 . E4 . C4 . E4 | . C4 . F4 . C4 . F4 | . B3 . D#4 . F#4 . D#4 ` },
      { wave: 'tri', v: 0.22, p: `
        E2 - . E2 . . B2 . | C2 - . C2 . . G2 . | E2 - . E2 . . B2 . | G2 - . G2 . . D2 . |
        E2 - . E2 . . B2 . | A2 - . A2 . . E2 . | F2 - . F2 . . C2 . | B1 - . B1 . . F#2 . ` },
      { wave: 'noise', v: 0.05, p: `k . . h s . . h | k . k h s . h s` },
    ],
  },

  forge_battle: {
    bpm: 148, spb: 2, loop: true,
    ch: [
      { wave: 'p25', v: 0.09, p: `
        E5 . E5 G5 . E5 A5 G5 | E5 . D5 . B4 - - . | E5 . E5 G5 . B5 A5 G5 | A5 - G5 - F5 - E5 - |
        C5 . C5 E5 . G5 C6 B5 | A5 . G5 . E5 - - . | F5 . A5 . C6 . A5 F5 | F#5 - D#5 - B4 - D#5 - ` },
      { wave: 'p12', v: 0.036, p: `
        E4 . B3 E4 . B3 E4 . | E4 . B3 E4 . B3 D4 . | E4 . B3 E4 . B3 E4 . | F4 . C4 F4 . C4 F4 . |
        E4 . C4 E4 . C4 G4 . | E4 . C4 E4 . A3 E4 . | F4 . C4 F4 . C4 A4 . | D#4 . B3 D#4 . B3 F#4 . ` },
      { wave: 'tri', v: 0.24, p: `
        E2 E2 . E2 E3 . E2 E2 | E2 E2 . E2 G2 . D2 D2 | E2 E2 . E2 E3 . E2 E2 | F2 F2 . F2 F3 . F2 F2 |
        C2 C2 . C2 C3 . C2 C2 | A1 A1 . A1 A2 . A1 A1 | F2 F2 . F2 F3 . F2 F2 | B1 B1 . B1 B2 . B1 B1 ` },
      { wave: 'noise', v: 0.062, p: `k h k s k h s s` },
    ],
  },

  forge_boss: {
    bpm: 132, spb: 2, loop: true,
    ch: [
      { wave: 'p25', v: 0.09, p: `
        E5 - - - F5 - E5 - | Bb4 - - - B4 - - - | E5 - - - F5 - G5 - | Bb5 - A5 - F5 - - . |
        G5 - F5 - E5 - D5 - | C5 - E5 - G5 - Bb5 - | A5 - F5 - C5 - F5 - | F#5 - - - D#5 - B4 - ` },
      { wave: 'p12', v: 0.04, p: `
        E4 E4 . E4 . E4 E4 . | F4 F4 . F4 . F4 F4 . | E4 E4 . E4 . E4 E4 . | D4 D4 . D4 . D4 D4 . |
        E4 E4 . E4 . E4 E4 . | C4 C4 . C4 . E4 E4 . | F4 F4 . F4 . F4 F4 . | D#4 D#4 . D#4 . F#4 F#4 . ` },
      { wave: 'tri', v: 0.26, p: `
        E2 . E2 E2 . E2 F2 . | Bb1 . Bb1 Bb1 . Bb1 B1 . | E2 . E2 E2 . E2 F2 . | D2 . D2 D2 . D2 F2 . |
        E2 . E2 E2 . E2 G2 . | C2 . C2 C2 . C2 G2 . | F2 . F2 F2 . F2 C2 . | B1 . B1 B1 . B1 D#2 . ` },
      { wave: 'noise', v: 0.068, p: `k . k k s . k s | k h k k s h s s` },
    ],
  },

  forge_calm: {
    bpm: 72, spb: 2, loop: true,
    ch: [
      { wave: 'p12', v: 0.07, p: `
        E4 - G4 - B4 - - - | A4 - G4 - E4 - - - | C4 - E4 - G4 - A4 - | B4 - - - - - . . |
        E5 - D5 - B4 - G4 - | A4 - C5 - B4 - - - | A4 - G4 - F4 - A4 - | G4 - E4 - - - . . ` },
      { wave: 'tri', v: 0.19, p: `
        E2 . B2 . G2 . B2 . | A2 . E3 . C3 . E3 . | C2 . G2 . E2 . G2 . | G2 . D3 . B2 . D3 . |
        E2 . B2 . G2 . B2 . | A2 . E3 . C3 . E3 . | F2 . C3 . A2 . C3 . | E2 . B2 . E2 . . . ` },
      { wave: 'noise', v: 0.02, p: `h . . . s . . . | h . . . . . h .` },
    ],
  },
};
