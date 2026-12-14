import * as THREE from 'three';
import { activityLabel, ACTIVITY_TRIGGERS } from '../missions/Activities';
import { missionReward, missionSummary, missionTitle } from '../missions/text';
import { CAST, castDef, castRole, smallTalkKey } from '../npc/Cast';
import { money, t, t as tr } from '../i18n';
import { greeting, line } from '../npc/Lines';
import type { DialogueView } from '../ui/UiApi';
import { ANCHORS } from '../world/WorldMap';
import type { Ctx } from './Context';
import { VEHICLE } from './GameConfig';
import { SHOP_OF } from './HudSync';
import type { Interactable } from './Interactions';
import { shopBuy, shopView, type ShopId } from './Shops';

/** The orchestrator's side of an overlay: the world keeps running but input goes to the menu. */
export interface OverlayHost {
  enterOverlay(): void;
  exitOverlay(): void;
}

const GARAGES = [ANCHORS.cityGarage, ANCHORS.stableBay] as const;
const _v = new THREE.Vector3();

/**
 * Everything the player does by walking up and pressing E: talking to named
 * characters (mission hand-ins, job offers, shops, small talk), greeting
 * strangers, getting in cars, sleeping, and starting activities. Registers the
 * interaction providers and drives the shop and dialogue overlays.
 */
export class Social {
  private shop: ShopId | null = null;
  private pending: ((choice: string) => void) | null = null;
  /** Rebuilds the open dialogue in the active language. */
  private view: (() => DialogueView) | null = null;
  private readonly castItems = new Map<string, Interactable>();
  private readonly scratch: Interactable[] = [];

  constructor(private readonly c: Ctx, private readonly host: OverlayHost) {
    for (const def of CAST) {
      this.castItems.set(def.id, { x: 0, z: 0, radius: 3.6, label: '', use: () => this.talk(def.id) });
    }
    c.interactions.addProvider((out, px, pz) => this.provide(out, px, pz));
  }

  get overlayOpen(): boolean {
    return this.shop !== null || this.pending !== null;
  }

  // ------------------------------------------------------------- providers
  private item(index: number): Interactable {
    let it = this.scratch[index];
    if (!it) {
      it = { x: 0, z: 0, radius: 1, label: '', use: () => undefined };
      this.scratch.push(it);
    }
    it.hold = undefined;
    it.priority = 0;
    it.marker = undefined;
    it.markerLabel = undefined;
    it.markerY = undefined;
    it.silent = false;
    return it;
  }

