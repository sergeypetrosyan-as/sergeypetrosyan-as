import type { V3 } from '../world/sdf';

// All of the game's words live here.

export const PLATES = {
  rules: [
    { t: 'RULES OF THE HOUSE', s: 46 }, { t: ' ', s: 14 },
    { t: 'I. Speak once.', s: 36 }, { t: 'II. Do not answer yourself.', s: 36 },
    { t: 'III. What is returned', s: 36 }, { t: 'is not addressed to you.', s: 36 },
    { t: 'IV. When the bell walks,', s: 36 }, { t: 'be no one.', s: 36 },
    { t: 'V. If you hear a sound', s: 36 }, { t: 'you have not made,', s: 36 }, { t: 'make it.', s: 36 },
    { t: ' ', s: 14 }, { t: 'O. Thole, Precentor. 1913', s: 26, i: true },
  ],
  horn: [{ t: 'The horn does not hear you.', s: 30 }, { t: 'It hears what is returned.', s: 30 }, { t: 'Knock beside it, and wait.', s: 26, i: true }],
  shoes: [{ t: 'VISITORS WILL REMOVE THEIR SHOES', s: 28 }, { t: 'They will be kept for you.', s: 26, i: true }],
  unison: [{ t: 'THIS DOOR WANTS TWO', s: 38 }, { t: 'One horn returned, one horn live, together.', s: 27 }, { t: 'Brothers working alone will need to hurry.', s: 24, i: true }],
  nave: [{ t: 'IN THE NAVE', s: 38 }, { t: 'THE SERVICE IS CONTINUOUS', s: 34 }, { t: 'Do not let it lapse.', s: 28, i: true }],
  ante: [{ t: 'BEYOND HERE THE ORDER IS NOT KEPT', s: 36 }, { t: 'What you hear is owed.', s: 30 }, { t: 'Make it, there, in that number, before it lapses.', s: 27, i: true }],
};

export interface Niche { id: string; pos: V3; ry: number; name: string; dates: string; text: string; voice: { pitch: number; rate?: number; breath?: number; shake?: number } | null; after?: string }
const H = Math.PI / 2;
export const NICHES: Niche[] = [
  { id: 'pruitt', pos: [-6.45, 0, -53], ry: H, name: 'Adela Pruitt', dates: 'spoken 9 March 1912 · died 9 March 1912', text: 'Tell Hal the blue cup is his. Tell him I did hear him come in.', voice: { pitch: 185, rate: 0.85, breath: 0.45, shake: 0.03 } },
  { id: 'sayle', pos: [6.45, 0, -53], ry: -H, name: 'Edwin Sayle', dates: 'returned 2 June 1913 · died 14 June 1913', text: 'The stairs. Who has put out the lamp on the stairs?', voice: { pitch: 112, rate: 1, breath: 0.2 }, after: 'Twelve days. He said it, and then he had twelve days to go and say it.' },
  { id: 'lottie', pos: [-6.45, 0, -67], ry: H, name: 'Lottie Marsh, aged six', dates: 'returned 1 November 1913 · died 3 December 1913', text: 'Eighteen, nineteen, twenty. Coming, ready or not. Brother? You are meant to be hiding.', voice: { pitch: 310, rate: 1.05, breath: 0.2 }, after: 'Somebody took her down here and played a game with her. To make it come out right.' },
  { id: 'wife', pos: [7.95, 0, -67], ry: H, name: 'Mrs. J. Orrell', dates: 'returned 1915 · completed 1919', text: 'That is not my husband. My husband is at home. That is only his voice. Please, I should like to go up now.', voice: { pitch: 205, rate: 1.1, breath: 0.25, shake: 0.035 }, after: 'Completed. They wrote completed.' },
  { id: 'thole', pos: [20.3, 0, -53], ry: -H, name: 'Osric Thole, Precentor', dates: 'returned 1913 · not yet said', text: '(A breath, drawn in. As if to speak. Nothing follows it.)', voice: null, after: 'He heard his own last word and he has not said it. He just has not said it.' },
  { id: 'maud', pos: [-20.3, 0, -67], ry: H, name: 'M. Vesterling', dates: 'returned 1931 · not yet said', text: '(Knocking. Three. One. Two.)', voice: null, after: 'I was nineteen in 1931. I had never heard of this place.' },
];

