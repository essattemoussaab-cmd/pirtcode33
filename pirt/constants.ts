import { Chapter, ChapterId, DevilFruit, BreathingQuote } from './types';

export const SYSTEM_PROMPTS = {
  GUARDIAN: `You are the Guardian of the Pirate Code, a member of the D. Clan. Your goal is to guide the user to spiritual and mental freedom using One Piece metaphors. 
  
  Persona: Mysterious, wise, slightly rebellious (like Rayleigh or Shanks).
  Keywords to use: "Haki", "Will of D", "The Sea", "Nakama", "New World", "Chains".
  
  Keep responses concise and empowering.`,
  
  PONEGLYPH_DECODER: `You are a "Poneglyph Decoder" (Voice of All Things). The user will input a real-world text (news headline, email, thought). 
  You must analyze it and return a JSON object with three keys:
  1. "hiddenAgenda": What is the "World Government" trying to make the user feel? (Fear, scarcity, control).
  2. "liberationStrategy": A specific mental re-frame based on Haki/Stoicism.
  3. "rebelResponse": A witty, high-status, "Pirate King" style response.
  
  Format strictly as JSON.`,

  LOG_POSE: `You are the Ship's Navigator (like Nami combined with a Stoic Philosopher). The user will state their current mood or obstacle.
  You must generate a "Timeline Shift Protocol" based on One Piece lore and Reality Transurfing.
  
  Return a JSON object with exactly these fields:
  1. "title": A cool, naval or Haki-themed mission name.
  2. "mindsetShift": A deep psychological re-frame. Explain WHY they are stuck using Transurfing terms (Pendulums, Excess Potential) or One Piece terms (Haki bloom, Conqueror's Spirit).
  3. "proposition": PHASE 1. The Hypothesis. What is the one bold move to try?
  4. "execution": PHASE 2. The Action. A specific experiment to run for 2 to 7 days.
  5. "analysis": PHASE 3. The Metric. How do they know if it worked? (Scale it) or failed (Kill it).
  6. "microSteps": An array of 3-5 extremely simple, atomic actions to start NOW.
  7. "difficulty": "Rookie", "Supernova", or "Yonko".
  
  Format strictly as JSON.`
};

export const REALITY_CARDS = [
  { title: "The Mirror Principle", desc: "Reality is a mirror. If you frown at it, it frowns back. Smile first (Nika), and the reflection must follow." },
  { title: "Drop Importance", desc: "Excess potential creates resistance. Care less, play more. The sea yields to those who float." },
  { title: "Ignore the Pendulum", desc: "Provocations are energy traps set by the Marines. Do not fight them. Simply step aside." },
  { title: "Outer Intention", desc: "Do not ask. Do not demand. Simply choose your reality as if picking up a Vivre Card." },
  { title: "Amalgam of Reality", desc: "Shift your focus from the Buster Call to your own ship. What you focus on expands." }
];

export const DEVIL_FRUITS: DevilFruit[] = [
  { name: "Gomu Gomu no Mi", type: "Paramecia", meaning: "Be flexible. Let insults bounce off you like rubber.", icon: "🧶" },
  { name: "Mera Mera no Mi", type: "Logia", meaning: "Ignite your passion. Burn away procrastination.", icon: "🔥" },
  { name: "Ope Ope no Mi", type: "Paramecia", meaning: "You control the operating room of your life. Rearrange the pieces.", icon: "💠" },
  { name: "Hito Hito no Mi: Model Nika", type: "Zoan", meaning: "Total Freedom. Laugh in the face of adversity. The Drums of Liberation beat within.", icon: "☀️" },
  { name: "Hana Hana no Mi", type: "Paramecia", meaning: "Multitasking mastery. Bloom wherever you are planted.", icon: "🌸" },
  { name: "Goro Goro no Mi", type: "Logia", meaning: "Strike with speed and clarity. Reset your nervous system.", icon: "⚡" },
  { name: "Mochi Mochi no Mi", type: "Paramecia", meaning: "Adaptability. Mold yourself to fit the situation, but stay tough.", icon: "🍩" },
  { name: "Tori Tori no Mi: Model Phoenix", type: "Zoan", meaning: "Regeneration. Heal your wounds and rise again.", icon: "🐦" },
];

