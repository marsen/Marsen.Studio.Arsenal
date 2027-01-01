import type { DanceProfileContent, QuestionText } from './types';

const q = (prompt: string, A: string, B: string, C: string, D: string): QuestionText => ({
  prompt,
  options: { A, B, C, D },
});

export const en: DanceProfileContent = {
  questions: [
    q(
      'You just got through a new move for the first time. What do you want to do next?',
      'Slow it down and repeat it start to finish until my body remembers.',
      'Work out what it would turn into if I swapped one of the steps.',
      'Let loose and see where my body takes it.',
      'Break it into parts and get the order of each one clear.',
    ),
    q(
      'The teacher has shown the move and gives everyone five minutes. You…',
      'Talk with the person next to me about how it was done.',
      'Find a corner and feel it out slowly by myself.',
      'Replay it in my head and work out where the power comes from.',
      'Grab someone right away and adjust as we dance.',
    ),
    q(
      'You want to improve over the next month. What is your plan?',
      'Make myself a practice schedule and stick to it.',
      'Go to all kinds of events and learn from whoever I meet.',
      'Set regular times with friends and work through a plan together.',
      'No plan. I practise whatever I feel like that day.',
    ),
    q(
      'Your turn keeps wobbling. How do you deal with it?',
      'List the possible causes and check them one by one.',
      'Play with different force and posture. I’ll know when it feels right.',
      'Turn to the same rhythm every day until my body settles.',
      'Come up with a theory and test right away whether it holds.',
    ),
    q(
      'You get stuck halfway through. What helps you most?',
      'Someone dancing me through it once.',
      'A quiet moment to figure out which part went wrong.',
      'Stopping on my own to breathe and find my balance again.',
      'Going back and forth with someone until the reason is clear.',
    ),
    q(
      'You have a short performance to prepare. How do you like to work?',
      'Improvise alone to the music and keep the bits I like.',
      'Split the work, set the running order, then rehearse together until it’s clean.',
      'Get everyone throwing in ideas and let the piece grow as we dance.',
      'Choreograph every beat myself, then drill it.',
    ),
    q(
      'A song you have never heard comes on. How do you start?',
      'Listen for interesting sounds and think of ways to play with them.',
      'Settle into my basic step until my body has the beat.',
      'Work out the sections first, then decide what goes where.',
      'Start moving with the music and see where it goes.',
    ),
    q(
      'Which compliment makes you happiest?',
      '“Once you explained it, we all got it.”',
      '“It feels so good to dance with you.”',
      '“You’ve really thought this through on your own.”',
      '“You get so absorbed when you dance. It’s all you.”',
    ),
    q(
      'You have an empty studio for two hours. You…',
      'Invite a crowd and take turns setting each other challenges.',
      'Warm up, then work down my own practice list.',
      'Dance freely by myself and see what turns up today.',
      'Invite people over and review last time’s material in order.',
    ),
    q(
      'Which after-class notes look most like yours?',
      'Hardly any. I remember how it felt and try it again next time.',
      'Clear headings, with every step and key point.',
      'Arrows and question marks everywhere, full of ideas to try.',
      'A video of the full sequence, so I can dance along at home again and again.',
    ),
    q(
      'After a full day of classes, what do you want most in the evening?',
      'Sit quietly alone and make sense of what I learned.',
      'Go to the social and dance with everyone until I’m sweating.',
      'Talk over the day’s ideas with classmates.',
      'Put on music and move gently by myself so my body can take it in.',
    ),
    q(
      'At a dance camp, which part do you look forward to most?',
      'A class where everyone is taken through it step by step.',
      'Free time to wander, watch and try things by myself.',
      'Focused solo practice with a clear goal.',
      'An open jam with no theme, where everyone just plays.',
    ),
    q(
      'When do you feel “I’ve got it”?',
      'When I can explain, in order, why each step is done that way.',
      'When I can do it many times in a row, just as steady every time.',
      'When my body finds variations nobody taught me, without thinking.',
      'When I understand the idea well enough to build new moves from it.',
    ),
    q(
      'You want your movement to have more quality. Where do you start?',
      'Move slowly by myself and notice every small sensation.',
      'Analyse it with friends and point out the differences we see.',
      'Dance with many people and learn from how our bodies respond.',
      'Study how the body works on my own and learn where the effort should come from.',
    ),
    q(
      'Once you know a set routine, you usually…',
      'Practise it as it is by myself until it’s sharp and clean.',
      'Match the timing with others until we’re fully in sync.',
      'Quietly turn it into my own version.',
      'Trade changes with others to see who comes up with something fun.',
    ),
    q(
      'At a social dance, which moment do you enjoy most?',
      'Trading ideas with a partner when neither of us knows what’s next.',
      'Being in my own world, trying little things I’ve never done.',
      'Clicking with a partner and landing the moves we’ve learned.',
      'Concentrating on my own dancing and nailing what I’ve been practising.',
    ),
  ],
  archetypes: {
    architect: {
      name: 'The Architect',
      tagline: 'Understands the blueprint first, then builds the dance alone, one layer at a time.',
      traits: [
        'You want to know where the weight goes, which count it lands on and why, before you call a move learned.',
        'You sort what you learn into systems: footwork families, frame shapes, rhythm patterns.',
      ],
      strengths: [
        'Your basics rest on principles, so you can rebuild a figure after weeks away from it.',
        'You find the cause of a fault, such as a late weight change, instead of only noticing that it feels off.',
      ],
      blindSpots: [
        'You may wait until you fully understand a move before dancing it at tempo, which leaves little time in the music.',
        'A frame that is correct in solo practice may still be too fixed for the partner in front of you.',
      ],
      practice: [
        'Pick one basic. Write its weight changes on an eight-count grid, then dance it to three songs at different tempos without the notes.',
        'End every solo session with one full song where you may not stop to correct anything.',
      ],
    },
    craftsman: {
      name: 'The Craftsman',
      tagline: 'Polishes the basics by repetition until the body simply knows.',
      traits: [
        'You trust the body: a movement is learned when it feels right on the twentieth repetition.',
        'You like a clear routine and a quiet space to repeat it at your own pace.',
      ],
      strengths: [
        'Your pulse, balance and footwork stay reliable when the music speeds up or the floor gets crowded.',
        'You practice steadily, so your technique grows even between classes.',
      ],
      blindSpots: [
        'You can repeat a small error until it becomes habit, because it feels familiar.',
        'Drilled patterns may come out the same way in every song, whatever the music is doing.',
      ],
      practice: [
        'Drill one basic slowly with a metronome, raise the tempo in small steps, and film the first and last round to compare.',
        'After drilling, dance the same basic to a song and change only one thing per phrase: size, level or a pause.',
      ],
    },
    tactician: {
      name: 'The Tactician',
      tagline: 'Turns ideas into clear plans and works them out with other people.',
      traits: [
        'You like to discuss how a lead or follow works, agree on a method, then test it together.',
        'You notice what a figure needs from both roles: timing, distance and direction.',
      ],
      strengths: [
        'You can explain a connection problem in words a partner can act on.',
        'You make shared practice productive, with a goal, an order and a way to check progress.',
      ],
      blindSpots: [
        'Talking can crowd out dancing, and a partner may need to feel the move more than hear about it.',
        'You may lead or follow the plan rather than what your partner is doing right now.',
      ],
      practice: [
        'With a partner, pick one connection question. Allow two minutes of talk, then three songs of testing before you discuss again.',
        'Dance one song in silence, then each name one moment when the connection was clear and one when it got lost.',
      ],
    },
    synchronizer: {
      name: 'The Synchronizer',
      tagline: 'Locks into the shared pulse and makes the whole room dance as one.',
      traits: [
        'You learn by moving with others: matching pulse, spacing and energy.',
        'Clear counts and a known shape let you relax and tune in to the people around you.',
      ],
      strengths: [
        'You keep steady time with a partner, which makes the connection easy to trust.',
        'You pick up routines and group choreography quickly, and help others stay together.',
      ],
      blindSpots: [
        'Without someone to match, you may be unsure what your own movement should look like.',
        'You may copy the shape in the room without checking your own weight placement or frame.',
      ],
      practice: [
        'Mirror a partner through one song of basics, then dance the next song apart and keep the same pulse.',
        'Practice a short group routine, then dance it alone and film it to see which parts you own.',
      ],
    },
    inventor: {
      name: 'The Inventor',
      tagline: 'Takes a move apart alone to find out what else it could become.',
      traits: [
        'You ask "what if": what if the rhythm shifts, the turn starts later, the frame opens?',
        'You enjoy working on an idea by yourself until you find a version that is yours.',
      ],
      strengths: [
        'You create variations with a reason behind them, not only decoration.',
        'You connect ideas from different dances, clips and rhythms into something new.',
      ],
      blindSpots: [
        'You may move to the next idea before the first one is stable enough for social dancing.',
        'A variation that works in theory can surprise a partner who gets no clear signal.',
      ],
      practice: [
        'Choose one figure and change one variable at a time: rhythm, direction, then level. Keep the best version and drill it for a week.',
        'Test each new idea with a partner, without explaining it. If they cannot read it, make the lead or response simpler.',
      ],
    },
    'free-spirit': {
      name: 'The Free Spirit',
      tagline: 'Closes the door, turns up the music and lets the body answer.',
      traits: [
        'Your body responds to the music before you have words for what you did.',
        'You need time and space of your own to find how a movement wants to feel.',
      ],
      strengths: [
        'Your musicality is personal: you hear a horn line or a break and answer it.',
        'You are comfortable improvising, so a missed step becomes part of the dance.',
      ],
      blindSpots: [
        'A great moment can be hard to repeat, because you did not notice how you made it.',
        'Your own flow may pull you away from your partner, leaving the connection unclear.',
      ],
      practice: [
        'Improvise to one song on film, pick your favorite eight counts, and learn to repeat them exactly.',
        'Improvise solo while following only one instrument, then switch to another instrument on the second chorus.',
      ],
    },
    catalyst: {
      name: 'The Catalyst',
      tagline: 'Starts the conversation, and suddenly everyone has a new idea to try.',
      traits: [
        'You think out loud with others, and one question about a move turns into five versions of it.',
        'You are curious about concepts such as tension, timing and musical phrasing, and want to hear how others see them.',
      ],
      strengths: [
        'You help a practice group get unstuck by offering another way to look at the problem.',
        'You treat partner dancing as a dialogue, and you adapt ideas from both roles.',
      ],
      blindSpots: [
        'Many ideas get started and few get enough repetition to work on the social floor.',
        'You can jump between topics before a partner has felt the first one in their body.',
      ],
      practice: [
        'Give each practice session one theme. Collect ideas for ten minutes, then vote for one and dance only that.',
        'With a partner, trade phrases: one offers an idea for eight counts, the other changes one part and returns it.',
      ],
    },
    jammer: {
      name: 'The Jammer',
      tagline: 'Learns in the middle of the floor, where the energy is.',
      traits: [
        'You learn by jumping in: social dancing, jam circles and a partner who plays back.',
        'The mood of the room and the music shape what you do next.',
      ],
      strengths: [
        'You react quickly to a partner, so a surprise in the connection becomes a shared joke.',
        'You bring energy and courage, and people around you dare to try more.',
      ],
      blindSpots: [
        'High energy can hide shaky basics, such as rushing the beat or losing balance after a turn.',
        'You may repeat favorite moves socially without noticing where your technique has stopped growing.',
      ],
      practice: [
        'Before social dancing, spend ten minutes on pulse and one basic step. Then dance the first song using only that.',
        'Choose one small goal per night, such as a softer frame, and ask two partners whether they felt it.',
      ],
    },
  },
  axes: {
    x: {
      title: 'How you take in movement',
      negative: 'Embodied',
      positive: 'Analytical',
      pole: {
        negative: { label: 'Body', name: 'body feel', habit: 'feel it in your body first' },
        positive: { label: 'Logic', name: 'analysis', habit: 'work out how it works first' },
      },
      reading: {
        negative: 'You usually enter a movement through the body: weight, momentum and response come first, words later.',
        balanced: 'You move easily between feeling and analysis, and can start from either one.',
        positive: 'You usually enter a movement through understanding: mechanics, shape and the reason behind it come first.',
      },
      tip: {
        negative: 'Dance a new move at half speed with your eyes closed and notice when your weight arrives. Name what you felt only afterward.',
        balanced: 'Alternate rounds: one round for feeling the weight, one round for checking the mechanics, on the same step.',
        positive: 'Before drilling, write one sentence about how the move works, such as where the turn gets its momentum. Then test it.',
      },
      stretch: {
        negative: 'Film one basic and describe in three short sentences where your weight is on each beat.',
        positive: 'Learn one short phrase by copying alone: no counts, no notes and no questions until you have danced it ten times.',
      },
    },
    y: {
      title: 'How much structure you like',
      negative: 'Exploratory',
      positive: 'Structured',
      pole: {
        negative: { label: 'Explore', name: 'exploration', habit: 'try things to find your own way' },
        positive: { label: 'Structure', name: 'structure', habit: 'practise step by step' },
      },
      reading: {
        negative: 'You learn through variation and trial and error. Open tasks wake you up.',
        balanced: 'You can use a clear framework and also leave it, depending on what the task needs.',
        positive: 'You learn best with clear steps, counts and a standard you can check yourself against.',
      },
      tip: {
        negative: 'Take one basic and find five versions of it in a single song. Write down the two worth keeping.',
        balanced: 'Drill a basic for one song exactly as taught, then play with it for the next song.',
        positive: 'Work with a metronome: start slow enough to be accurate, and raise the tempo only after three clean rounds.',
      },
      stretch: {
        negative: 'Repeat one favorite variation exactly the same way eight times, on the beat.',
        positive: 'Dance one whole song with only your basic step, and change the rhythm whenever the music suggests it.',
      },
    },
    z: {
      title: 'Where you find learning energy',
      negative: 'Social',
      positive: 'Solo',
      pole: {
        negative: { label: 'Group', name: 'learning together', habit: 'learn with other people' },
        positive: { label: 'Solo', name: 'solo time', habit: 'take time to figure it out on your own' },
      },
      reading: {
        negative: 'Other people charge your learning: partner feedback, shared discussion and the mood of the room.',
        balanced: 'You benefit from both company and time alone, and can plan for each on purpose.',
        positive: 'You learn best at your own pace, with space to repeat, watch clips and think without interruption.',
      },
      tip: {
        negative: 'Find a regular practice partner. After each song, swap one thing that felt clear in the frame and one that did not.',
        balanced: 'Prepare one question alone, bring it to a partner, then return to solo practice with the answer.',
        positive: 'Film your solo practice once a week from the same angle, and compare one detail at a time.',
      },
      stretch: {
        negative: 'Practice alone for two songs without a mirror or a partner, and keep the pulse steady by yourself.',
        positive: 'Take one thing you polished alone to a social dance, and try it with three different partners.',
      },
    },
  },
};
