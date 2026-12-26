// Menu pause : statut, objets, grimoire (leçons), bugdex, options, sauvegarde.
import { audio } from '../engine/audio';
import { itemArt, itemDesc, itemName, theme } from '../game/theme';
import { input } from '../engine/input';
import { el, fmtTime } from '../engine/util';
import { game, ITEM_ORDER, xpForNext } from '../game/state';
import { packById } from '../content';
import { itemURL } from '../art/sprites';
import { monsterImage, monstersOf } from '../art/monsters';
import { ask, md, menu, overlay, toast } from '../ui/widgets';
import { showLesson } from './lesson';

function volBar(v: number): string {
  const n = Math.round(v * 10);
  const bars = Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
  return `<span class="vol">${bars}</span><span class="ov pct">${n === 0 ? 'COUPÉ' : `${n * 10} %`}</span>`;
}

const OPT_HELP = [
  'Volume de tout le jeu.',
  'Musique de fond : écran titre, chaque monde, combats, boss.',
  'Bruitages : attaques, dégâts, apparition des bugs, menus… (un son de test joue à chaque réglage).',
  'MUSIQUES LIBRES : musiques et bruitages de Juhani Junkala et d’autres musiciens (licence CC0). SYNTHÉ MAISON : la chiptune générée par le jeu.',
  'Vitesse d’affichage des dialogues.',
  'Lignes de balayage d’un vieil écran cathodique, par-dessus les dessins.',
  '',
];

/** Réglages (utilisés depuis le titre et la pause). */
export async function openOptions(host: HTMLElement, start = 0): Promise<void> {
  const s = game.settings;
  const labels = () => [
    `<span class="ol">VOLUME GÉNÉRAL</span>${volBar(s.master)}`,
    `<span class="ol">MUSIQUE</span>${volBar(s.music)}`,
    `<span class="ol">EFFETS</span>${volBar(s.sfx)}`,
    `<span class="ol">BANDE-SON</span><span class="ov">${s.soundtrack === 'synth' ? 'SYNTHÉ MAISON' : 'MUSIQUES LIBRES'}</span>`,
    `<span class="ol">TEXTE</span><span class="ov">${['LENT', 'NORMAL', 'RAPIDE'][s.text]}</span>`,
    `<span class="ol">EFFET CRT</span><span class="ov">${s.crt ? 'OUI' : 'NON'}</span>`,
    '<span class="ol">RETOUR</span>',
  ];
  host.innerHTML = '<h4>OPTIONS</h4><div class="opt-help txt dim">GAUCHE / DROITE pour régler · ÉCHAP pour revenir</div>';
  let sel = start;
  const help = el('div', { class: 'opt-desc txt dim' });
  const showHelp = () => (help.textContent = OPT_HELP[sel] ?? '');
  const apply = () => {
    audio.setVolumes(s.music, s.sfx, s.master);
    audio.setSoundtrack(s.soundtrack !== 'synth');
    document.getElementById('crt')!.classList.toggle('off', !s.crt);
    game.saveSettings();
    const ls = labels();
    Array.from(m.el.children).forEach((c, i) => ((c as HTMLElement).innerHTML = ls[i]));
  };
  const step = (v: number, d: number) => Math.max(0, Math.min(1, Math.round((v + d * 0.1) * 10) / 10));
  const change = (d: number) => {
    if (sel === 0) s.master = step(s.master, d);
    else if (sel === 1) s.music = step(s.music, d);
    else if (sel === 2) s.sfx = step(s.sfx, d);
    else if (sel === 3) s.soundtrack = s.soundtrack === 'synth' ? 'files' : 'synth';
    else if (sel === 4) s.text = ((s.text + d + 3) % 3) as 0 | 1 | 2;
    else if (sel === 5) s.crt = !s.crt;
    else return;
    apply();
    // son de test, au nouveau volume (un bruit d'attaque pour les effets)
    audio.sfx(sel === 0 || sel === 2 ? 'hit' : 'cursor');
  };
  const m = menu(host, labels().map((label) => ({ label })), {
    cancel: true,
    start,
    cls: 'ui options-menu',
    onMove: (i) => {
      sel = i;
      showHelp();
    },
    onOther: (e) => {
      if (e.action === 'left') change(-1);
      else if (e.action === 'right') change(1);
    },
  });
  host.append(help);
  showHelp();
  const k = await m.result;
  if (k === -1 || k === 6) return;
  // ENTRÉE sur une ligne : on fait défiler la valeur, puis on relance le menu au même endroit
  sel = k;
  change(1);
  return openOptions(host, k);
}