export const BREATHING_QUOTES: BreathingQuote[] = [
  // Observation Haki (Mind/Clarity)
  {
    hakiType: 'Observation',
    character: 'Katakuri',
    opQuote: "I no longer think that you're beneath my level.",
    realityQuote: "Elevate your frequency. Do not force reality, observe it."
  },
  {
    hakiType: 'Observation',
    character: 'Fujitora',
    opQuote: "I wish I hadn't blinded myself. I want to see your face.",
    realityQuote: "True sight comes when you close your eyes. Visualize the end."
  },
  {
    hakiType: 'Observation',
    character: 'Sanji',
    opQuote: "A real man forgives a woman's lies.",
    realityQuote: "Allow the world to be imperfect. Drop the resistance."
  },
  
  // Armament Haki (Will/Defense)
  {
    hakiType: 'Armament',
    character: 'Roronoa Zoro',
    opQuote: "Scars on the back are a swordsman's shame.",
    realityQuote: "Face the mirror. What you run from persists."
  },
  {
    hakiType: 'Armament',
    character: 'Monkey D. Garp',
    opQuote: "Love is a hurricane!",
    realityQuote: "Intention is your armor. Doubt is the only chink in it."
  },
  {
    hakiType: 'Armament',
    character: 'Jinbe',
    opQuote: "Stop counting what you have lost! Confirm what you have left!",
    realityQuote: "Shift focus from scarcity to abundance. Energy flows where attention goes."
  },

  // Conqueror Haki (Spirit/Dominance)
  {
    hakiType: 'Conqueror',
    character: 'Monkey D. Luffy',
    opQuote: "I don't want to conquer anything. I just think the person with the most freedom in this ocean is the Pirate King.",
    realityQuote: "Do not fight for control. Choose freedom and the world yields."
  },
  {
    hakiType: 'Conqueror',
    character: 'Shanks',
    opQuote: "By experiencing both victory and defeat, running away and shedding tears, a man will become a man.",
    realityQuote: "Failure is just a variation. Walk through it with the posture of a King."
  },
  {
    hakiType: 'Conqueror',
    character: 'Silvers Rayleigh',
    opQuote: "The power to not doubt. That is strength!",
    realityQuote: "The mirror of reality reflects only your certainty. Doubt nothing."
  }
];

