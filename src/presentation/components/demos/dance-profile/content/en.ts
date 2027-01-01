import type { DanceProfileContent, QuestionText } from './types';

const q = (prompt: string, A: string, B: string, C: string, D: string): QuestionText => ({
  prompt,
  options: { A, B, C, D },
});

export const en: DanceProfileContent = {
  // 原始題目，不改寫
  questions: [
    q(
      'Experimenting and playing in dance come naturally to me.',
      'I love free-form exploration and experimentation.',
      'I enjoy playful exploration together with other dancers.',
      'I like experimenting, as long as there is a clear objective and some structure. I prefer clear direction.',
      'Open-ended exploration can be challenging for me.',
    ),
    q(
      'Feedback is important for my learning.',
      'Yes, especially when it includes both encouragement and constructive feedback.',
      'Yes, although I often adapt feedback to fit my own approach.',
      'Yes, especially when it comes from someone knowledgeable and is clearly explained.',
      'Yes. Feedback helps me understand whether I am doing something correctly.',
    ),
    q(
      "I don't mind a teacher who talks a lot in class, as long as the information is clear and logically presented.",
      'I prefer moving and exploring rather than listening for long periods.',
      'Dance classes should leave plenty of time for experimentation and practice.',
      'Detailed explanations are useful when the subject requires them.',
      'I appreciate clear and structured explanations, but I still need time to move and practice.',
    ),
    q(
      'I enjoy step-by-step learning and repeated practice.',
      'I prefer exploring with others and can get bored by highly structured practice.',
      'I appreciate structure, although too much repetition eventually becomes tedious.',
      "I don't mind repetition and generally enjoy guided practice.",
      'Repetition can feel limiting. I prefer experimenting to discover solutions.',
    ),
    q(
      "I don't mind trying a footwork pattern after seeing it once or twice, rather than having it broken down into detail first.",
      'Yes, especially if I get to explore it together with other dancers.',
      'No. I often find it inefficient without some guidance.',
      'Yes. Trial and error is an effective way for me to learn.',
      'I enjoy the challenge, provided I can work at my own pace and ask questions when needed.',
    ),
    q(
      "It frustrates me when teachers don't provide counts when breaking down figures and footwork.",
      'Not at all. Rhythm and feel are usually enough for me.',
      'Ideally, both counts and rhythm should be provided.',
      'I strongly prefer counts before rhythm.',
      "I don't need counts, as long as I am given a clear rhythm and enough time to work it out.",
    ),
    q(
      'I prefer classes that are abstract, conceptual, and open-ended.',
      'Especially when they allow people to share ideas and perspectives.',
      'Sometimes I find open-ended classes unclear or difficult to follow.',
      'I enjoy open-ended classes because they allow me to discover my own solutions.',
      'I enjoy conceptual subjects when there is a clear framework behind them.',
    ),
    q(
      'When learning a figure or connection, what do you prefer?',
      'I prefer an explanation first. Feeling it comes later.',
      'I learn well through feeling and responding, then figuring it out.',
      'I like a combination, usually with a clear progression.',
      'I enjoy learning through exploration together with other dancers.',
    ),
    q(
      'I can spend hours on my own watching and analyzing dance clips.',
      "I enjoy watching clips, but I don't learn that much from analysis.",
      'I can spend hours analyzing clips and taking notes.',
      'I enjoy studying clips, although not always in a systematic way.',
      "I don't analyze for hours, but I find great partnerships inspiring.",
    ),
    q(
      'When studying original dancers, what interests you most?',
      'Their creativity and individuality.',
      'The historical context and evolution of the dance.',
      'The principles and mechanics behind what they do.',
      'Practical techniques that I can apply to my own dancing.',
    ),
    q(
      'An ability that has been particularly valuable to me as a learner is...',
      'My curiosity and enthusiasm.',
      'My ability to analyze and understand movement.',
      'My ability to learn together with other dancers.',
      'My ability to practice consistently.',
    ),
    q(
      'When learning footwork in class, I tend to ask myself or my teacher questions like...',
      'How does this feel for my partner?',
      'Why would you do it this way?',
      'Where else can this idea be used?',
      'What exactly should I be doing?',
    ),
    q(
      'A challenge for me can be to...',
      'Recognize limitations and constraints.',
      'Consider alternatives without judging them too quickly.',
      'Notice details instead of focusing only on the big picture.',
      'Step back and see the bigger picture instead of focusing on details.',
    ),
    q(
      'I sometimes struggle with...',
      'Acting without clear direction.',
      'Teamwork and compromise.',
      'Finishing one idea before moving to the next.',
      'Focusing on a single task for a long period of time.',
    ),
    q(
      'During practice, I am mostly focused on...',
      'Details, accuracy, and timing.',
      'Understanding how new information connects to what I already know.',
      'Making sure everyone feels included and engaged.',
      'Finding possibilities, variations, and new options.',
    ),
    q(
      'I enjoy discussing ideas about dance, even when there is no immediate practical application.',
      'Absolutely. I enjoy exploring concepts and theories.',
      'Sometimes, if it opens up new possibilities.',
      'Only if it eventually helps me dance better.',
      "Not really. I'd rather spend the time dancing.",
    ),
    q(
      'When I learn something new, I am usually more interested in...',
      'Understanding why it works.',
      'Understanding both why and how it works.',
      'Learning how to do it first and understanding why later.',
      'Learning a method that works, whether I understand it or not.',
    ),
    q(
      'When studying historical dancers, my main goal is...',
      'Understanding and preserving their ideas.',
      'Understanding the principles behind their dancing.',
      'Using their dancing as inspiration for my own ideas.',
      'Understanding how modern teachers interpret their dancing.',
    ),
    q(
      'I prefer discovering my own solutions, even if someone else has already shown me an effective one.',
      'Very much so.',
      'Sometimes, depending on the situation.',
      'I prefer to understand the standard approach first.',
      "No. If a solution already exists, I'd rather learn it.",
    ),
    q(
      'When faced with a challenge in dance, I usually trust...',
      'My intuition and experimentation.',
      'Feedback and discussion with other dancers.',
      'Logic, analysis, and observation.',
      'Proven methods and established techniques.',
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
