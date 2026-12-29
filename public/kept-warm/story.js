'use strict';
// Story: Autumn. One evening, lived from both sides, and the rule the house reads back to you.
const fresh = () => ({ ch: 0, prep: [], texted: false, rule: 'AT SEVEN', said: [], style: '', need: '', tell: '', wouldReply: null, wish: '', rep: '', d: null, g: null, rate: '' });
let S = fresh();
const save = () => { try { localStorage.setItem('keptwarm', JSON.stringify(S)); } catch { } window.claude?.hot?.snapshot?.(() => S); };

const PREP = {
  taste: ['Taste the soup', 315, 372, 'You taste the soup. It needed salt twenty minutes ago. Now it only needs someone to eat it.'],
  music: ['Put a record on', 530, 392, 'The record you always put on when someone is coming.'],
  table: ['Set two places', 880, 478, 'Two bowls. You move one an inch to the left, and then back.'],
  candle: ['Light the candle', 1040, 478, 'One match. The room pulls in closer.'],
  sit: ['Sit for a minute', 1214, 520, 'You sit, and let the house be quiet. Ten minutes of nobody needing anything.'],
  room: ['Shut that door', 1860, 400, 'You shut the door on the spare room. Boxes, mostly. Nobody needs to see that tonight.'],
  phone: ['Text Sam', 2030, 440, 'You text Sam: “Soup’s on. See you at 7:00.” Delivered.']
};
const WAIT = {
  'WAITING': ['The table stays as it is. The soup grows a skin. You keep finding yourself facing the door.', 'The rule over the stove says WAITING. You said 7:00, and you held the whole evening still for it.'],
  'KEPT WARM': ['You turn the flame low and give the pot a stir. It will be ready whenever.', 'The pot is still warm. You kept dinner going for someone who was an hour late.'],
  'MINE': ['You fill a bowl and eat at the counter, standing up. It is good soup.', 'One bowl by the sink. You fed yourself first, and didn’t wait for permission.'],
  'OFF': ['You turn off the stove. The kitchen gets very quiet.', 'The stove was cold by 7:30. You called it off yourself, before Sam could.']
};
const WHAT = { I: ['FINE', 'WORRIED', 'HUNGRY', 'HURT', 'HERE'], YOU: ['FINE', 'LATE', 'HUNGRY', 'HURT', 'HERE'], DINNER: ['FINE', 'COLD', 'RUINED', 'OVER'] };
const VERB = { I: ['AM', 'AM NOT'], YOU: ['ARE', 'ARE NOT'], DINNER: ['IS', 'IS NOT'] };
const REPLY = {
  'I|P|FINE': ['hide', '“Good,” Sam says, too fast. You both know it isn’t true.'],
  'I|N|FINE': ['direct', 'Sam stops with one arm out of the coat. “No,” Sam says. “I can see that.”'],
  'I|P|WORRIED': ['direct', '“About me?” Sam looks at the floor. “I should have thought of that.”'],
  'I|N|WORRIED': ['hide', '“Okay,” Sam says. Neither of you believes it.'],
  'I|P|HUNGRY': ['hint', '“Me too,” Sam says, to the stove, not to you.'],
  'I|N|HUNGRY': ['hint', '“Oh.” Sam looks at the cake as if it has grown heavier.'],
  'I|P|HURT': ['direct', 'Sam goes still. “Because I’m late.” A breath. “Okay. That’s fair.”'],
  'I|N|HURT': ['hide', '“I didn’t say you were,” Sam says. Then, quieter: “Are you?”'],
  'I|P|HERE': ['care', '“I know,” Sam says. “You always are.” It’s half thank you, half sorry.'],
  'I|N|HERE': ['hide', 'Sam looks at you, standing right there. “No,” Sam says slowly. “I guess you’re not.”'],
  'YOU|P|FINE': ['excuse', '“Am I?” Sam laughs a second too late. “Yeah. Today was fine.”'],
  'YOU|N|FINE': ['care', 'Sam’s face does something small. “I’m fine,” Sam says. It is the least convincing thing anyone has said tonight.'],
  'YOU|P|LATE': ['blame', '“I know.” Sam’s shoulders drop an inch. “I know I am.”'],
  'YOU|N|LATE': ['excuse', '“I’m an hour late.” Sam looks at you. “You don’t have to do that.”'],
  'YOU|P|HUNGRY': ['care', '“Starving,” Sam admits. “I had a coffee at noon, and nothing since.”'],
  'YOU|N|HUNGRY': ['hint', '“I could eat,” Sam says, carefully.'],
  'YOU|P|HURT': ['care', '“What? No.” Too fast. “Why, do I look it?”'],
  'YOU|N|HURT': ['blame', '“No,” Sam says. “I suppose I’m not the one who waited.”'],
  'YOU|P|HERE': ['care', 'Sam breathes out. “I’m here.” Something in the room unclenches.'],
  'YOU|N|HERE': ['blame', '“I’m standing right in front of you.” But Sam knows what you mean.'],
  'DINNER|P|FINE': ['hide', '“Oh, good.” Sam looks into the pot. Dinner does not look fine.'],
  'DINNER|N|FINE': ['hint', '“We can heat it up,” Sam says. “That’s the good thing about soup.” It misses by a mile.'],
  'DINNER|P|COLD': ['hint', '“I can heat it,” Sam says, glad to have something to offer.'],
  'DINNER|N|COLD': ['excuse', () => S.rule === 'KEPT WARM' || S.rule === 'WAITING' ? '“It’s not?” Sam looks at the stove, and then at you, and works out who kept it going.' : '“It’s not?” Sam puts a hand near the pot. It is. Sam doesn’t say so.'],
  'DINNER|P|RUINED': ['blame', '“It’s soup,” Sam says. “You can’t ruin soup.” Sam hears how that sounds.'],
  'DINNER|N|RUINED': ['excuse', '“No,” Sam agrees, a little too gratefully. “No. It’ll be great.”'],
  'DINNER|P|OVER': ['blame', 'Sam stands very still, coat still on. “Do you want me to go?”'],
  'DINNER|N|OVER': ['care', '“No,” Sam says. “I’d like it not to be.”']
};
const NEED = {
  'MY TIME': 'An hour is an hour. You wanted someone to treat yours as real.',
  'BEING SEEN': 'You made something with care, and wanted someone to walk in and see it.',
  'COMING SECOND': 'Something else came first tonight. You noticed how quickly you believed it always does.',
  'BEING SCARED': 'Around 7:40 you stopped being annoyed, and started listening for sirens.',
  'SOUP': 'You look under it twice. It really is about the soup.'
};
const TELL = {
  say: ['Say it out loud', () => S.need === 'SOUP' ? 'Sam looks at the pot, and then at you. “It really is about the soup.” A nod. “Okay. I can work with soup.”' : 'Sam goes quiet. “Oh,” Sam says. “I didn’t know it was that.”'],
  put: ['Put SOUP back on top, and say nothing', () => S.need === 'SOUP' ? '“It’s only soup,” you agree, and put the word back. It fits exactly.' : 'You press the word back into place. It nearly fits. Sam looks relieved, and then doesn’t.'],
  ask: ['Ask instead: “Would you have waited for me?”', '“Of course I would.” Sam frowns. “Wait. Is that what this is about?”']
};
const WISH = { sorry: '“I’m sorry. You were waiting.”', job: '“I didn’t get the job.”', nearly: '“I almost didn’t come, and I wanted to.”', bread: '“The bakery was shut.”' };
const REP = {
  feed: [() => (S.rule === 'KEPT WARM' ? 'The soup is still warm. You fill two bowls.' : 'You heat the soup, and fill two bowls.') + ' Sam eats without talking for a while.', 'Then, into the bowl: “I didn’t get the job.”', 'You push the salt across the table. It is the right thing to push.'],
  ask: ['“How was today? Really.”', 'Sam opens their mouth to say “fine,” and it doesn’t come out.', '“I didn’t get the job,” Sam says. You pull out the other chair.'],
  sorry: ['“I made tonight about the clock. I’m sorry.”', '“You don’t have to,” Sam says. “I know,” you say.', 'Sam sits down at last. “I’m sorry too. I had a phone. I should have used it.” And then: “I didn’t get the job.”'],
  cake: ['You cut the cake straight down the middle of Greg’s birthday.', 'Sam laughs, a real one, with some of the day falling out of it.', '“I didn’t get the job,” Sam says, with a mouth full of icing.']
};
const PREPSEE = {
  music: 'You put a record on before anyone came. You wanted the room to be glad to see someone.',
  candle: 'The candle is nearly gone. You lit it before anyone was here to see it.',
  table: 'Two bowls. You were counting on two.',
  taste: 'A spoon by the stove, used more than once. You wanted to get it right.',
  room: 'One door is still shut. You decided what tonight was allowed to see.',
  sit: 'One chair is pulled out. Before anyone came, you kept a minute for yourself.',
  phone: 'Your phone is face up on the hall table. You reached out first, before there was any reason to.'
};
const tellSee = () => S.tell === 'say' ? (S.need === 'SOUP' ? 'The word SOUP is face up on the table. You said it was about the soup, and it was.' : `There is a word on the table, face up: ${S.need}. You let Sam read it.`)
  : S.tell === 'put' ? (S.need === 'SOUP' ? 'The word SOUP sits on the table, a little crooked. There was nothing under it, and you still didn’t say so.' : `The word SOUP isn’t lying flat. Underneath, it still says ${S.need}. Sam went home without hearing it. There is always Thursday.`)
    : `There is a question on the table: would you have waited for me? Under it, unsaid: ${S.need}.`;