  private provide(out: Interactable[], px: number, pz: number): void {
    const c = this.c;
    if (!c.player.alive || c.player.frozen) return;
    let n = 0;
    const driving = c.fleet.current;

    if (!driving) {
      for (const npc of c.npcs.cast) {
        if (!npc.active) continue;
        const def = npc.cast!;
        const it = this.castItems.get(def.id)!;
        const wants = c.missions.wantsTalk(def.id);
        const offer = wants ? null : c.missions.offerFrom(def.id);
        it.x = npc.position.x;
        it.z = npc.position.z;
        it.priority = wants ? 3 : offer ? 2 : 1;
        it.label = wants ? t('prompts.talkTo', { name: def.name }) : offer ? t('prompts.offer', { name: def.name, title: missionTitle(offer) }) : SHOP_OF[def.id] ? t('prompts.tradeWith', { name: def.name }) : t('prompts.talkTo', { name: def.name });
        it.marker = wants || offer ? 'talk' : SHOP_OF[def.id] ? 'shop' : undefined;
        it.markerLabel = offer ? missionTitle(offer) : def.name;
        it.markerY = 2.35;
        out.push(it);
      }
      const stranger = c.npcs.nearest(px, pz, 2.1);
      if (stranger && !stranger.cast && (stranger.state === 'walk' || stranger.state === 'pause' || stranger.state === 'hang' || stranger.state === 'sit')) {
        const it = this.item(n++);
        it.x = stranger.position.x;
        it.z = stranger.position.z;
        it.radius = 2.2;
        it.priority = -1;
        it.label = t('prompts.greet');
        it.use = () => {
          stranger.greetCooldown = 25;
          stranger.barkCooldown = 3;
          const text = Math.random() < 0.4 ? line('tips') : greeting(c.progress.honor, c.env.isNight, c.env.weather.kind);
          c.hud.bark(stranger.headWorld(_v), text, false);
          c.audio.talk(0.9 + Math.random() * 0.5);
        };
        out.push(it);
      }
      const v = c.fleet.nearest(px, pz);
      const jack = v ? -1 : c.fleet.jackable(px, pz);
      if (v || jack >= 0) {
        const it = this.item(n++);
        it.x = px;
        it.z = pz;
        it.label = v ? t('prompts.drive', { name: v.name }) : t('prompts.steal');
        it.use = () => { c.fleet.toggle(); };
        out.push(it);
      }
      if (c.progress.flags.has('safehouse')) {
        const bed = this.item(n++);
        bed.x = ANCHORS.roomBed.x; bed.z = ANCHORS.roomBed.z;
        bed.radius = 2.4;
        bed.priority = 1;
        bed.label = t('prompts.rest');
        bed.marker = 'enter';
        bed.markerLabel = t('prompts.bed');
        bed.markerY = 1.3;
        bed.use = () => this.restMenu();
        out.push(bed);
        const robe = this.item(n++);
        robe.x = ANCHORS.roomWardrobe.x; robe.z = ANCHORS.roomWardrobe.z;
        robe.radius = 2.2;
        robe.priority = 1;
        robe.label = t('prompts.wardrobe');
        robe.use = () => this.openShop('wardrobe');
        out.push(robe);
      }
    } else {
      let serviced = false;
      for (const g of GARAGES) {
        if (Math.hypot(g.x - px, g.z - pz) > 7) continue;
        const it = this.item(n++);
        it.x = px; it.z = pz;
        it.priority = 2;
        it.label = t('prompts.garage');
        it.use = () => this.openShop('garage');
        out.push(it);
        serviced = true;
      }
      if (!serviced && Math.abs(driving.forwardSpeed) <= VEHICLE.exitSpeed) {
        const it = this.item(n++);
        it.x = px; it.z = pz;
        it.priority = -2;
        it.silent = true;
        it.label = t('prompts.getOut');
        it.use = () => { c.fleet.toggle(); };
        out.push(it);
      }
    }

    if (!c.missions.active) {
      for (const t of ACTIVITY_TRIGGERS) {
        if (t.vehicle !== (driving !== null)) continue;
        if (Math.hypot(t.x - px, t.z - pz) > 45) continue;
        if (!c.missions.availability(c.missions.byId(t.id)).ok) continue;
        const it = this.item(n++);
        it.x = t.x; it.z = t.z;
        it.radius = t.vehicle ? 8 : 2.6;
        it.priority = 2;
        it.label = activityLabel(t);
        it.marker = 'activity';
        it.markerLabel = missionTitle(c.missions.byId(t.id));
        it.markerY = 2;
        it.use = () => {
          if (c.progress.cash < t.stake) { c.hud.toast(tr('toasts.needStake', { cash: money(t.stake) }), 'warn'); c.audio.deny(); return; }
          if (c.progress.shards.size < t.shards) { c.hud.toast(tr('toasts.needShards', { count: t.shards }), 'warn'); c.audio.deny(); return; }
          if (c.wanted.level > 0) { c.hud.toast(tr('toasts.notWhileWanted'), 'warn'); c.audio.deny(); return; }
          c.missions.start(c.missions.byId(t.id));
        };
        out.push(it);
      }
    }
  }

  // ------------------------------------------------------------------ talk
  talk(castId: string): void {
    const c = this.c;
    const def = castDef(castId);
    const npc = c.npcs.castById(castId);
    if (c.director.busy) return;
    if (npc.state === 'cower') {
      c.hud.bark(npc.headWorld(_v), t('npc.cowerTalk'), true);
      return;
    }
    npc.facing = Math.atan2(c.player.position.x - npc.position.x, c.player.position.z - npc.position.z);
    if (c.missions.wantsTalk(castId)) {
      c.missions.signal(`talk:${castId}`);
      return;
    }
    const offer = c.missions.offerFrom(castId);
    if (offer) {
      c.player.frozen = true;
      c.director.say(offer.pitch, () => {
        this.dialogue(
          () => ({ speaker: def.name, role: castRole(def), text: missionSummary(offer), choices: [{ id: 'yes', label: t('dialogue.takeJob'), hint: missionReward(offer) }, { id: 'no', label: t('dialogue.notNow') }] }),
          (choice) => { if (choice === 'yes') c.missions.start(offer); },
        );
      });
      return;
    }
    if (castId === 'marshal' && c.wanted.level > 0) {
      this.openShop('marshal');
      return;
    }
    const shop = SHOP_OF[castId];
    if (shop) {
      this.openShop(shop);
      return;
    }
    const blocked = c.missions.blockedFrom(castId);
    if (blocked) c.director.say([{ speaker: def.name, text: 'npc.busyLater', params: { reason: blocked.reason }, cast: castId }]);
    else c.director.say([{ speaker: def.name, text: smallTalkKey(def, Math.floor(Math.random() * def.smallTalk.length)), cast: castId }]);
  }