export interface Paper { id: string; title: string; body: string[]; pos?: V3; label?: string }
export const PAPERS: Paper[] = [
  { id: 'letter', title: 'From Pell & Anstey, solicitors', body: ['14 January 1958', 'Dear Miss Vesterling,', 'You come recommended as a sounder: a person who can tell by knocking what is behind a wall. Our client wishes the salt workings at Low Quill sounded for voids before they are flooded in March.', 'We enclose an item from the house’s stores which we believe to be yours. It is a wax cylinder. The label is dated 1931. We have played it. It is a woman’s voice, and she gives your name, and says that she is behind the wall.', 'We should be glad to know how you would like it returned.'] },
  { id: 'guest', title: 'The visitors’ book', pos: [-3.95, 1.18, -9.1], label: 'Read the visitors’ book', body: ['Two columns: Went down. Came up.', 'The first column is full on every page. The second column stops in the autumn of 1913.', 'Someone has gone on ruling the lines for it.', 'The last entry is today’s date. The ink is dry and has been dry for a long time. Under Went down it says: M. Vesterling, sounder. Deaf on the left. She will not mention it.'] },
  { id: 'roster', title: 'Attendant’s roster', pos: [9.7, 0.8, -54.3], label: 'Read the roster', body: ['For the brother on nights.', 'It cannot see and it does not reason. It has lost a sound and it goes to every sound to find out if that is the one. So: let it go to one that is not you.', 'You have fourteen seconds between a thing and its return. That is long enough to be elsewhere.', 'It listens with the mouth of the bell to the floor. When it does that, do not shift your weight.', 'In the felt cells it cannot hear you at all. Do not stay. You will want to.', 'Do not lead it about too often. Brother Amis did it every night for a week and on the seventh it did not go to the sound. It went to where he had gone after.'] },
  { id: 'service', title: 'Order of continuous service', pos: [2.2, 0.75, -116.2], label: 'Read the order of service', body: ['The congregation was promised that the service would not stop. It has been explained to them that it has not stopped.', 'They will keep their places so long as they can hear something. It need not be music. Walking will do. A knock will do, and its return will do again fourteen seconds after, which is a mercy to a man with his hands full.', 'If it falls quiet they will come forward to see what is the matter.', 'Three stops, west aisle, east aisle, and the desk. Draw all three and she will play herself. The east gate opens to her return, not before.'] },
  { id: 'memo', title: 'Thole, to the brothers', pos: [34.6, 1.06, -108.6], label: 'Read the memorandum', body: ['3 June 1913', 'Mr. Sayle’s last words were returned to us last night in the ordinary way. Mr. Sayle is upstairs having his breakfast.', 'I have thought about what is owed. If the salt has given back a sound that no one ever makes, then there is a hole in things the exact shape of that sound, and I do not think a hole of that kind stays where it is.', 'I propose that Mr. Sayle be shown the stairs.'] },
  { id: 'slype', title: 'A page folded small', pos: [6.4, 0.5, -37.2], label: 'Read the folded page', body: ['In your own handwriting, which you have not written:', 'She is early. She always looks smaller than you remember being.', 'Do not call out. She will hear it, and she will tell no one, and you know exactly what that costs because you are what it costs.', 'Three. One. Two. Then she goes on, and so do you.'] },
  { id: 'cochlea', title: 'Scratched into a brass rib', pos: [0, 0, 0], label: 'Read the scratches', body: ['He said there was one room it could not hear and that he would go there when his word came for him.', 'He never went. He is afraid of what he would hear in it with the salt not talking.', 'He makes other people say things instead. He thinks if enough of them do, one of them will say his.'] },
  { id: 'deadroom', title: 'A sounder’s card, 1953', pos: [52.4, -5.46, -64.9], label: 'Read the card', body: ['HARROW DEEP. 11 November 1953. Fall at the east heading.', 'Men unaccounted for: eleven.', 'Sounder: M. Vesterling. Position: rescue side, left ear to the rock.', 'Time listened: 45 seconds.', 'Heard: nothing', 'The last word has been written over so many times that it has gone through the card.'] },
];

