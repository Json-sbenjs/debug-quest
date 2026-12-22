// Gestion des entrées : clavier, manette (Gamepad API), avec une pile de gestionnaires.
// Seul le gestionnaire au sommet de la pile reçoit les événements (fenêtres modales).

export type Action = 'up' | 'down' | 'left' | 'right' | 'confirm' | 'cancel' | 'items' | 'key';

export interface InputEv {
  action: Action;
  key: string;
  repeat: boolean;
}

export type Handler = (e: InputEv) => void;

const KEYMAP: Record<string, Action> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  Enter: 'confirm',
  ' ': 'confirm',
  Escape: 'cancel',
  Backspace: 'cancel',
  Tab: 'items',
};

class InputManager {
  private stack: Handler[] = [];
  private held = new Set<Action>();
  private padPrev: boolean[] = [];
  private padRepeatAt = 0;
  private padDir: Action | null = null;
  onAnyInput: (() => void) | null = null;

  init(): void {
    window.addEventListener('keydown', (ev) => {
      this.onAnyInput?.();
      const active = document.activeElement as HTMLElement | null;
      const typing = !!active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA');
      let action: Action | undefined = KEYMAP[ev.key];
      if (typing) {
        if (ev.key !== 'Enter' && ev.key !== 'Escape' && ev.key !== 'Tab') return;
      }
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (ev.key.startsWith('F') && ev.key.length > 1) return; // F5, F12…
      if (!action) action = 'key';
      if (action !== 'key' || ev.key.length === 1) ev.preventDefault();
      if (action !== 'key') this.held.add(action);
      this.dispatch({ action, key: ev.key, repeat: ev.repeat });
    });
    window.addEventListener('keyup', (ev) => {
      const a = KEYMAP[ev.key];
      if (a) this.held.delete(a);
    });
    window.addEventListener('blur', () => this.held.clear());
    window.addEventListener('pointerdown', () => this.onAnyInput?.());
  }

  /** Empile un gestionnaire ; retourne la fonction pour le retirer. */
  push(h: Handler): () => void {
    this.stack.push(h);
    return () => {
      const i = this.stack.lastIndexOf(h);
      if (i >= 0) this.stack.splice(i, 1);
    };
  }

  isHeld(a: Action): boolean {
    return this.held.has(a) || this.padDir === a;
  }

  dispatch(e: InputEv): void {
    const top = this.stack[this.stack.length - 1];
    if (top) top(e);
  }

  /** Appelé à chaque frame : lit la première manette branchée. */
  pollGamepad(now: number): void {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = Array.from(pads).find((p) => p && p.connected);
    if (!pad) return;
    const b = (i: number) => !!pad.buttons[i]?.pressed;
    const ax = pad.axes[0] ?? 0;
    const ay = pad.axes[1] ?? 0;
    const now_ = [
      b(0), // A -> confirmer
      b(1), // B -> annuler
      b(9), // Start -> menu (annuler)
      b(2) || b(3), // X/Y -> objets
    ];
    const acts: Action[] = ['confirm', 'cancel', 'cancel', 'items'];
    now_.forEach((pressed, i) => {
      if (pressed && !this.padPrev[i]) {
        this.onAnyInput?.();
        this.dispatch({ action: acts[i], key: '', repeat: false });
      }
    });
    this.padPrev = now_;

    let dir: Action | null = null;
    if (b(12) || ay < -0.5) dir = 'up';
    else if (b(13) || ay > 0.5) dir = 'down';
    else if (b(14) || ax < -0.5) dir = 'left';
    else if (b(15) || ax > 0.5) dir = 'right';

    if (dir !== this.padDir) {
      this.padDir = dir;
      if (dir) {
        this.onAnyInput?.();
        this.dispatch({ action: dir, key: '', repeat: false });
        this.padRepeatAt = now + 380;
      }
    } else if (dir && now > this.padRepeatAt) {
      this.dispatch({ action: dir, key: '', repeat: true });
      this.padRepeatAt = now + 110;
    }
  }
}

export const input = new InputManager();
