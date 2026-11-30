import type { HumanoidLook } from '../characters/Humanoid';
import type { CoatKind, HatKind } from '../game/Types';

const SKIN = [0xc49796, 0xaf7d7e, 0x8f6263, 0x6b4a48, 0xd9b3ab];
const HAIR = [0x150607, 0x2d0a0d, 0x6e6c6a, 0xd3b9b7, 0x480e13, 0x030303];
const CLOTH = [0x2d0a0d, 0x480e13, 0x72151d, 0xaf7d7e, 0xd3b9b7, 0xe6dfd8, 0x6e6c6a, 0x8f6263, 0x150607, 0xa5a29e];
const LIGHT = [0xd3b9b7, 0xe6dfd8, 0xf1ede7, 0xeeb9b9, 0xaf7d7e, 0xa5a29e];
const DARK = [0x150607, 0x2d0a0d, 0x480e13, 0x030303, 0x6e6c6a];

const pick = <T>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)];

function weighted<T>(options: ReadonlyArray<readonly [T, number]>): T {
  let total = 0;
  for (const o of options) total += o[1];
  let r = Math.random() * total;
  for (const o of options) {
    r -= o[1];
    if (r <= 0) return o[0];
  }
  return options[0][0];
}

/** A random resident: suits and dresses in the city, hats and ponchos out in the basin. */
export function randomLook(desert: boolean): HumanoidLook {
  const skirt = Math.random() < (desert ? 0.25 : 0.38);
  const hat = desert
    ? weighted<HatKind>([['cowboy', 68], ['none', 18], ['bowler', 8], ['cap', 6]])
    : weighted<HatKind>([['none', 42], ['bowler', 24], ['cap', 20], ['cowboy', 14]]);
  const coat = desert
    ? weighted<CoatKind>([['duster', 30], ['vest', 28], ['poncho', 24], ['none', 18]])
    : weighted<CoatKind>([['none', 44], ['vest', 28], ['duster', 20], ['poncho', 8]]);
  const jacket = pick(CLOTH);
  return {
    skin: pick(SKIN),
    jacket,
    shirt: pick(LIGHT),
    pants: skirt ? pick(CLOTH) : pick(DARK),
    shoes: pick(DARK),
    hair: pick(HAIR),
    mysticalWestern: 0x2d0a0d,
    bulk: 0.86 + Math.random() * 0.3,
    height: 0.93 + Math.random() * 0.13,
    visor: false,
    weapon: 'none',
    hat,
    hatColor: pick(DARK.concat(CLOTH)),
    coat,
    coatColor: coat === 'none' ? jacket : pick(CLOTH),
    bandana: desert && Math.random() < 0.3,
    skirt,
    longHair: skirt ? Math.random() < 0.8 : Math.random() < 0.12,
    beard: !skirt && Math.random() < 0.3,
  };
}