function statusPane(pane: HTMLElement): void {
  const s = game.save;
  const pack = packById(game.lang);
  const prog = game.progress();
  const levels = pack.zones.flatMap((z) => z.levels);
  const cleared = levels.filter((l) => prog.cleared[l.id]).length;
  const stars = levels.reduce((n, l) => n + (prog.cleared[l.id] ?? 0), 0);
  const total = s.stats.correct + s.stats.wrong;
  const acc = total ? Math.round((s.stats.correct / total) * 100) : 0;
  const dex = monstersOf(game.lang);
  const beaten = dex.filter((m) => (s.bugdex[m.id] ?? 0) > 0).length;
  const xpn = xpForNext(s.lvl);
  pane.innerHTML = `
    <h4>${s.name} — NIVEAU ${s.lvl}</h4>
    <div class="st-row"><span>PV</span><b>${s.hp}/${s.maxHp}</b></div>
    <div class="st-row"><span>XP</span><div class="bar xp"><i style="width:calc(${(s.xp / xpn) * 100}%)"></i></div><b>${s.xp}/${xpn}</b></div>
    <div class="st-row"><span>Octets</span><b>${s.gold}</b></div>
    <div class="st-row"><span>Cartouche ${pack.name}</span><b>${cleared}/${levels.length} niveaux · ${stars}/${levels.length * 3} étoiles</b></div>
    <div class="st-row"><span>Réponses justes</span><b>${s.stats.correct} / ${total} (${acc} %)</b></div>
    <div class="st-row"><span>Meilleur combo</span><b>x${s.stats.bestCombo}</b></div>
    <div class="st-row"><span>Coups critiques</span><b>${s.stats.crits}</b></div>
    <div class="st-row"><span>Espèces de bugs vaincues</span><b>${beaten}/${dex.length}</b></div>
    <div class="st-row"><span>Temps de jeu</span><b>${fmtTime(game.playTime())}</b></div>`;
}

async function itemsPane(pane: HTMLElement): Promise<void> {
  for (;;) {
    pane.innerHTML = '<h4>OBJETS</h4>';
    const desc = el('div', { class: 'item-desc' });
    const opts = ITEM_ORDER.map((id) => ({
      label: `<div class="item-opt"><img src="${itemURL(itemArt(id))}"><span>${itemName(id)}</span><span class="cnt">x${game.save.items[id]}</span></div>`,
      disabled: game.save.items[id] <= 0,
    }));
    const m = menu(pane, opts, { cancel: true, onMove: (i) => (desc.textContent = itemDesc(ITEM_ORDER[i])) });
    pane.append(desc);
    const k = await m.result;
    if (k < 0) return;
    const id = ITEM_ORDER[k];
    if (id !== 'cafe') {
      audio.sfx('error');
      toast('Cet objet ne sert qu’en combat (touche TAB).');
      continue;
    }
    if (game.save.hp >= game.save.maxHp) {
      toast('Tes PV sont déjà au maximum.');
      continue;
    }
    game.heal(20);
    game.save.items.cafe--;
    audio.sfx('heal');
  }
}

async function grimoirePane(pane: HTMLElement, box: HTMLElement): Promise<void> {
  const pack = packById(game.lang);
  const prog = game.progress();
  const entries = pack.zones.flatMap((z, zi) => z.levels.filter((l) => prog.lessons.includes(l.id)).map((l) => ({ l, zi })));
  pane.innerHTML = `<h4>${theme().mentor.journal}</h4>`;
  if (!entries.length) {
    pane.append(el('div', { class: 'txt dim', text: 'Aucune leçon lue pour le moment. Entre dans un niveau pour en découvrir une !' }));
    await new Promise<void>((r) => {
      const pop = input.push((e) => {
        if (e.action === 'cancel' || e.action === 'confirm') {
          pop();
          r();
        }
      });
    });
    return;
  }
  const list = el('div', { class: 'grim-list' });
  pane.append(list);
  let start = 0;
  for (;;) {
    list.innerHTML = '';
    const m = menu(list, entries.map(({ l, zi }) => ({ label: `<span class="gz">Z${zi + 1}</span> ${l.boss ? 'BOSS' : l.id} · ${l.name}` })), { cancel: true, start, cls: 'txt' });
    const k = await m.result;
    if (k < 0) return;
    start = k;
    const { l } = entries[k];
    box.style.visibility = 'hidden';
    await showLesson(`${l.boss ? 'BOSS' : l.id} · ${l.name}`, l.lesson);
    box.style.visibility = '';
  }
}

