/**
 * StoryData.js
 * Central configuration file for "Story of Our Memories" — Saniya's Birthday Website.
 * Exactly 11 Chapters preserving authentic details, dates, Telugu phrases, and editable elements.
 */

export const STORY_CHAPTERS = [
  {
    id: 'chapter-01',
    number: '01',
    dateLabel: 'Prologue',
    shortTitle: 'The Beginning',
    title: 'Story of Our Memories',
    subtitle: 'Some beautiful stories begin with the smallest moments.',
    buttonText: 'Enter Our Story',
    bgDesktop: './assets/backgrounds/scene_01.jpg',
    bgMobile: './assets/scenes/mobile/scene_01.jpg',
    layout: 'center',
    theme: 'night-sky'
  },
  {
    id: 'chapter-02',
    number: '02',
    dateLabel: 'August 4',
    shortTitle: 'The First Day',
    title: 'August 4: The First Day',
    tagline: 'Ramachandra College of Engineering',
    narration: [
      'August 4.',
      'My first year of B.Tech had begun at Ramachandra College of Engineering.',
      'That day, during a self-introduction presentation where students were introducing themselves, I saw Saniya for the first time.',
      'I didn’t speak to her then, and at that moment I didn’t know how important she would eventually become in my life.',
      'It was just an ordinary day in college.',
      'But sometimes, an ordinary day becomes the beginning of a beautiful memory.'
    ],
    bgDesktop: './assets/backgrounds/scene_04.jpg',
    bgMobile: './assets/scenes/mobile/scene_04.jpg',
    layout: 'center',
    theme: 'classroom'
  },
  {
    id: 'chapter-03',
    number: '03',
    dateLabel: 'First Words',
    shortTitle: 'The Maths Record',
    title: 'The Maths Record',
    tagline: 'Our First Conversation',
    narration: [
      'That day, I was sitting on the second bench, and Saniya was sitting on the third.',
      'I needed to submit my maths record, and I was searching for the room because I didn’t know where to submit it.',
      'I didn’t ask anyone—while I was searching, Saniya herself told me the room number.',
      'It was a small moment, yet it became our first direct conversation.',
      'I never imagined that such a simple moment would become one of the memories I wanted to preserve.'
    ],
    dialogue: {
      contextNote: 'While I was searching for the maths record submission room...',
      saniyaReply: 'The submission room is [Room 204].',
      meThanks: 'Oh, okay. Thank you!'
    },
    bgDesktop: './assets/backgrounds/scene_05.jpg',
    bgMobile: './assets/scenes/mobile/scene_05.jpg',
    layout: 'center',
    theme: 'study-desk'
  },
  {
    id: 'chapter-04',
    number: '04',
    dateLabel: 'First Message',
    shortTitle: 'First WhatsApp Chat',
    title: 'Our First WhatsApp Chat',
    tagline: 'From College to Text',
    narration: [
      'After our first conversation in college, I messaged her to ask for the maths notes and assignment.',
      'She replied, “Ha, okay.” When I said “Thank you,” she asked “Enduku thank you?”—and I replied, “Reply ichinanduku.”',
      'It was my first message to her.',
      'At first, we mostly talked at night. Gradually, our conversations became more frequent. We started talking in the mornings too, and soon, talking every day became part of our routine.'
    ],
    messages: [
      { sender: 'me', text: 'Hi, maths notes/assignment pampisthava?', time: '09:14 PM' },
      { sender: 'saniya', text: 'Ha, okay.', time: '09:16 PM' },
      { sender: 'me', text: 'Thank you.', time: '09:17 PM' },
      { sender: 'saniya', text: 'Enduku thank you?', time: '09:17 PM' },
      { sender: 'me', text: 'Reply ichinanduku.', time: '09:18 PM' }
    ],
    bgDesktop: './assets/backgrounds/scene_06.jpg',
    bgMobile: './assets/scenes/mobile/scene_06.jpg',
    layout: 'center',
    theme: 'messaging'
  },
  {
    id: 'chapter-05',
    number: '05',
    dateLabel: 'Everyday Life',
    shortTitle: 'Daily Conversations',
    title: 'Our Daily Conversations',
    tagline: 'Morning to Night Routine',
    narration: [
      'Slowly, our conversations became part of my everyday life.',
      'A good morning message.',
      'A message after boarding the bus.',
      'A simple question asking whether she had eaten.',
      'And conversations after college that sometimes continued until 9:30 or 10:30 at night.',
      'None of these moments needed to be extraordinary.',
      'Their beauty was in how naturally they became part of our routine.'
    ],
    routineMessages: [
      { sender: 'them', tag: 'Morning', text: 'Good morning ☀️', time: '07:30 AM' },
      { sender: 'them', tag: 'Bus Ride', text: 'Bus ekkava?', time: '08:45 AM' },
      { sender: 'them', tag: 'Afternoon', text: 'Tinnava?', time: '01:15 PM' },
      { sender: 'them', tag: 'Evening', text: 'College ayyaka intiki reach ayyava?', time: '05:30 PM' },
      { sender: 'them', tag: 'Night', text: 'Still up talking... until 10:15 PM 🌙', time: '10:15 PM' }
    ],
    bgDesktop: './assets/backgrounds/scene_02.jpg',
    bgMobile: './assets/scenes/mobile/scene_02.jpg',
    layout: 'center',
    theme: 'daily-routine'
  },
  {
    id: 'chapter-06',
    number: '06',
    dateLabel: 'April 1 · 11:48 AM',
    shortTitle: 'First Phone Call',
    title: 'April 1, 11:48 AM: Our First Phone Conversation',
    tagline: 'Incoming Audio Call',
    narration: [
      'April 1, at 11:48 AM.',
      'I called her for the first time.',
      'The first attempt ended before we could really talk. Then she called back.',
      'When the call connected, after our first “hello”, she asked “tinnava?”—and when I asked why she hadn’t eaten yet, she said “nuvvu tinaledhu ani....”',
      'It was such a simple conversation, yet hearing her voice filled me with pure happiness—a memory I still remember clearly.'
    ],
    callDialogue: [
      { speaker: 'ME', line: 'hello' },
      { speaker: 'ME', line: 'hello ...' },
      { speaker: 'SANIYA', line: 'hello ...' },
      { speaker: 'ME', line: 'ha..' },
      { speaker: 'SANIYA', line: 'tinnava?' },
      { speaker: 'ME', line: 'ledhu inka..' },
      { speaker: 'SANIYA', line: 'tinu..' },
      { speaker: 'ME', line: 'ha ok nuvvu tinnava' },
      { speaker: 'SANIYA', line: 'ledhu...' },
      { speaker: 'ME', line: 'enduku tinaledhu' },
      { speaker: 'SANIYA', line: 'nuvvu tinaledhu ani....' }
    ],
    bgDesktop: './assets/backgrounds/scene_07.jpg',
    bgMobile: './assets/scenes/mobile/scene_07.jpg',
    layout: 'center',
    theme: 'phone-call'
  },
  {
    id: 'chapter-07',
    number: '07',
    dateLabel: 'June 2',
    shortTitle: 'First Video Call',
    title: 'June 2: Our First Video Call',
    tagline: '59 Seconds of Happiness',
    narration: [
      'June 2.',
      'Our first video call.',
      'It lasted only about 59 seconds.',
      'To someone else, that might have seemed like a very short call.',
      'But for me, it was a moment filled with happiness.',
      'When the call ended, I felt happy tears.',
      'Sometimes, a moment doesn’t have to last long to become unforgettable.',
      'And this was one of those moments.'
    ],
    targetDuration: 59,
    bgDesktop: './assets/backgrounds/scene_08.jpg',
    bgMobile: './assets/scenes/mobile/scene_08.jpg',
    layout: 'center',
    theme: 'video-call'
  },
  {
    id: 'chapter-08',
    number: '08',
    dateLabel: 'Words of Trust',
    shortTitle: 'Words I Will Never Forget',
    title: 'The Words I Will Never Forget',
    tagline: 'A Sacred Trust',
    teluguQuote: 'నేను నాకన్నా ఎక్కువ నిన్ను నమ్ముతాను.',
    englishQuote: 'I trust you more than I trust myself.',
    narration: [
      'One day, I asked her how much she trusted me.',
      'Her answer was something I never expected.',
      '“I trust you more than I trust myself.”',
      'Those words made me incredibly happy.',
      'In that moment, I felt that our friendship was something truly special.',
      'Some words stay in your memory long after the conversation has ended.'
    ],
    bgDesktop: './assets/backgrounds/scene_09.jpg',
    bgMobile: './assets/scenes/mobile/scene_09.jpg',
    layout: 'center',
    theme: 'trust'
  },
  {
    id: 'chapter-09',
    number: '09',
    dateLabel: 'Reflections',
    shortTitle: 'A Friendship of Moments',
    title: 'A Friendship Made of Little Moments',
    tagline: 'A Journey Remembered',
    narration: [
      'When I look back, I don’t see just a collection of messages or calls.',
      'I remember the first time we spoke.',
      'I remember the first message.',
      'I remember the ordinary questions, the daily conversations, and the moments that made me happy.',
      'I remember the first phone call.',
      'I remember the 59-second video call.',
      'And I remember the words that made me feel how much our friendship meant.',
      'We have had our imperfect moments too, but I want this story to focus on the memories, the happiness, and the friendship that I value.',
      'I hope that, as time moves forward, our friendship continues to grow stronger.'
    ],
    montageItems: [
      { label: 'August 4', detail: 'First Day in Classroom' },
      { label: 'The Maths Record', detail: 'Our First Conversation' },
      { label: 'First WhatsApp Message', detail: '“Ha, okay.”' },
      { label: 'Daily Routine', detail: 'Morning Bus to 10:30 PM' },
      { label: 'April 1 · 11:48 AM', detail: 'First Phone Call & “Tinnava?”' },
      { label: 'June 2', detail: 'The 59-Second Video Call' },
      { label: 'The Trust', detail: '“నేను నాకన్నా ఎక్కువ నిన్ను నమ్ముతాను”' }
    ],
    bgDesktop: './assets/backgrounds/scene_10.jpg',
    bgMobile: './assets/scenes/mobile/scene_10.jpg',
    layout: 'center',
    theme: 'montage'
  },
  {
    id: 'chapter-10',
    number: '10',
    dateLabel: 'December 18',
    shortTitle: 'Happy Birthday, Saniya!',
    title: 'December 18: Happy Birthday, Saniya!',
    tagline: 'A Very Special Celebration',
    dateBadge: 'December 18',
    birthdayHeading: 'Happy Birthday, Saniya!',
    actionText: 'Open Your Letter',
    bgDesktop: './assets/backgrounds/scene_11.jpg',
    bgMobile: './assets/scenes/mobile/scene_11.jpg',
    layout: 'center',
    theme: 'birthday'
  },
  {
    id: 'chapter-11',
    number: '11',
    dateLabel: 'The Letter',
    shortTitle: 'The Sealed Letter',
    title: 'The Sealed Letter',
    tagline: 'For Saniya',
    teluguClimax: 'Mana story inka continue avvali…',
    teluguMeaning: 'Our story should continue…',
    bgDesktop: './assets/backgrounds/scene_12.jpg',
    bgMobile: './assets/scenes/mobile/scene_12.jpg',
    layout: 'center',
    theme: 'letter'
  }
];