  // -------------------------------------------------------------- overlays
  /** Opens a dialogue; pass a builder so the text can be rebuilt if the language changes while it is open. */
  dialogue(view: DialogueView | (() => DialogueView), onChoice: (id: string) => void): void {
    this.pending = onChoice;
    this.view = typeof view === 'function' ? view : () => view;
    this.c.player.frozen = true;
    this.host.enterOverlay();
    this.c.menus.openDialogue(this.view());
  }

  /** Re-renders an open shop or dialogue in the active language. */
  relocalize(): void {
    if (this.shop) this.c.menus.updateShop(shopView(this.c, this.shop));
    else if (this.pending && this.view) this.c.menus.updateDialogue(this.view());
  }

  /** The player picked a dialogue option ('' when they dismissed it). */
  choose(id: string): void {
    const fn = this.pending;
    if (!fn) return;
    this.pending = null;
    this.view = null;
    this.c.player.frozen = false;
    this.host.exitOverlay();
    fn(id);
  }

  openShop(id: ShopId): void {
    const c = this.c;
    this.shop = id;
    this.host.enterOverlay();
    c.menus.openShop(shopView(c, id));
    c.audio.uiOpen();
  }

  buy(itemId: string): void {
    const c = this.c;
    if (!this.shop) return;
    if (shopBuy(c, this.shop, itemId)) {
      c.audio.purchase();
      c.refreshLoadout();
    } else c.audio.deny();
    c.hud.setCash(c.progress.cash, true);
    c.menus.updateShop(shopView(c, this.shop));
  }

  /** Esc / close button on whichever overlay is open. */
  close(): void {
    if (this.shop) {
      this.shop = null;
      this.host.exitOverlay();
      this.c.audio.uiClose();
    } else this.choose('');
  }

  private restMenu(): void {
    const c = this.c;
    this.dialogue(
      () => ({
        speaker: t('places.moonglowRoom'), role: t('rest.role'), text: t('rest.text'),
        choices: [
          { id: 'morning', label: t('rest.morning'), hint: t('rest.hint', { time: '07:00' }) },
          { id: 'dusk', label: t('rest.dusk'), hint: t('rest.hint', { time: '19:00' }) },
          { id: 'save', label: t('rest.save') },
          { id: 'no', label: t('rest.leave') },
        ],
      }),
      (choice) => {
        if (choice === 'save') {
          if (!c.save(t('toasts.gameSaved'))) c.audio.deny();
          return;
        }
        if (choice !== 'morning' && choice !== 'dusk') return;
        if (c.wanted.level > 0 && !c.wanted.cooling) {
          c.hud.toast(t('toasts.marshalsOutside'), 'warn');
          c.audio.deny();
          return;
        }
        if (c.missions.active) {
          c.hud.toast(t('toasts.finishFirst'), 'warn');
          c.audio.deny();
          return;
        }
        const hour = choice === 'morning' ? 7 : 19;
        c.audio.sleep();
        c.fadeThrough(() => {
          c.env.setTime(hour, c.env.day + (hour <= c.env.hour ? 1 : 0));
          c.env.weather.change(Math.random() < 0.7 ? 'clear' : 'overcast');
          c.player.health = c.player.maxHealth;
          c.wanted.clear(true);
          c.progress.count('nightsSlept');
          c.save(t('toasts.rested'));
        }, 1);
      },
    );
  }

  reset(): void {
    this.shop = null;
    this.pending = null;
    this.view = null;
  }
}