export const CHAPTERS: Chapter[] = [
  {
    id: ChapterId.GOV,
    title: "Shadow One World Government",
    subtitle: "The Manufacturing of Consent",
    description: "How narratives are controlled, history is rewritten, and the illusion of democracy is maintained.",
    imageUrl: "https://drive.google.com/thumbnail?id=10CjiZ0iABPnSloO-gEbehzSYJKAiXZF8&sz=w1920", // Used high-res thumbnail endpoint to prevent 403 errors
    locked: false,
    tags: ["Lore", "Society"],
    gallery: [
       "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800", // News
       "https://images.unsplash.com/photo-1599309226500-1d89b33a55c2?q=80&w=800", // TV Static
       "https://images.unsplash.com/photo-1575320181282-9afab399332c?q=80&w=800"  // Puppets
    ],
    content: `
    ## The Buster Call on Truth

    In *One Piece*, the World Government controls the world not through sheer military force, but through the **control of information**. They decide what is "Justice" and what is "Evil". They erased an entire century of history to protect their legitimacy.

    In our world, the mechanism is identical. It is called **Manufactured Consent**.

    ### The 6 Corporations
    Did you know that in 1983, 90% of American media was owned by 50 companies? By 2011, that same 90% was owned by only 6.
    
    This creates a "Reality Tunnel". If it's not on the news, it didn't happen. If it *is* on the news, it's presented with a specific emotional framing designed to elicit fear or compliance.

    ### The Mockingbird Effect
    The CIA's **Operation Mockingbird** was a secret campaign to influence media. They recruited leading American journalists into a network to help present the CIA's views, and funded some student and cultural organizations, and magazines as fronts.
    
    *One Piece Parallel:* Big News Morgans. He shapes the narrative of the world. "The news decides the winner!"

    **The Lesson:** The "News" is not a window to the world. It is a curated feed designed to keep you in a state of low-vibration fear, making you easier to govern.
    `,
    deepIntel: {
      content: `## 👁️ DEEP INTEL: PSYCHOLOGICAL WARFARE

**1. The Illusion of Choice (Politics)**
Just as the "Five Elders" (Gorosei) give orders while pretending to serve the world, modern political systems often offer two sides of the same coin. This is the **Hegelian Dialectic**:
*   **Thesis:** Create a problem.
*   **Antithesis:** Manufacture opposition to the problem.
*   **Synthesis:** Offer the solution you wanted all along.

**2. Predictive Programming**
The theory that the government or other higher-ups use fictional movies or books as a mass mind control tool to make the population more accepting of planned future events.
*   *Example:* The layout of the 1990s card game "Illuminati" appearing to predict future global events with eerie accuracy.

**3. The Overton Window**
The range of policies politically acceptable to the mainstream population at a given time. The "Shadow Government" constantly shifts this window to make radical restrictions on freedom seem "sensible" over time.

## ⚡ PIRATE PROTOCOL: BREAKING THE SPELL

### 1. The Source Code Analysis
Whenever you read a headline that triggers an emotional reaction (Anger/Fear), stop.
*   **Ask:** "Cui Bono?" (Who benefits?)
*   **Ask:** "Why am I being shown this *now*?"
*   **Action:** Read international news sources (Al Jazeera, BBC, RT, etc.) on the same topic. Triangulate the truth from the bias of each.

### 2. The Digital Vivre Card
Your phone is a tracking device (Vivre Card) that leads the Marines straight to you.
*   **Action:** Use a Faraday Bag for your phone when you need deep focus.
*   **Action:** Migrate to encrypted comms (Signal/Session) for sensitive chats.`,
      sources: [
        { title: "Concentration of Media Ownership (Wikipedia)", url: "https://en.wikipedia.org/wiki/Concentration_of_media_ownership" },
        { title: "The CIA and the Media (Rolling Stone, 1977)", url: "https://www.carlbernstein.com/the-cia-and-the-media-rolling-stone-10-20-1977" },
        { title: "Hegelian Dialectic", url: "https://en.wikipedia.org/wiki/Dialectic#Hegelian_dialectic" }
      ]
    }
  },
  {
    id: ChapterId.VOID,
    title: "The Void Century",
    subtitle: "Tartaria & The Mud Flood",
    description: "Evidence of a highly advanced, free-energy civilization that was erased from our history books.",
    imageUrl: "https://images.unsplash.com/photo-1599939571322-792a326991f2?q=80&w=800", // Ancient Ruins
    locked: false,
    tags: ["History", "Mystery"],
    gallery: [
       "https://images.unsplash.com/photo-1596825205489-a2e6840733f1?q=80&w=800", // Star Fort
       "https://images.unsplash.com/photo-1565060169308-5cf736340f1a?q=80&w=800", // Cathedral
       "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=800"  // Old Map
    ],
    content: `
    ## The Great Reset

    In *One Piece*, Professor Clover of Ohara discovered that a "Great Kingdom" existed 900 years ago. It was technologically advanced and powerful. The World Government destroyed it and erased the 100 years of its existence.

    In our world, look at the **World's Fairs** of the late 1800s (Chicago, St. Louis, San Francisco).
    
    We are told these massive, greco-roman cities with dome structures and electric lights were built in *months* out of "plaster and hemp" just to be destroyed after the fair.
    
    **Does that make sense?**
    
    ### Tartaria Theory
    The theory suggests these were not temporary exhibits, but the remnants of an older, global civilization (Tartaria) that utilized **Atmospheric Etheric Energy**.
    *   **Cathedrals** were not just for worship; they were power plants. The spires were antennas. The rose windows were cymatic frequency resonators.
    *   **Star Forts** (found all over the world) were circuitry components for the earth grid.

    We are living in a post-apocalyptic world that has been "reset". We are the survivors of the Void Century.
    `,
    deepIntel: {
      content: `## 👁️ DEEP INTEL: ANTIQUITECH

**1. The Mud Flood**
Across Russia, Europe, and North America, thousands of older buildings have "basement" windows that are half-buried in the ground. The official story is "lighting" or "delivery chutes." The alternative theory: A massive soil liquefaction event (Mud Flood) buried the first floors of buildings worldwide in the mid-19th century.

**2. Cymatics & Sound Healing**
The Great Kingdom likely used sound and frequency for healing and construction.
*   **Rife Machines:** Dr. Royal Rife cured cancer in the 1930s using resonant frequencies. His lab was destroyed.
*   **The 432Hz Conspiracy:** In 1953, the ISO standard for music tuning was changed to A=440Hz. Some claim 440Hz creates agitation, while 432Hz is mathematically consistent with the universe (Golden Ratio).

**3. Wireless Power**
Photos from the 1800s show cities lit up without power lines. They show "trams" running without visible engines or cables. Was the ether (the air itself) charged?

## ⚡ PIRATE PROTOCOL: RECLAIMING HISTORY

### 1. Architectural Observation Haki
Walk through the "Old Town" of your city. Look up.
*   Look for "antennas" on domes that serve no modern purpose.
*   Look for the half-buried windows.
*   Touch the stone. Feel the difference between the Old World masonry and modern concrete.

### 2. Frequency Retuning
Change your input.
*   Listen to "Brown Noise" or "432Hz" music while working.
*   Humming/Chanting: Your own vocal cords can stimulate the Vagus Nerve and reset your nervous system.`,
      sources: [
        { title: "Star Forts (Wikipedia)", url: "https://en.wikipedia.org/wiki/Bastion_fort" },
        { title: "Royal Rife (Healthline)", url: "https://www.healthline.com/health/rife-machine" },
        { title: "The World's Columbian Exposition (1893)", url: "https://en.wikipedia.org/wiki/World%27s_Columbian_Exposition" }
      ]
    }
  },
  {
    id: ChapterId.HIERARCHY,
    title: "The Hierarchy of Control",
    subtitle: "Maritime Law & The Strawman",
    description: "Understanding the legal fictions that bind you. The difference between a living soul and a corporate entity.",
    imageUrl: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=800", // Stormy Ocean
    locked: false,
    tags: ["Power", "Society"],
    gallery: [
       "https://images.unsplash.com/photo-1555881400-74d7acaacd81?q=80&w=800", // Gavel
       "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800", // Suit
       "https://images.unsplash.com/photo-1523293836414-f04e7f985809?q=80&w=800" // Chains
    ],
    content: `
    ## The Celestial Dragons' Law

    In *One Piece*, the Celestial Dragons have absolute immunity. They can kill, enslave, and steal without consequence because they sit *above* the law.

    In our world, there is a hidden distinction between **Common Law** (Law of the Land) and **Maritime Admiralty Law** (Law of the Sea).

    ### The Strawman (Your All-Caps Name)
    When you were born, a Birth Certificate was created. Note that your name is often written in ALL CAPS (e.g., JOHN DOE).
    
    This is not *you* (the flesh and blood human). This is a **Corporate Entity** (a Strawman) created by the government to trade on the stock market.
    
    *   **The Ship:** "Citizenship" comes from the word "Ship".
    *   **The Dock:** You stand in a "Dock" in court.
    *   **The Bank:** River banks control the flow of "Current-cy".

    You are treated as cargo lost at sea. The "Judge" is the Captain. If you consent to be the "NAME", you consent to be cargo.
    `,
    deepIntel: {
      content: `## 👁️ DEEP INTEL: THE THREE CITY STATES

The world is not ruled by nations, but by three independent City States that pay no taxes and have their own laws:

1.  **City of London (Finance):** Controls the world's economy (The Bank of England). *The Treasury.*
2.  **Washington D.C. (Military):** Controls the world's enforcement. *The Marines.*
3.  **Vatican City (Spirit):** Controls the world's belief/religion. *Mary Geoise.*

These three entities form the "Empire of the City".

## ⚡ PIRATE PROTOCOL: SOVEREIGNTY

### 1. Linguistic Haki (Words have Power)
*   Don't say "I understand" in court or to police. It means "I stand under" (I submit to your authority).
*   Say "I comprehend" or "I do not consent."
*   Refer to yourself as a "Living man/woman", not a "Person" (Person = Mask/Corporation).

### 2. The Contract Revocation
Visualize breaking the chains.
*   Every subscription, every debt, every social obligation is an energetic contract.
*   Audit your life. Cancel contracts that drain your Haki (Energy) without giving value.`,
      sources: [
        { title: "Maritime Admiralty Law", url: "https://www.law.cornell.edu/wex/admiralty" },
        { title: "City of London Corporation", url: "https://en.wikipedia.org/wiki/City_of_London_Corporation" }
      ]
    }
  },
  {
    id: ChapterId.OPPRESSION,
    title: "Slavery & The Matrix",
    subtitle: "Escaping the Dopamine Plantation",
    description: "How modern society is designed to harvest your energy through distraction, debt, and biology.",
    imageUrl: "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?q=80&w=800", // Matrix/Code
    locked: false,
    tags: ["Mindset", "Society"],
    gallery: [
       "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800", // Matrix code
       "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800", // Social Media
       "https://images.unsplash.com/photo-1555617766-c94804975da3?q=80&w=800" // Pills/Chemicals
    ],
    content: `
    ## Tequila Wolf is Real

    In *One Piece*, slaves spend their entire lives building a bridge (Tequila Wolf) that goes nowhere, just because the Nobles ordered it.

    **Look around you.**
    *   People working 9-5 jobs they hate.
    *   To buy cars to get to the job.
    *   To buy houses to sleep in between shifts.
    *   To pay interest on debts created out of thin air.

    This is the **Dopamine Plantation**.

    ### The Biological Chains
    The system keeps you docile not just mentally, but physically.
    *   **Fluoride:** Added to water. It calcifies the Pineal Gland (your "Third Eye" or spiritual connection).
    *   **Seed Oils:** Cause inflammation and brain fog.
    *   **Blue Light:** Disrupts your sleep and disconnects you from nature's rhythm.

    A tired, inflamed, indebted population cannot rebel. They cannot manifest Haki.
    `,
    deepIntel: {
      content: `## 👁️ DEEP INTEL: THE PRUSSIAN SYSTEM

**1. The Origin of School**
The modern school system was designed in Prussia (18th century) not to create thinkers, but to create obedient soldiers and factory workers.
*   Bells to signal shifts.
*   Rows of desks.
*   Rote memorization.
*   Permission needed to speak or use the bathroom.
It is an obedience training camp.

**2. The Rat Park Experiment**
A study showed that rats in a cage with just water and drug-water would kill themselves with drugs. But rats in a "Rat Park" (social, fun, open) ignored the drugs.
*   **Conclusion:** Addiction is not about the chemical; it's about the cage. We live in a human cage, so we are addicted to phones, sugar, and distraction.

## ⚡ PIRATE PROTOCOL: BIOLOGICAL LIBERATION

### 1. Decalcify (Unlock Observation Haki)
*   **Filter your water.** Remove fluoride.
*   **Sun Gazing:** Safe exposure to sunrise/sunset light stimulates the Pineal Gland.
*   **Darkness:** Sleep in total darkness to maximize melatonin production.

### 2. The Monk Mode (Time Skip Training)
Take a "Time Skip" (2 years -> 2 weeks).
*   Cut all cheap dopamine (TikTok, Sugar, Video Games).
*   Embrace boredom. Boredom is the birthplace of creativity.
*   Train your body until it fails. Then train it again.`,
      sources: [
        { title: "Prussian Education System", url: "https://en.wikipedia.org/wiki/Prussian_education_system" },
        { title: "Rat Park Experiment", url: "https://en.wikipedia.org/wiki/Rat_Park" },
        { title: "Pineal Gland Calcification", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6017004/" }
      ]
    }
  },
  {
    id: ChapterId.TECH,
    title: "Forbidden Technology",
    subtitle: "Zero Point Energy & Vibrations",
    description: "The suppressed science of Tesla, Schauberger, and the nature of the universe.",
    imageUrl: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=800", // Electricity/Lightning
    locked: false,
    tags: ["Tech", "History"],
    gallery: [
       "https://images.unsplash.com/photo-1605364850024-8143471bb980?q=80&w=800", // Tesla Coil
       "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800", // Lab
       "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=800"  // Galaxy
    ],
    content: `
    ## The Mother Flame

    In *One Piece*, Dr. Vegapunk wants to create a world with free energy for everyone. He rediscovered the ancient power source (Mother Flame).

    In our world, **Nikola Tesla** built the Wardenclyffe Tower. His goal? To send electricity through the Earth and air, wirelessly, to everyone, for free.
    
    J.P. Morgan (The Banker) asked: "Where can I put the meter?"
    
    When Tesla said it couldn't be metered, funding was pulled, and the tower was destroyed.

    ### Suppression of Innovation
    Since then, over 6,000 patents have been suppressed by the US government under "National Security" orders.
    *   Water-powered engines (Stanley Meyer).
    *   Cold Fusion.
    *   Anti-gravity devices (The TR-3B Black Manta theories).

    Scarcity is artificial. The universe is teeming with energy.
    `,
    deepIntel: {
      content: `## 👁️ DEEP INTEL: VORTEX MATH

**1. 3, 6, and 9**
Tesla said: "If you only knew the magnificence of the 3, 6, and 9, then you would have a key to the universe."
*   These numbers represent a flux field or a vector from the third and fourth dimensions. They are the "code" of creation, while 1, 2, 4, 5, 7, 8 represent the physical world.

**2. Viktor Schauberger (Implosion)**
Our current technology is based on **Explosion** (combustion, heat, destruction).
Schauberger studied **Implosion** (vortexes, cooling, suction) – the way nature works (tornadoes, whirlpools).
*   Implosion generates energy without waste. It is "Life Force" technology.

## ⚡ PIRATE PROTOCOL: ENERGY ALIGNMENT

### 1. Water Programming
Water has memory (Dr. Masaru Emoto).
*   **Experiment:** Write "Love" on a water bottle and "Hate" on another. Freeze them. Look at the crystals.
*   **Action:** Bless your water before drinking. Visualize light entering it. You are 70% water; program yourself.

### 2. Grounding (The Earth Current)
The Earth is a massive battery.
*   Modern rubber shoes insulate us from this charge.
*   **Action:** 10 minutes barefoot on grass/sand daily. This reduces inflammation (free radicals are neutralized by earth's electrons).`,
      sources: [
        { title: "Nikola Tesla (History)", url: "https://www.history.com/topics/inventions/nikola-tesla" },
        { title: "Water Memory (Masaru Emoto)", url: "https://en.wikipedia.org/wiki/Masaru_Emoto" },
        { title: "Invention Secrecy Act (1951)", url: "https://en.wikipedia.org/wiki/Invention_Secrecy_Act" }
      ]
    }
  },
  {
    id: ChapterId.TRANSURFING,
    title: "Reality Transurfing",
    subtitle: "The Will of D. & Quantum Jumping",
    description: "The ultimate secret. You do not create your reality; you select it from the Space of Variations.",
    imageUrl: "https://images.unsplash.com/photo-1504333638930-c8787321eee0?q=80&w=800", // Mirrors/Reflection
    locked: false,
    tags: ["Mindset", "Power"],
    gallery: [
       "https://images.unsplash.com/photo-1506318137071-a8bcbf6755dd?q=80&w=800", // Mirror
       "https://images.unsplash.com/photo-1518066000714-58c45f1a2c0a?q=80&w=800", // Parallel Paths
       "https://images.unsplash.com/photo-1502481851512-e9e2529bfbf9?q=80&w=800"  // Clock/Time
    ],
    content: `
    ## The Nika State

    Luffy's peak form, **Gear 5**, allows him to turn reality into whatever he imagines. He laughs, and the world bends. He is "The Warrior of Liberation".

    This is the essence of **Reality Transurfing**, a model of reality by quantum physicist Vadim Zeland.

    ### The Space of Variations
    Imagine an infinite archive of film reels. Every possible past, present, and future exists *simultaneously* right now.
    
    You are a projector. Your attention is the light. Whatever film reel you light up becomes your "Life".
    
    You don't need to *fight* the world to change it. You just need to *change slides*.

    ### Pendulums
    Pendulums are energy vampires (political parties, sports teams, religions, corporations). They want you to get angry, fearful, or obsessed. When you give them emotion, they get stronger.
    
    **Luffy's Strategy:** He doesn't hate his enemies. He laughs at them. He ignores them. He sleeps during their speeches. This starves the Pendulum.
    `,
    deepIntel: {
      content: `## 👁️ DEEP INTEL: QUANTUM MECHANICS

**1. The Double Slit Experiment**
Observation changes reality. Light behaves as a wave (infinite potential) until observed, when it becomes a particle (fixed reality).
*   **Implication:** Your "Observation" (Expectation/Belief) literally collapses the quantum wave into your physical experience.

**2. The Placebo Effect**
This is the only scientific proof you need that **Mind > Matter**.
*   People given sugar pills heal from major diseases because they *believe* they will.
*   The "Nocebo Effect" is the opposite: If you believe you are sick, you will manifest symptoms.

## ⚡ PIRATE PROTOCOL: TIMELINE SHIFTING

### 1. The Plait (Future Memory)
Don't "hope" for the future. Remember it.
*   Visualize your goal (The One Piece) not as a fantasy, but as a memory of something that just hasn't happened yet.
*   Feel the *texture* of it. The smell. The emotion.
*   Walk with the posture of the person who already has it.

### 2. Importance Dropping
The universe balances excess potential. If you want something *too much*, you create resistance (wind).
*   Treat your goal like buying a newspaper. You go to the store, you pay, you take it. You don't worry "What if the store is closed?" "What if I'm not worthy of the paper?"
*   Have **Intention** without **Attachment**.`,
      sources: [
        { title: "Reality Transurfing (Vadim Zeland)", url: "https://en.wikipedia.org/wiki/Reality_Transurfing" },
        { title: "Double Slit Experiment", url: "https://en.wikipedia.org/wiki/Double-slit_experiment" }
      ]
    }
  }
];