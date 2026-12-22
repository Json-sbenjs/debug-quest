// La boutique du marchand de la cartouche (RAMette en C++, Bernard en C).
import { audio } from '../engine/audio';
import { el, pick } from '../engine/util';
import { game, ITEMS, ITEM_ORDER } from '../game/state';
import { itemURL } from '../art/sprites';
import { menu, overlay, portraitCanvas, say, toast } from '../ui/widgets';
import { bgm, itemArt, itemDesc, itemName, theme } from '../game/theme';

const MAX = 9;

/** `zone` : zone de la boutique, pour reprendre la bonne musique en sortant. */
export async function openShop(zone = 0): Promise<void> {
  const th = theme().merchant;
  audio.music(bgm('shop'));
  await say([{ text: pick(th.hello), portrait: 'merchant' }]);
  const box = el('div', { class: 'win shop-win' });
  const head = el('div', { class: 'shop-head ui' });
  const port = el('div', { class: 'shop-port' });
  const face = portraitCanvas('merchant', false, 3);
  if (face) port.append(face);
  const list = el('div', { class: 'shop-list' });
  const desc = el('div', { class: 'shop-desc txt' });
  box.append(head, el('div', { class: 'shop-main' }, [port, list]), desc);
  overlay().append(box);
  let sel = 0;
  for (;;) {
    head.innerHTML = `${th.shop} <span class="sp"></span><i class="ico ico-coin"></i> ${game.save.gold} ${game.save.gold > 1 ? 'octets' : 'octet'}`;
    list.innerHTML = '';
    const opts = ITEM_ORDER.map((id) => {
      const it = ITEMS[id];
      const own = game.save.items[id];
      return {
        label: `<div class="item-opt"><img class="px" src="${itemURL(itemArt(id), 2)}" width="32" height="32"><span>${itemName(id)}</span><span class="price">${it.price}</span><span class="cnt">x${own}</span></div>`,
      };
    });
    const m = menu(list, opts, { cancel: true, start: sel, onMove: (i) => {
      sel = i;
      desc.textContent = itemDesc(ITEM_ORDER[i]);
    } });
    const k = await m.result;
    if (k < 0) break;
    const id = ITEM_ORDER[k];
    const it = ITEMS[id];
    if (game.save.gold < it.price) {
      audio.sfx('error');
      toast("Pas assez d’octets ! Gagne des combats pour en récolter.", 1800, 'low');
      continue;
    }
    if (game.save.items[id] >= MAX) {
      audio.sfx('error');
      toast(`Ton sac est plein : ${MAX} exemplaires maximum par objet.`, 1800, 'low');
      continue;
    }
    game.save.gold -= it.price;
    game.save.items[id]++;
    audio.sfx('buy');
    toast(`+1 ${itemName(id)} !`, 1100, 'low');
    game.persist();
  }
  box.remove();
  await say([{ text: pick(th.bye), portrait: 'merchant' }]);
  audio.music(bgm('map', zone));
}