/**
 * PERSONAL_LETTER
 * Permanent, read-only birthday letter revealed when the sealed envelope is opened.
 */
export const PERSONAL_LETTER = {
  date: 'December 18',
  greeting: 'Dear Sonu, Ammu ♡',
  body: `Ninnu first time chusinappudu, okaroju neetho intha close avuthanu ani assalu anukoledu. Ninnu kalusthanu ani anukoledu, matladathanu ani anukoledu, intha attach avuthanu ani kuda anukoledu. Kani chusthu chusthu nuvvu na daily routine lo oka part aipoyav.

Ammu, nijam cheppalante, nenu evarini inthala care cheyyaledu, inthala own chesukoledu. Nenu neekosam em chesina, adi nee meeda unna ishtam, care thone.

Sonu, naaku nuvvu entha special oo words lo cheppadam kastam. Nuvvu na life lo undadam naaku chala happiness. Thank you for becoming such an important part of my life.

Nuvvu eppudu ilage undali. Naatho ekkuva matladuthu undali, time isthu undali. Ninnu disturb chesthunna ani anukoku, nee time konchem naaku kuda kavali. Mana conversations, mana silly moments, mana happiness anni eppatiki ilage undali.

Inkem anukoku Ammu, naaku kavalsindi okkate. Nuvvu na life lo eppatiki oka special friend ga undali. Enni years ayina, enni changes vachina, mana friendship matram change avvakudadhu.

Stay the same, Sonu. Stay in my life, Ammu. Forever friends, just like this.`,
  salutation: 'With lots of love,',
  signature: '♡ #76🙈'
};