const samSee = () => S.wouldReply ? 'Your phone. When you were Sam, you wrote the reply, even though it never sent. You know what you would have wanted to send.' : 'Your phone. When you were Sam, you turned it face down. You know that silence from the inside now.';
const NOUN = ['CARE', 'LOVE', 'HONESTY', 'PEACE', 'TRUST', 'HOME'];
const END = ['SAYING IT', 'SAYING IT ANYWAY', 'NOT ASKING', 'KNOWING WITHOUT ASKING', 'WAITING', 'SHOWING UP', 'MAKING ROOM', 'LETTING IT GO', 'SOUP ON THURSDAYS'];
function guess() {
  const st = S.style;
  if (S.need === 'SOUP' && S.tell !== 'ask') return ['HOME', 'IS', 'SOUP ON THURSDAYS'];
  if (S.tell === 'ask') return ['CARE', 'IS', 'KNOWING WITHOUT ASKING'];
  if (S.tell === 'put') return st === 'hide' ? ['PEACE', 'IS', 'NOT ASKING'] : st === 'hint' ? ['LOVE', 'IS', 'WAITING'] : st === 'care' || st === 'excuse' ? ['LOVE', 'IS', 'MAKING ROOM'] : ['PEACE', 'IS', 'LETTING IT GO'];
  return st === 'direct' || st === 'blame' ? ['HONESTY', 'IS', 'SAYING IT'] : st === 'care' || st === 'excuse' ? (S.rule === 'KEPT WARM' || S.rule === 'WAITING' ? ['LOVE', 'IS', 'SHOWING UP'] : ['CARE', 'IS', 'MAKING ROOM']) : ['TRUST', 'IS', 'SAYING IT ANYWAY'];
}
const ruleText = () => S.d ? S.d.join(' ') : '';
const stoveTiles = () => [{ x: 318, y: 256, words: [['DINNER', 'who'], ['IS', 'verb'], [S.rule, 'what']] }];
const doorTiles = d => [{ x: 2225, y: 186, size: 16, words: [[d[0], 'who'], [d[1], 'verb'], [d[2], 'what']] }];

