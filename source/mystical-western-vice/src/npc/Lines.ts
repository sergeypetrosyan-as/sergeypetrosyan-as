import type { WeatherKind } from '../game/Types';
import { k, t } from '../i18n';

/**
 * Short lines townsfolk say. Kept in one place so tone stays consistent. The English
 * here is the source; players read `npc.<kind>.<index>` in their language.
 */
export const LINES = {
  greet: ['Evening, drifter.', 'Howdy.', 'Mind the tide.', 'Nice hat.', "You're new in Vice.", 'Stay out of the gulch.', 'Dust is coming, I can smell it.', 'Keep your powder dry.'],
  greetGood: ['There goes the one who helped us.', 'Drinks are on me next time, friend.', 'Vice sleeps better for you.', "Marshal speaks well of you."],
  greetBad: ['Keep walking.', "I've got nothing for you.", "We know what you've done.", 'Not here. Please.'],
  night: ['Late to be out.', 'The moon is watching tonight.', 'Lock your doors after dark.', "Lights at Hollow Rest again..."],
  rain: ['Finally, rain.', 'Roads turn to glass in this.', 'Get under a porch, fool.'],
  dust: ["Can't see my own boots.", 'Cover your mouth!', 'Storm like this buries wagons.'],
  bloodmoon: ['Red moon. Stay inside.', "The stones are humming. Hear it?", "Kane's people ride on nights like this."],
  bump: ['Watch it!', 'Easy, friend.', 'Hey!', 'Mind yourself.'],
  scared: ['Gunfire!', 'Run!', "They're shooting!", 'Get down!', 'Somebody fetch the marshal!'],
  surrender: ["Don't shoot!", 'Take it, just take it!', "I've got a family!", 'Easy... easy now.'],
  robbed: ["That's all I have!", 'Take it and go!'],
  honk: ['Alright, alright!', "I'm moving!", 'Lunatic!'],
  carjack: ['That is my car!', 'Thief! THIEF!', "You'll hang for that!"],
  chatA: ['You hear about the freight?', 'Kane was seen at the gulch.', 'Mercantile raised prices again.', 'They found another carved stone.', 'Starlite is showing a picture tonight.', "Rosa's herd is thin this year."],
  chatB: ["Hush. Not so loud.", "I heard. Bad business.", "Always the same in this town.", "Somebody ought to do something.", "I'll believe it when I see it.", 'Pour me another and tell it again.'],
  tips: [
    'They say moon shards wash up where folk rarely look. Behind things. Under things.',
    'The saloon in Dustwater sells rumours cheaper than whiskey.',
    'Marshal Calder forgives a lot for the right fee.',
    'A fresh coat of paint at Coyote Customs and the law forgets your car.',
    'Stand in the stones at Moonfall after dark with a few shards in your pocket. See what answers.',
    'Noon in Dustwater. Main Street. There is always someone who wants to draw.',
    'The freight does not stop. Not for trucks, not for you.',
    'Off the road a sports car is a sled. Take a truck or a buggy.',
    'Crouch and the Red Hand look right past you. For a while.',
    'Sleep at the Moonglow and the night is over when you say so.',
    "Bottles behind the gunsmith. Thirty seconds. Don't waste shells.",
    'Sand eats grip. Rain eats more.',
  ],
  law: ['Drop it!', 'Vice Marshals! Stand down!', "You're done running!", 'Surround them!'],
  redhand: ['For the Red Hand!', "Kane sends his regards!", 'Put them in the dust!', "You're a long way from the city!"],
} as const;

export type LineKind = keyof typeof LINES;

export function line(kind: LineKind): string {
  const pool = LINES[kind];
  return t(k('npc', kind, Math.floor(Math.random() * pool.length)));
}

/** A greeting coloured by the player's standing, the hour and the sky. */
export function greeting(honor: number, night: boolean, weather: WeatherKind): string {
  const r = Math.random();
  if (weather === 'bloodmoon' && night && r < 0.6) return line('bloodmoon');
  if (weather === 'dust' && r < 0.5) return line('dust');
  if ((weather === 'rain' || weather === 'storm') && r < 0.4) return line('rain');
  if (honor < -25 && r < 0.75) return line('greetBad');
  if (honor > 30 && r < 0.6) return line('greetGood');
  if (night && r < 0.4) return line('night');
  return line('greet');
}