async function bugdexPane(pane: HTMLElement): Promise<void> {
  const s = game.save;
  const MONSTERS = monstersOf(game.lang);
  pane.innerHTML = '<h4>BUGDEX</h4>';
  const grid = el('div', { class: 'dex-grid' });
  const detail = el('div', { class: 'dex-detail' });
  pane.append(grid, detail);
  const cells = MONSTERS.map((m) => {
    const c = el('div', { class: 'dex-cell' });
    const seen = s.bugdex[m.id] !== undefined;
    const img = monsterImage(m, 58, 58);
    if (!seen) img.style.filter = 'brightness(0)';
    c.append(img);
    grid.append(c);
    return c;
  });
  const COLS = 10;
  let sel = 0;
  const show = () => {
    cells.forEach((c, i) => c.classList.toggle('sel', i === sel));
    const m = MONSTERS[sel];
    const seen = s.bugdex[m.id] !== undefined;
    const n = s.bugdex[m.id] ?? 0;
    detail.innerHTML = '';
    const big = monsterImage(m, 176, 176);
    if (!seen) big.style.filter = 'brightness(0)';
    detail.append(el('div', { class: 'dex-big' }, [big]), el('div', { class: 'dex-txt' }, [
      el('div', { class: 'ui dex-name', text: seen ? `N°${String(sel + 1).padStart(2, '0')} ${m.name}` : `N°${String(sel + 1).padStart(2, '0')} ???` }),
      el('div', { class: 'txt', text: seen ? m.desc : 'Bug jamais rencontré. Explore la zone ' + m.zone + ' pour le croiser.' }),
      el('div', { class: 'txt mot', html: seen && m.mot ? md(m.mot) : '' }),
      el('div', { class: 'ui dex-count', text: seen ? `Zone ${m.zone} · ${m.g === 'pl' ? 'vaincus' : m.g === 'f' ? 'vaincue' : 'vaincu'} ${n} fois` : '' }),
    ]));
  };
  cells.forEach((c, i) => c.addEventListener('click', () => {
    sel = i;
    audio.sfx('cursor');
    show();
  }));
  show();
  await new Promise<void>((resolve) => {
    const pop = input.push((e) => {
      const old = sel;
      if (e.action === 'left') sel = Math.max(0, sel - 1);
      else if (e.action === 'right') sel = Math.min(MONSTERS.length - 1, sel + 1);
      else if (e.action === 'up') sel = Math.max(0, sel - COLS);
      else if (e.action === 'down') sel = Math.min(MONSTERS.length - 1, sel + COLS);
      else if (e.action === 'cancel' || e.action === 'confirm') {
        pop();
        audio.sfx('cancel');
        resolve();
        return;
      }
      if (sel !== old) {
        audio.sfx('cursor');
        show();
      }
    });
  });
}

/** Ouvre le menu pause. Renvoie 'title' si le joueur veut revenir à l'écran titre. */
export async function openPause(): Promise<'title' | 'resume'> {
  const box = el('div', { class: 'win pause-win' });
  const side = el('div', { class: 'pause-side' });
  const pane = el('div', { class: 'pause-pane' });
  box.append(side, pane);
  overlay().append(box);
  const labels = ['STATUT', 'OBJETS', theme().mentor.journal.split(' ')[0], 'BUGDEX', 'OPTIONS', 'SAUVEGARDER', 'ÉCRAN TITRE', 'REPRENDRE'];
  let start = 0;
  statusPane(pane);
  try {
    for (;;) {
      side.innerHTML = '';
      const m = menu(side, labels.map((label) => ({ label })), { cancel: true, start, cls: 'ui', onMove: (i) => {
        if (i === 0) statusPane(pane);
      } });
      const k = await m.result;
      if (k < 0 || k === 7) return 'resume';
      start = k;
      if (k === 0) statusPane(pane);
      else if (k === 1) await itemsPane(pane);
      else if (k === 2) await grimoirePane(pane, box);
      else if (k === 3) await bugdexPane(pane);
      else if (k === 4) await openOptions(pane);
      else if (k === 5) {
        const ok = game.persist();
        audio.sfx(ok ? 'coin' : 'error');
        toast(ok ? 'Partie sauvegardée !' : 'Impossible de sauvegarder (stockage du navigateur bloqué).');
      } else if (k === 6) {
        if (await ask('Revenir à l’écran titre ?\n(ta partie est sauvegardée)')) {
          game.persist();
          return 'title';
        }
      }
      if (k !== 0) statusPane(pane);
    }
  } finally {
    box.remove();
  }
}