// Put the house in the state the story has reached, so any chapter can be started cold.
function house(o = {}) {
  setScene('house'); playAs('');
  if (cardEl.className === 'on') fade(false);   // a chapter resumed from the title screen starts behind the black card
  const you = actor('you', o.you ?? 620, { dir: o.dir ?? 1 }); G.ctl = you;
  Object.assign(G.props, { bowls: S.prep.includes('table'), candle: S.prep.includes('candle'), roomShut: S.prep.includes('room'), bowl: S.rule === 'MINE', doorOpen: false, cake: false, bloom: 0 }, o.props);
  G.sky = { a: 'sky_dusk', b: 'sky_night', k: o.night ?? 0 }; G.tint = (o.night ?? 0) * .2; G.clock = o.clock || [6, 50]; G.tiles = stoveTiles(); G.bakery = 0;
  stopLoop('sea'); stopLoop('bgm_street');
  if (S.rule !== 'OFF') loop('simmer', S.rule === 'KEPT WARM' ? .2 : .12); else stopLoop('simmer');
  if (S.prep.includes('music')) { loop('bgm_home', o.vol ?? .45); loop('crackle', .1); }
  return you;
}

const CH = [
  async function ready() {
    const you = house(); await fade(false);
    await card('Autumn', 'Thursday is soup night.');
    await say('Sam is your best friend. Thursday is soup night, and has been for three years.');
    await say('Today Sam finds out about a job they badly want. Either way, they’re coming at 7:00, and bringing one thing: bread.');
    await say('It’s 6:50. The house is yours for ten minutes.');
    let first = true;
    while (S.prep.length < 3) {
      const left = Object.keys(PREP).filter(k => !S.prep.includes(k));
      const id = await pick(left.map(k => ({ id: k, x: PREP[k][1], y: PREP[k][2], label: PREP[k][0] })), first ? 'Walk with the arrow keys, or tap a label. Each one is something you could do before Sam comes. There’s time for three.' : `There’s time for ${3 - S.prep.length === 1 ? 'one more thing' : 'two more things'}.`);
      first = false; S.prep.push(id);
      if (id === 'music') { loop('bgm_home', .45); loop('crackle', .1); }
      if (id === 'table') G.props.bowls = true;
      if (id === 'candle') { sfx('match', .5); G.props.candle = true; }
      if (id === 'room') { sfx('door', .4); G.props.roomShut = true; }
      if (id === 'phone') { S.texted = true; sfx('note', .3, 1.5); }
      if (id === 'sit') { you.x = 1214; you.dir = -1; you.pose = 'sit'; you.sitY = 638; }
      await say(PREP[id][3]);
      if (id === 'sit') { you.pose = 'idle'; you.sitY = null; you.x = 1150; }
      save();
    }
    for (let i = 0; i < 3; i++) { sfx('tick', .5); await wait(280); }
    await tween(G.clock, 1, 60, 1.6); G.clock = [7, 0];
    await say('7:00.');
  },
  async function waiting() {
    const you = house({ you: G.actors.you?.x ?? 900, clock: [7, 0] });
    await Promise.all([tween(G.sky, 'k', .55, 3), tween(G, 'tint', .1, 3), tween(G.clock, 1, 25, 3)]);
    await card('7:25', null, 1700, true);
    await say('No Sam. No bread.');
    sfx('note', .3, 1.5);
    await say(S.texted ? 'You text again: “You close?” Delivered. Not read.' : 'You text Sam: “You close?” Delivered. Not read.');
    await say('There is a rule hanging over the stove: DINNER IS AT SEVEN.');
    await say('In this house, what’s written is what’s true. It’s only words on a string, though. You could change it.');
    await pick([{ id: 'rule', x: 318, y: 300, label: 'Change the rule' }], 'The rule is over the stove, at the far end of the kitchen.');
    const v = await slots([{ key: 'a', kind: 'who', label: 'What', opts: ['DINNER'], auto: true }, { key: 'b', kind: 'verb', label: 'Is', opts: ['IS'], auto: true }, { key: 'c', kind: 'what', label: 'How it stands', opts: Object.keys(WAIT) }],
      { prompt: 'Change the last word, and the kitchen changes with it. Tap a word, or drag it up.', go: 'Hang it back up', note: v => v.c ? WAIT[v.c][0] : '' });
    S.rule = v.c; G.tiles = stoveTiles(); G.props.bowl = S.rule === 'MINE';
    if (S.rule === 'OFF') stopLoop('simmer'); else loop('simmer', S.rule === 'KEPT WARM' ? .2 : .12);
    await say(WAIT[S.rule][0]); save();
    await Promise.all([tween(G.sky, 'k', 1, 3.5), tween(G, 'tint', .2, 3.5), tween(G.clock, 1, 64, 3.5)]); G.clock = [8, 4];
    await card('8:00', null, 1500, true);
    sfx('knock', .8);
    await say('Three knocks. You know the knock.');
    await pick([{ id: 'door', x: 2225, y: 400, label: 'Open the door', box: [2130, 150, 2330, 670] }], 'Someone is at the front door, down the hall.');
  },
  async function arrive() {
    const you = house({ you: 2120, night: 1, clock: [8, 4] });
    sfx('door', .5); G.props.doorOpen = true;
    const sam = actor('sam', 2228, { dir: -1, cake: true });
    await say('“I’m sorry. I’m so sorry. The bakery was shut.”', 'sam');
    await say('Sam is holding a birthday cake. The icing says HAPPY BIRTHDAY GREG. Neither of you knows a Greg.');
    await say('“It was all they had.”', 'sam');
    G.props.doorOpen = false; sfx('door', .3, 1.2);
    await Promise.all([walkTo(you, 850, 170, 1), walkTo(sam, 1090, 150, -1)]);
    sam.cake = false; G.props.cake = true; sfx('card', .5, .7);
    await say(G.props.bowls ? 'Sam sets the cake on the table, between the two bowls.' : 'Sam sets the cake on the bare table.');
    for (let n = 0; n < 2; n++) {
      const v = await slots([{ key: 'who', kind: 'who', label: 'Who', opts: ['I', 'YOU', 'DINNER'] }, { key: 'verb', kind: 'verb', label: 'Is or isn’t', opts: v => VERB[v.who] || ['IS', 'IS NOT'], auto: true }, { key: 'what', kind: 'what', label: 'What', opts: v => WHAT[v.who] || [] }],
        { prompt: n ? 'Say something else.' : 'You could say anything. Build it, one part from each column.', go: v => v.who && v.what ? `Say: “${v.who} ${v.verb} ${v.what}.”` : 'Say it' });
      const line = `${v.who} ${v.verb} ${v.what}`, r = REPLY[`${v.who}|${/NOT/.test(v.verb) ? 'N' : 'P'}|${v.what}`];
      S.said.push(line); if (!n) S.style = r[0];
      await say(`“${line[0] + line.slice(1).toLowerCase().replace(/\bi\b/g, 'I')}.”`, 'you');
      await say(typeof r[1] === 'function' ? r[1]() : r[1]);
      if (n || await choose([{ key: 1, label: 'Say something else' }, { key: 0, label: 'Leave it there', go: 1 }])) { if (n) break; } else break;
    }
    save();
  },
  async function under() {
    const you = house({ you: 850, night: 1, clock: [8, 8], props: { cake: true } });
    const sam = actor('sam', 1090, { dir: -1 });
    await say('After that, you don’t say much. The soup sits between you.');
    await say('Sam looks at the stove, and then at you.');
    await say('“Hey. It’s only soup.”', 'sam');
    await new Promise(res => {
      panel.innerHTML = `<p class="line n">One of those words is loose. Lift it.</p><div class="fixed"><span>IT</span><span>IS</span><span>ONLY</span><button class="loose" id="loose">SOUP</button></div>`;
      $('#loose').onclick = () => { sfx('slide', .4); res(); }; if (window.__auto) res();
    });
    const v = await slots([{ key: 'a', kind: 'who', label: 'It', opts: ['IT'], auto: true }, { key: 'b', kind: 'verb', label: 'Is', opts: ['IS ABOUT'], auto: true }, { key: 'c', kind: 'what', label: 'What was under it', opts: Object.keys(NEED) }],
      { prompt: 'There was something under it.', go: 'That’s the one', note: v => v.c ? NEED[v.c] : '' });
    S.need = v.c;
    S.tell = await choose(Object.keys(TELL).map(k => ({ key: k, label: TELL[k][0] })), 'Sam can tell there’s something you aren’t saying. What do you do with it?');
    const told = TELL[S.tell][1]; await say(typeof told === 'function' ? told() : told);
    await say('Neither of you says anything for a while.');
    await say('You only saw your half of that hour. I saw Sam’s. Come and look.', 'house');
    save(); await fade(true);
  },
  async function samsHour() {
    setScene('street'); stopLoop('bgm_home', 1.5); stopLoop('crackle', 1); stopLoop('simmer', 1);
    const sam = actor('sam', 700, { dir: 1 }); G.ctl = sam; G.bakery = 1; G.tint = .04; playAs('sam');
    loop('sea', .2, 2.5, 2400); loop('bgm_street', .42);
    await fade(false);
    await card('6:40', 'The other side of town. You are Sam now.');
    sfx('phone', .5);
    await say('Your phone rings. It’s the call about the job.');
    await say('They are very kind about it. You didn’t get it.');
    await say('The bakery is right behind you. Soup is at 7:00. You have time.');
    let id = await pick([{ id: 'bakery', x: 440, y: 480, label: 'Go in for the bread' }, { id: 'wall', x: 960, y: 500, label: 'Sit down for a second' }], 'You are Sam now. Walk with the arrow keys, or tap a label.');
    if (id === 'bakery') {
      await say('You get as far as the door. It’s bright in there, and somebody will ask how your day was.');
      await say('You turn around.');
      await pick([{ id: 'wall', x: 960, y: 500, label: 'Sit down for a second' }], 'The sea wall is just along the road.');
    }
    sam.x = 960; sam.dir = 1; sam.pose = 'sit'; sam.sitY = 598;
    await say('You sit on the sea wall. Only for a second.');
    if (S.texted) { sfx('phone', .3); await say('A message: “Soup’s on. See you at 7:00.” You don’t open it.'); }
    tween(G, 'bakery', 0, 4); tween(G, 'tint', .2, 5);
    await say('7:00 comes and goes. Behind you, the bakery light goes out. You hear it more than you see it.');
    sfx('phone', .4);
    await say(S.texted ? 'Another message: “You close?”' : 'A message: “You close?”');
    S.wouldReply = await choose([{ key: true, label: 'Write back: “Bad day. Running late. Coming.”' }, { key: false, label: 'Turn the phone face down' }], 'What do you do?');
    if (S.wouldReply) { await say('You type it. You look at it for a long time.'); await say('Sending it would make the day real. You put the phone in your pocket, unsent.'); }
    else await say('You turn it over on the stone. The sea doesn’t ask you anything.');
    await card('7:40', null, 1500, true);
    await say('You could go home. Nobody would blame you.');
    await say('But it’s Thursday.');
    sam.pose = 'idle'; sam.sitY = null;
    await pick([{ id: 'shop', x: 1640, y: 480, label: 'Try the corner shop' }], 'One window is still lit, further along.');
    await say('“Bread? Gone by five,” the shopkeeper says. “There’s that, if you want it. Greg never came.”');
    sam.cake = true; sfx('card', .5, .7);
    await say('HAPPY BIRTHDAY GREG, in blue icing. You carry it like something that might spill.');
    await pick([{ id: 'home', x: 2380, y: 480, label: 'Stop at the door' }], 'The house on the hill has its light on.');
    await say('On the step, you try out a few sentences under your breath. One of them is “Surprise!” You drop that one.');
    S.wish = await choose(Object.keys(WISH).map(k => ({ key: k, label: WISH[k] })), 'Which one do you most want to be able to say?');
    await say('The door opens. What comes out is: “The bakery was shut.”');
    save(); await fade(true);
  },
  async function repair() {
    const you = house({ you: 850, night: 1, clock: [8, 10], props: { cake: true }, vol: .32 });
    const sam = actor('sam', 1090, { dir: -1 });
    if (!S.prep.includes('music')) loop('bgm_home', .3);
    await fade(false);
    await card('8:10', 'Back in your kitchen. You are you again.', 2000, true);
    await say('Same kitchen. Same cake. Sam doesn’t know what you know now.');
    let id = await pick([{ id: 'feed', x: 318, y: 372, label: 'Heat the soup' }, { id: 'cake', x: 961, y: 470, label: 'Cut the cake' }, { id: 'sam', x: 1050, y: 440, label: 'Talk to Sam' }], 'What do you do?');
    if (id === 'sam') id = await choose([{ key: 'ask', label: 'Ask: “How was today? Really.”' }, { key: 'sorry', label: 'Say sorry for your part' }]);
    S.rep = id;
    if (id === 'feed') { G.props.bowls = true; loop('simmer', .2); await walkTo(you, 850, 170, 1); }
    for (const [i, l] of REP[id].entries()) await say(typeof l === 'function' ? l() : l, (id === 'ask' || id === 'sorry') && i === 0 ? 'you' : 'n');
    await say(G.props.candle ? 'You stay at the table a long time. The candle burns down between you.' : 'You stay at the table a long time. The lamp hums over the two of you.');
    await say('“For the record,” Sam says, “Greg has very good taste in cake.”');
    await say('“Same time next week?”', 'sam');
    await say('“Seven.”', 'you');
    await say('“Seven,” says Sam, who will try.');
    G.camFix = null;
    await Promise.all([walkTo(you, 2090, 160, 1), walkTo(sam, 2228, 160, 1)]);
    sfx('door', .5); G.props.doorOpen = true; sam.alpha = 1; await tween(sam, 'alpha', 0, 1.2); sam.vis = false; G.props.doorOpen = false; sfx('door', .3, 1.2);
    save();
  },
  async function theHouse() {
    const you = house({ you: 2090, night: 1, clock: [10, 40], props: { cake: true, bowls: G.props.bowls }, vol: .2 });
    stopLoop('bgm_home', 4); stopLoop('crackle', 4); G.props.candle = false;
    await say('Quiet now. I’m your house, and I’ve been paying attention all evening.', 'house');
    await say(PREPSEE[S.prep[0]], 'house');
    const seen = [];
    const lights = { stove: [318, 372, 'Look at the stove', () => WAIT[S.rule][1]], table: [961, 470, 'Look at the table', tellSee], phone: [2030, 440, 'Look at your phone', samSee] };
    while (seen.length < 3) {
      const id = await pick(Object.keys(lights).filter(k => !seen.includes(k)).map(k => ({ id: k, x: lights[k][0], y: lights[k][1], label: lights[k][2] })), seen.length === 2 ? 'One more to look at.' : seen.length ? 'Two more to look at.' : 'The house has marked three things it noticed tonight. Go and look at each.');
      seen.push(id); await say(lights[id][3](), 'house');
    }
    S.g = guess(); S.d = [...S.g]; G.tiles = stoveTiles().concat(doorTiles(S.d));
    await pick([{ id: 'door', x: 2225, y: 400, label: 'Read the new rule over the door', box: [2090, 120, 2360, 670] }], 'One more thing has changed. There are new words over the front door.');
    await say('In this house, what’s written is what’s true. So I wrote down what I think you believe about caring for someone.', 'house');
    await say('I only had one evening to go on. Change it until it’s true.', 'house');
    const v = await slots([{ key: 'a', kind: 'who', label: 'What', opts: NOUN, val: S.g[0] }, { key: 'b', kind: 'verb', label: 'Is or isn’t', opts: ['IS', 'IS NOT'], val: 'IS' }, { key: 'c', kind: 'what', label: 'How', opts: [...END], val: S.g[2], wide: true }],
      { tpl: 'minmax(0,1fr) minmax(0,.8fr) minmax(0,1.7fr)', go: v => v.a === S.g[0] && v.b === S.g[1] && v.c === S.g[2] ? 'It’s right. Leave it' : 'Now it’s true',
        note: v => { if (v.a && v.c) G.tiles = stoveTiles().concat(doorTiles([v.a, v.b, v.c])); return ''; },
        extra: '<form class="row" id="own"><input type="text" id="ownw" maxlength="24" autocomplete="off" aria-label="Your own ending" placeholder="Or write your own ending"><button class="b go">Add</button></form>' });
    S.d = [v.a, v.b, v.c]; G.tiles = stoveTiles().concat(doorTiles(S.d)); save();
    sfx('bloom', .6); loop('bgm_door', .5);
    G.sky = { a: 'sky_night', b: 'sky_bloom', k: 0 };
    tween(G.sky, 'k', 1, 6); tween(G.props, 'bloom', 1, 6); tween(G, 'tint', .06, 6);
    await say('I’ll keep it there. Now come to the kitchen window. I want to show you something.', 'house');
    await pick([{ id: 'win', x: 975, y: 330, label: 'Look out of the window', box: [770, 140, 1180, 420] }], 'The kitchen window is back past the table.');
    await say('The sky over the water has opened into color.');
    await say('It has never done that on a Thursday. It stays until you have finished looking.');
    sfx('phone', .4);
    await say('Your phone buzzes. Sam: “Home. Next Thursday I’m bringing bread. Actual bread. Tell Greg thanks.”');
    await say('Whoever knocks on that door next is getting someone who believes that. Lucky them.', 'house');
    await card('Autumn ends', ruleText(), 3200, true);
  }
];