export const LEDGER_ID = 'ledger';
export function ledgerPages(s: { knocks: number; steps: number; deaths: number; returns: number; secrets: number }): { title: string; body: string[] } {
  const n = (v: number, a: string, b: string) => `${v} ${v === 1 ? a : b}`;
  return {
    title: 'Returned, Not Yet Said', body: [
      'The hand is Thole’s and the ink is from 1931.',
      'VESTERLING, Maud. Sounder. Entered by the lift, in felt.',
      `Item: ${n(s.knocks, 'knock', 'knocks')} of a small hammer, to this page. Item: ${n(s.steps, 'footfall', 'footfalls')}. ${s.returns ? `Item: ${n(s.returns, 'return', 'returns')}, which she listened to as though they might be someone else.` : ''}`,
      s.deaths ? `Item: ${n(s.deaths, 'breath, interrupted', 'breaths, interrupted')}. Paid on account.` : 'Item: no breath interrupted. She has been careful. It makes no difference to the total.',
      s.secrets ? `Item: ${n(s.secrets, 'wall', 'walls')} opened that we had closed.` : 'Item: she has walked past our closed walls and not asked about them.',
      'Item: one breath, just now, on reading her own name.',
      'OUTSTANDING: three knocks, one, two. To be given at the room that does not hear. To be heard at Harrow Deep, 11 November 1953, by herself. Not yet said.',
    ],
  };
}

export const T = {
  // thoughts
  start: 'Fourteen seconds. The solicitor said it like a joke. Whatever you do down there, it does again.',
  firstReturn: 'That was me. That was my own foot.',
  hornWait: 'It wants the return. Knock beside it, then keep still and let it come back.',
  figure: 'There is somebody at the end with a lamp.',
  figure2: 'Three. One. Two. That is not in the code book.',
  figureGone: 'The other side of the bars. Warm. Nobody.',
  words: 'All these little rooms.',
  tollSeen: 'It walked past on its hands.',
  tollRule: 'It went to where I was. Not to where I am.',
  tollLearn: 'It did not go to the sound. It went to where I went after.',
  hollow: 'Hollow. There is a room behind that. Three good ones will bring it down.',
  timed: 'The door listens from here and opens over there. Fourteen seconds, and then it will not wait.',
  reed: 'A reed for a horn. Bent brass. It still tastes of somebody.',
  shut: 'It has shut behind me. Nothing comes through that. I can wait, and listen, and lift it when I like.',
  needReed: 'This horn has no reed. It cannot hear a thing.',
  fitted: 'Now one of me here and one of me there. Knock at one, walk, and knock at the other on the return.',
  nave: 'They have been sitting so quietly.',
  naveMove: 'They only stop when there is something to hear.',
  stop: 'It is moving. Slowly, slowly.',
  organ: 'The gate wants her return. Fourteen seconds.',
  ledger: 'This was written in 1931.',
  ante: 'That was a knock. I have not knocked.',
  ante2: 'It is owed. Then I had better pay it.',
  slype: 'I know this gallery. I know those bars.',
  slypeHer: 'That is my coat.',
  slypeDone: 'She stopped. She is writing it down as nothing.',
  precentor: 'Do not listen. Do not listen to it.',
  dead: 'Oh. I can hear out of it. I can hear out of the left.',
  dead2: 'It does not come back in here. Nothing comes back.',
  // instructions
  hintMove: 'Move with {move}. Look with the mouse.',
  hintKnock: '{knock} to knock. Sound is the only honest light down here.',
  hintCrouch: 'Hold {crouch} to go quietly. Felt is quieter still.',
  hintRun: 'Hold {run} to run. It will come back as running.',
  hintCover: 'Hold {cover} to stop your ears.',
  hintBooth: 'Felt. Nothing carries from here.',
  hintOwed: 'Owed: {n}, at the gold.',
};

export const DEATHS: Record<string, { lines: string[]; under: string }> = {
  toll: { lines: ['It lowered the bell over you', 'and inside it was quiet, and there was room.'], under: 'It was not the sound it had lost. It kept it anyway.' },
  pew: { lines: ['They made a space for you', 'in the second row.'], under: 'The service is continuous.' },
  precentor: { lines: ['He opened your mouth', 'and it was not his word either.'], under: 'He will ask the next one.' },
};

export const CREDITS = ['ANTEPHON', '', 'Conceived, written, built, lit and scored', 'in code, with no recorded sound', 'and no borrowed picture', '', 'Set in IM Fell English,', 'cut for Dr. John Fell, revived by Igino Marini', '', 'Three.js for the light', '', 'With thanks to every sounder', 'who said what they heard'];