function credits() {
  const rows = G.credits.filter(c => !/Hurricane/.test(c.title));
  return `<details class="credits"><summary>The paintings inside this game</summary>The skies, the sea, and the brushwork are taken from public-domain paintings in the Art Institute of Chicago’s open-access collection:<br>${rows.map(c => `${esc(c.artist)}, <i>${esc(c.title.split(' (')[0])}</i>, ${esc(c.date || '')}`).join('<br>')}<br>The rooms, the people, and the sound were made for the game.</details>`;
}
async function ending() {
  G.lock = true; G.advance = null;
  const changed = S.g.join(' ') !== ruleText();
  const draw = () => {
    panel.innerHTML = `<h2 class="in">${esc(ruleText())}</h2><p class="hint">${changed ? `The house guessed ${esc(S.g.join(' '))}. You made it your own.` : 'The house guessed it, and you left it as it was.'}</p>
<ul><li>${esc(WAIT[S.rule][1])}</li><li>${esc(tellSee())}</li><li>${esc(samSee())}</li></ul>
<p class="hint">Did that feel like you?</p><div class="ch two">${['Not me', 'A little', 'Mostly', 'That’s me'].map(x => `<button class="b" data-r="${x}" aria-pressed="${S.rate === x}">${x}</button>`).join('')}</div>
<div class="ch"><button class="b go" id="copy">Copy my evening</button><button class="b" id="again">Play again</button></div>
<p class="hint">Autumn is the first of four seasons. Winter comes next, and it is a season on your own. This is an early build, and one evening can’t tell anyone who you are.</p>${credits()}`;
    panel.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { S.rate = b.dataset.r; save(); draw(); });
    $('#again').onclick = () => { S = fresh(); save(); location.hash = ''; run(); };
    $('#copy').onclick = async e => {
      const t = `Kept Warm, autumn\nMy rule: ${ruleText()}\nThe house guessed: ${S.g.join(' ')}\nWhile waiting: ${S.prep.join(', ')}; dinner was ${S.rule}\nI said: ${S.said.join(', then ')}\nIt was about: ${S.need} (${S.tell})\nAs Sam, I ${S.wouldReply ? 'wrote back' : 'turned the phone over'}; wished to say ${WISH[S.wish]}\nFirst repair: ${S.rep}\nFelt like me: ${S.rate || 'no answer'}`;
      try { await navigator.clipboard.writeText(t); e.target.textContent = 'Copied'; } catch { e.target.insertAdjacentHTML('afterend', `<p class="hint" style="white-space:pre-wrap;user-select:text">${esc(t)}</p>`); e.target.textContent = 'Select the text below to copy it'; }
    };
  };
  draw(); panel.scrollTop = 0;
}
async function run() {
  for (let i = S.ch; i < CH.length; i++) { S.ch = i; save(); await CH[i](); }
  S.ch = CH.length; save(); await ending();
}
async function title() {
  setScene('street', { cam: 2330 }); G.tint = .05; G.lock = true;
  cardEl.className = 'on thin'; cardEl.innerHTML = '<div><h1>Kept Warm</h1><p>A short story you walk through. About ten minutes.</p></div>';
  const mid = S.ch > 0 && S.ch < CH.length;
  panel.innerHTML = `<p class="line n in">It is better with sound.</p><div class="ch in">${mid ? '<button class="b go" id="cont">Continue</button><button class="b" id="new">Start over</button>' : '<button class="b go" id="new">Begin</button>'}</div>`;
  const go = async cont => { audioInit(); if (!cont) S = fresh(); panel.innerHTML = ''; await fade(true); run(); };
  $('#new').onclick = () => go(false); if (mid) $('#cont').onclick = () => go(true);
  if (window.__auto) go(false);
}
(async function boot() {
  panel.innerHTML = '<p class="hint">Mixing the paint…</p>';
  try { await loadAll(); } catch (e) { panel.innerHTML = '<p class="hint">The paintings didn’t load. Try reloading the page.</p>'; return; }
  resize(); requestAnimationFrame(frame);
  const start = d => { try { const s = d && d.ch != null ? d : JSON.parse(localStorage.getItem('keptwarm') || 'null'); if (s && s.ch != null) S = Object.assign(fresh(), s); } catch { } if (S.ch >= CH.length) S = fresh(); title(); };
  window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
})();
