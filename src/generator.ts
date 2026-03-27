import type { VideoConfig, ProductionPack, SceneBlock } from './types';

// ─── Helpers ────────────────────────────────────────────────────────────────

const toneDescriptors: Record<string, { voice: string; pacing: string; color: string }> = {
  Cinematic: {
    voice: 'Deep, measured baritone with dramatic pauses. Think documentary narrator.',
    pacing: 'Slow at hooks (120 WPM), builds to 145 WPM at climax, drops back for resolution.',
    color: 'Navy blue & gold',
  },
  Conversational: {
    voice: 'Warm, friendly, mid-range. Like a trusted friend explaining something fascinating.',
    pacing: 'Natural speech rhythm, 140-155 WPM. Add "micro-pauses" after key facts.',
    color: 'Warm amber & cream',
  },
  Dark: {
    voice: 'Low, slow, unsettling. Barely above a whisper at pivotal moments.',
    pacing: 'Deliberately slow at 110-125 WPM. Long pauses before reveals create dread.',
    color: 'Deep crimson & black',
  },
  Energetic: {
    voice: 'High-energy, punchy, enthusiastic. Think sports commentator meets professor.',
    pacing: 'Fast 160-175 WPM bursts, punctuated with sharp 1-second pauses for emphasis.',
    color: 'Electric blue & neon green',
  },
};

const nicheOpenings: Record<string, string[]> = {
  Stoicism: [
    'Marcus Aurelius lost his children, his mentors, and nearly his empire — and he still wrote: "You have power over your mind, not outside events."',
    'Two thousand years ago, a slave and an emperor shared the same philosophy — and it changed the world.',
    'The Stoics had a word for what most people spend their lives running from.',
  ],
  'True Crime': [
    'On the surface, everything looked normal. But nothing about this case would turn out to be normal.',
    'The police had one suspect, zero evidence, and a town that refused to talk.',
    'This case went cold for 20 years. What detectives found when they reopened it shocked everyone.',
  ],
  Finance: [
    'In 2008, while millions lost everything, a handful of people made billions — and they all did one specific thing differently.',
    'The wealthiest 1% follow a money rule that schools never teach and banks hope you never learn.',
    'Warren Buffett once said this single habit is worth more than any stock pick he ever made.',
  ],
  'Top 10': [
    "You think you know this topic — but number three on this list will completely change how you see it.",
    "Most people know the obvious ones. Today we're going deeper.",
    'These aren\'t just the most impressive — these are the ones that matter.',
  ],
  Horror: [
    'What you\'re about to hear was documented, verified, and still has no explanation.',
    'Some places hold onto what happened in them. This is one of those places.',
    'The last thing the witness said before going silent was: "It was watching us back."',
  ],
  Motivation: [
    'One decision — made in the worst moment of his life — changed everything that came after.',
    "They told her she'd never make it. She wrote that down. Then she got to work.",
    'There is a version of your life where you made the hard choice. This is what that version looks like.',
  ],
  History: [
    'In a single day, the course of human history pivoted on one decision that almost didn\'t happen.',
    'This event was erased from textbooks. The reason why is the most interesting part.',
    'Nobody talks about the 48 hours that changed everything. Until now.',
  ],
  Science: [
    'Scientists discovered something that violated every known law of physics — and then it got stranger.',
    'For decades, this was considered impossible. Then one experiment changed everything.',
    'The human body does something incredible every single night, and most people have no idea.',
  ],
  'Self-Improvement': [
    'The most successful people in the world share exactly one habit that almost no one talks about.',
    'You\'ve been told productivity wrong your entire life. Here\'s what the research actually shows.',
    'One year ago, I found a system that changed everything. Today I\'m breaking it down completely.',
  ],
  Mystery: [
    'To this day, no one can explain what happened. And the more you learn, the less sense it makes.',
    'Every clue leads to another question. And the answer might be something no one is ready for.',
    'Three witnesses. Three different stories. One impossible truth.',
  ],
};

function pickOpening(niche: string): string {
  const options = nicheOpenings[niche] || nicheOpenings['Motivation'];
  return options[Math.floor(Math.random() * options.length)];
}

function getSceneCount(length: string): number {
  if (length === '1min') return 4;
  if (length === '3min') return 7;
  return 12;
}

function getTimestamps(count: number, length: string): string[] {
  const totalSecs = length === '1min' ? 60 : length === '3min' ? 180 : 540;
  const result: string[] = [];
  for (let i = 0; i < count; i++) {
    const secs = Math.round((i / count) * totalSecs);
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    result.push(`${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`);
  }
  return result;
}

// ─── Scene Generator ─────────────────────────────────────────────────────────

function generateScenes(config: VideoConfig): SceneBlock[] {
  const { topic, length, niche, tone } = config;
  const count = getSceneCount(length);
  const timestamps = getTimestamps(count, length);
  const opening = pickOpening(niche);

  const topicSlug = topic.toLowerCase();

  const sceneTemplates: Omit<SceneBlock, 'id' | 'timestamp'>[] = [
    // HOOK
    {
      title: '🎣 THE HOOK',
      script: `${opening}\n\n[Pause — 1.5 seconds]\n\nToday we're going deep on ${topic}. And I promise you — by the end of this video, you will never think about this the same way again. Stay with me.`,
      stockQuery: `dramatic ${topicSlug} aerial cinematic slow motion 4K no people`,
      aiPrompt: `Cinematic ${tone.toLowerCase()} opening frame for a video about "${topic}". Ultra-wide establishing shot, dramatic lighting, ${tone === 'Dark' ? 'deep shadows and red highlights' : tone === 'Cinematic' ? 'golden hour light rays' : tone === 'Energetic' ? 'electric vibrant neon glow' : 'warm soft bokeh'}, photorealistic, 8K render, no text.`,
      textOverlay: `Bold title card: "${topic.toUpperCase()}" — fade in, white text on dark gradient, cinematic font`,
      voiceNote: `SSML: <prosody rate="slow" pitch="-2st"> on the opening line. Long <break time="1.5s"/> before "Today."`,
    },
    // CONTEXT / SETUP
    {
      title: '📌 CONTEXT & STAKES',
      script: `Here's what most people completely miss about ${topic}. The surface-level story is one thing. But the real story — the one that changes how you see everything — is underneath.\n\n[Beat]\n\nLet me give you the context first, because without it, none of what comes next will hit as hard.`,
      stockQuery: `${topicSlug} context background historical documentary footage cinematic`,
      aiPrompt: `Split-screen visual metaphor for "${topic}" — left side shows surface reality (bright, ordinary), right side reveals deeper hidden truth (dramatic shadows, depth). ${tone} aesthetic, no faces, symbolic imagery, ultra-detailed digital art.`,
      textOverlay: `Lower-third text: "What They Don't Tell You About ${topic}" — subtle slide-in animation`,
      voiceNote: `Warm, slightly faster pace (145 WPM). Drop pitch on "underneath." Pause after "[Beat]".`,
    },
    // SCENE 3: FIRST MAJOR POINT
    {
      title: '💡 KEY REVELATION #1',
      script: `The first thing you need to understand about ${topic} is that it starts with a question nobody thinks to ask.\n\n[Dramatic pause]\n\nWhy does this even exist? Who benefits? And — more importantly — who doesn't?\n\nWhen you follow that thread, the entire picture changes.`,
      stockQuery: `${topicSlug} close-up detail macro cinematic reveal dramatic lighting 4K`,
      aiPrompt: `Visual metaphor of discovery and revelation related to "${topic}". A single beam of light cutting through darkness, illuminating key symbols or objects connected to the topic. ${tone} color grading, cinematic depth of field, no people, highly detailed.`,
      textOverlay: `Animated question mark dissolving into: "The Question Nobody Asks" — pulse effect`,
      voiceNote: `Slow down on "nobody thinks to ask." Hit "Who benefits?" like a hammer — short, punchy.`,
    },
    // SCENE 4: EVIDENCE / STORY
    {
      title: '📖 THE STORY / EVIDENCE',
      script: `Here's where it gets real. [Pause]\n\nThe data — and I want you to actually absorb this — shows that when it comes to ${topic}, everything we assumed was built on a foundation that was shaky from the start.\n\nLet me walk you through exactly what happened. And why it matters to you personally.`,
      stockQuery: `${topicSlug} data documents research archive footage slow zoom dramatic`,
      aiPrompt: `Dramatic documentary-style visualization of data and evidence related to "${topic}". Old documents, maps, or data streams glowing with ${tone === 'Dark' ? 'amber' : tone === 'Energetic' ? 'neon blue' : 'golden'} light. Cinematic grain texture, no faces, ultra-detailed.`,
      textOverlay: `Stat card animation: Key fact about ${topic} with source citation — bold number, minimal design`,
      voiceNote: `"The data —" then micro-pause — "and I want you to actually absorb this —" should feel like leaning forward.`,
    },
    // SCENE 5: TWIST / SUBVERSION
    {
      title: '🔄 THE TWIST',
      script: `But here's the part that nobody talks about.\n\n[Long pause — let it breathe]\n\nEverything I just told you? That's only half the picture. The other half is what the mainstream version of ${topic} deliberately leaves out. And once you hear it, you cannot unhear it.`,
      stockQuery: `${topicSlug} unexpected reveal dramatic twist cinematic slow motion close up`,
      aiPrompt: `Visual twist reveal for a ${niche} video about "${topic}". A familiar scene suddenly warped or inverted, revealing hidden complexity. ${tone} aesthetic with high contrast, symbolic surrealism, ultra-cinematic lighting, no people, 8K.`,
      textOverlay: `Text slam: "BUT WAIT—" in bold caps, color flash, followed by the key twist statement`,
      voiceNote: `"But here's the part nobody talks about." — lowest, slowest point in the entire video. Pregnant pause after.`,
    },
    // SCENE 6: DEEPER INSIGHT
    {
      title: '🔬 DEEPER INSIGHT',
      script: `Let's go one level deeper. [Pause]\n\nMost content about ${topic} stops at the surface. The creators either don't know what's underneath, or they're not willing to say it. We don't have that problem here.\n\nThe real mechanism — the actual engine driving all of this — is simpler than you think, and more consequential than you've been told.`,
      stockQuery: `${topicSlug} microscopic detail abstract depth complex system cinematic 4K`,
      aiPrompt: `Deep-dive visual metaphor for "${topic}" — layers peeling back like onion skins revealing glowing core mechanism. ${tone} color palette, hyper-detailed cross-section view, dramatic rim lighting, no text, photorealistic.`,
      textOverlay: `Layered text build: each key insight fades in one by one over b-roll`,
      voiceNote: `"We don't have that problem here." — slight smile in the voice. Confident. Almost conspiratorial.`,
    },
    // SCENE 7: HUMAN IMPACT
    {
      title: '❤️ HUMAN IMPACT / WHY YOU CARE',
      script: `You might be thinking — okay, fascinating. But what does this actually mean for me?\n\n[Pause]\n\nHere's the answer, and I want you to sit with this: ${topic} isn't abstract. It's not distant. It is operating in your life, right now, in ways you probably haven't noticed. And that changes what you do next.`,
      stockQuery: `person thinking reflection window city ${topicSlug} relatable cinematic close-up`,
      aiPrompt: `Intimate, emotionally resonant visual for a ${niche} video on "${topic}". Silhouette of a person at a window, city or nature in background, warm internal light contrasting cool exterior. ${tone} mood, high cinematic quality, no face visible.`,
      textOverlay: `Empathy bridge text: "This affects YOU because..." — personal, direct font style`,
      voiceNote: `"It is operating in your life, right now" — italicize it with your voice. Slow. Deliberate. Eye contact energy.`,
    },
    // SCENE 8: COUNTERARGUMENT
    {
      title: '⚖️ COUNTERARGUMENT',
      script: `Now — to be fair. There are people who push back on this. Smart people. And their argument is worth addressing directly.\n\n[Beat]\n\nThey would say that ${topic} has been overstated. Misunderstood. Taken out of context. And they're not entirely wrong.\n\nBut they're missing something critical.`,
      stockQuery: `debate discussion opposing viewpoints documentary interview cinematic b-roll`,
      aiPrompt: `Visual metaphor of balance and counterargument for "${topic}". Two forces in tension — scales, opposing light beams, or two paths diverging — ${tone} aesthetic, dramatic shadows, no people, ultra-detailed symbolic composition.`,
      textOverlay: `"The Other Side" — clean debate-style text card, neutral tone`,
      voiceNote: `"Smart people." — quick nod in the voice. Give credibility before you dismantle the argument.`,
    },
    // SCENE 9: THE REAL LESSON
    {
      title: '🎯 THE REAL LESSON',
      script: `Here's what this all comes down to.\n\n[Pause]\n\n${topic} teaches us something that cuts much deeper than the topic itself. It's a lesson about how we process information. How we decide what's true. How we let ideas shape our reality — often without realizing it.\n\nAnd that lesson is worth more than any specific fact I could give you today.`,
      stockQuery: `wisdom lesson realization lightbulb moment cinematic atmospheric slow motion`,
      aiPrompt: `Climactic realization visual for "${topic}" video. A single point of brilliant light expanding outward in a dark space, illuminating a vast landscape of connected ideas. ${tone} color grade, wide cinematic frame, epic scale, no people, photorealistic.`,
      textOverlay: `The core lesson in a clean quote card — bold, centered, 2-3 seconds hold`,
      voiceNote: `Slowest, most intentional delivery of the entire video. Every word is a full stop.`,
    },
    // SCENE 10: PRACTICAL TAKEAWAY
    {
      title: '🛠️ PRACTICAL TAKEAWAY',
      script: `So what do you actually do with this? Three things.\n\nFirst — [pause] — start asking the question that nobody's asking. Whatever topic, whatever conversation — go underneath.\n\nSecond — [pause] — find the version of the story that somebody didn't want told.\n\nThird — and this is the most important — let it change how you show up. Not just what you know. How you act.`,
      stockQuery: `action steps planning notebook writing cinematic close-up productive atmosphere`,
      aiPrompt: `Clean, purposeful action-oriented visual for "${topic}" takeaway section. Hands writing in a journal, or a clear path forward through a dramatic landscape. ${tone} aesthetic, warm confident lighting, high detail, no faces visible.`,
      textOverlay: `Numbered list build: 1, 2, 3 — each point appears on cue with the script`,
      voiceNote: `Energize here. The pacing lifts. Each "First/Second/Third" hits with a brief pause before the content.`,
    },
    // SCENE 11: CALL TO REFLECT
    {
      title: '💭 CALL TO REFLECT',
      script: `Before you close this — take 10 seconds. Just ten seconds.\n\n[Silence — let video breathe]\n\nWhat part of what I just shared changed something for you? Hold onto that. Because that's your entry point. That's where your version of this story begins.`,
      stockQuery: `meditation reflection quiet moment cinematic slow motion nature peaceful`,
      aiPrompt: `Contemplative, meditative visual for reflection section of "${topic}" video. Slow long-exposure photography aesthetic, stars or water or forest, absolute stillness and depth. ${tone} color grade, cinematic widescreen, no people.`,
      textOverlay: `Minimal text: "Take a moment." — light fade in, whisper thin font`,
      voiceNote: `Actual 3-second silence in the audio before resuming. Don't rush this. Silence is production value.`,
    },
    // SCENE 12: CTA / OUTRO
    {
      title: '📢 OUTRO & CTA',
      script: `If this video gave you even one thing worth keeping — share it with one person who needs to hear it. That's all I ask.\n\nI drop videos like this every week — deep dives, real research, no fluff. If that's your thing, subscribe and hit the bell. I'll see you in the next one.\n\n[End card music swells]`,
      stockQuery: `cinematic outro sky timelapse sunset epic wide shot no people`,
      aiPrompt: `Epic cinematic outro frame for a ${niche} channel covering "${topic}". Sweeping landscape, golden or dramatic sky, sense of journey completed. ${tone} color grade, ultra-wide 21:9 composition, no text, photorealistic, 8K.`,
      textOverlay: `Outro card: Subscribe button animation + "Next Video" recommendation panel`,
      voiceNote: `Warm smile in the voice. Energy comes up slightly. End on an up-note — grateful, confident.`,
    },
  ];

  const selectedTemplates = sceneTemplates.slice(0, count);

  return selectedTemplates.map((t, i) => ({
    id: i + 1,
    timestamp: timestamps[i],
    ...t,
  }));
}

// ─── SRT Generator ───────────────────────────────────────────────────────────

function generateSRT(scenes: SceneBlock[], length: string): string {
  const totalSecs = length === '1min' ? 60 : length === '3min' ? 180 : 540;
  const avgSecsPerScene = totalSecs / scenes.length;

  let srt = '';
  let globalSec = 0;
  let index = 1;

  scenes.forEach((scene) => {
    const lines = scene.script
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 0 && !l.startsWith('['));

    const secsPerLine = avgSecsPerScene / Math.max(lines.length, 1);

    lines.forEach((line) => {
      // Split line into chunks of ~7 words for subtitle readability
      const words = line.split(' ');
      const chunks: string[] = [];
      for (let i = 0; i < words.length; i += 7) {
        chunks.push(words.slice(i, i + 7).join(' '));
      }

      const secsPerChunk = secsPerLine / Math.max(chunks.length, 1);

      chunks.forEach((chunk) => {
        const start = globalSec;
        const end = globalSec + secsPerChunk;

        const fmt = (s: number) => {
          const h = Math.floor(s / 3600);
          const m = Math.floor((s % 3600) / 60);
          const sec = Math.floor(s % 60);
          const ms = Math.round((s % 1) * 1000);
          return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
        };

        srt += `${index}\n${fmt(start)} --> ${fmt(end)}\n${chunk}\n\n`;
        index++;
        globalSec = end;
      });
    });
  });

  return srt.trim();
}

// ─── SSML Generator ──────────────────────────────────────────────────────────

function generateSSML(config: VideoConfig, scenes: SceneBlock[]): string {
  const rateMap: Record<string, string> = {
    Cinematic: 'slow',
    Conversational: 'medium',
    Dark: 'x-slow',
    Energetic: 'fast',
  };
  const pitchMap: Record<string, string> = {
    Cinematic: '-2st',
    Conversational: '0st',
    Dark: '-4st',
    Energetic: '+1st',
  };

  const hookText = scenes[0]?.script.replace(/\[.*?\]/g, '').split('\n')[0] || '';
  const rate = rateMap[config.tone] || 'medium';
  const pitch = pitchMap[config.tone] || '0st';

  return `<speak>
  <prosody rate="${rate}" pitch="${pitch}">
    <emphasis level="strong">${hookText}</emphasis>
    <break time="1500ms"/>
    <prosody rate="medium">
      Today we're going deep on ${config.topic}.
      <break time="800ms"/>
      And I promise you — by the end of this video,
      <break time="300ms"/>
      you will never think about this the same way again.
    </prosody>
    <break time="1000ms"/>
    <prosody rate="${rate}" pitch="${pitch}">
      Stay with me.
    </prosody>
  </prosody>
</speak>`;
}

// ─── SEO Generator ───────────────────────────────────────────────────────────

function generateSEO(config: VideoConfig) {
  const { topic, niche, tone } = config;
  const platform = config.platform;

  const titleFormulas = [
    `The ${topic} Truth Nobody Is Talking About (${new Date().getFullYear()})`,
    `I Spent 100 Hours Researching ${topic} — Here's What I Found`,
    `Why Everything You Know About ${topic} Is Wrong`,
    `${topic}: The Complete ${niche} Deep Dive (You Need To See This)`,
    `The ${topic} Secret That Changes Everything`,
  ];

  const platformTag = platform === 'YouTube' ? '#YouTube' : platform === 'TikTok' ? '#TikTok' : '#Shorts';

  const description = `In this video, we take a deep, no-fluff dive into ${topic}. Whether you're new to ${niche.toLowerCase()} content or have been following this space for years, this breakdown will give you angles and insights you've never seen before.

🔔 Subscribe for weekly deep dives: [CHANNEL LINK]
📌 Chapters:
${config.length === '1min' ? '00:00 - Hook\n00:15 - Context\n00:35 - Key Insight\n00:50 - Takeaway' : config.length === '3min' ? '00:00 - Hook\n00:25 - Context\n00:55 - Key Revelation\n01:30 - The Story\n02:00 - The Twist\n02:30 - Practical Takeaway\n02:50 - Outro' : '00:00 - Hook\n00:45 - Context\n01:30 - Key Revelation #1\n02:15 - The Evidence\n03:00 - The Twist\n03:45 - Deeper Insight\n04:30 - Human Impact\n05:15 - Counterargument\n06:00 - The Real Lesson\n06:45 - Practical Takeaway\n07:15 - Reflect\n07:45 - Outro'}

📧 Business inquiries: [EMAIL]

DISCLAIMER: This video is for educational and entertainment purposes. All claims are based on publicly available research and sources.

${['#' + topic.split(' ').join(''), '#' + niche.split(' ').join(''), platformTag, '#facelesschannel', '#' + tone.toLowerCase()].join(' ')}`;

  const tags = [
    topic,
    `${topic} explained`,
    `${topic} ${new Date().getFullYear()}`,
    niche,
    `${niche} channel`,
    'faceless YouTube channel',
    'AI generated video',
    tone.toLowerCase() + ' narration',
    `${topic} deep dive`,
    `${topic} documentary`,
    'no face YouTube',
    'YouTube automation',
    `${topic} truth`,
    `${topic} secrets`,
    niche + ' video',
  ];

  const hashtags = [
    '#' + topic.replace(/\s+/g, ''),
    '#' + niche.replace(/\s+/g, ''),
    '#facelessyoutube',
    '#youtubeautomation',
    '#' + tone.toLowerCase(),
    '#aivoiceover',
    '#documentarystyle',
    '#deepdive',
    '#' + topic.split(' ')[0].toLowerCase(),
    '#viral' + niche.replace(/\s+/g, '').toLowerCase(),
  ];

  return { titles: titleFormulas, description, tags, hashtags };
}

// ─── Thumbnail Generator ─────────────────────────────────────────────────────

function generateThumbnails(config: VideoConfig) {
  const { topic, niche, tone } = config;
  return [
    {
      concept: 'The SHOCK FACE + Bold Text',
      prompt: `Dramatic thumbnail background for "${topic}" — ${tone.toLowerCase()} cinematic scene, no people, high contrast ${tone === 'Dark' ? 'red and black' : tone === 'Cinematic' ? 'gold and navy' : tone === 'Energetic' ? 'electric blue and neon yellow' : 'orange and deep brown'} color scheme. Space for bold text overlay on left third. Mysterious, compelling, ultra-detailed 16:9 digital art.`,
      style: `Text: "${topic.toUpperCase()}" in massive font, left-aligned. Sub-text: "THE TRUTH" in red. Add subtle yellow arrow pointing right. No face needed.`,
    },
    {
      concept: 'Minimalist Dark Mystery',
      prompt: `Ultra-minimalist dark thumbnail for "${topic}" ${niche} video. Single dramatic object or symbol related to topic, perfectly centered, harsh single-source lighting cutting through black void. Cinematic, editorial-grade, photorealistic, 16:9.`,
      style: `Text: One-word punch — "${topic.split(' ')[0].toUpperCase()}" — massive, white, ghost font. Nothing else. Let the image breathe.`,
    },
    {
      concept: 'Documentary Evidence Style',
      prompt: `Documentary-style thumbnail for "${topic}" — aged paper texture, scattered documents, redacted text, classified stamp aesthetic. ${tone} color overlay, dramatic vignette, no people, ultra-detailed, 16:9 composition.`,
      style: `Text: "CLASSIFIED: ${topic.toUpperCase()}" with a bold red REDACTED bar. Feels like leaked intel. Irresistible to click.`,
    },
  ];
}

// ─── Follow-up Ideas ──────────────────────────────────────────────────────────

function generateFollowUps(config: VideoConfig): string[] {
  const { topic, niche } = config;
  return [
    `The ${topic} Myths That Everyone Still Believes (Debunked)`,
    `What Happened AFTER The ${topic} Story — The Untold Chapter`,
    `I Found The Experts Who Disagree About ${topic} — Here's Their Argument`,
    `${topic} vs. [Related Topic] — A Side-By-Side Deep Dive`,
    `The ${niche} Channel's Complete Guide To Understanding ${topic}`,
  ];
}

// ─── Checklist Generator ─────────────────────────────────────────────────────

function generateChecklist(config: VideoConfig): { category: string; items: string[] }[] {
  return [
    {
      category: '🎬 Pre-Production',
      items: [
        `Finalize script for ${config.topic} — print and mark emphasis points`,
        'Record voiceover in treated room (closet with clothes, or acoustic panels)',
        `Export voiceover at 44.1kHz 16-bit WAV — target -3dB peak, -14 LUFS (${config.platform} standard)`,
        'Review SSML markup and test with TTS tool if using AI voice',
        'Create project folder: /VideoName/Assets, /VideoName/VO, /VideoName/Export',
      ],
    },
    {
      category: '🖼️ Asset Sourcing',
      items: [
        'Download stock footage from Pexels, Pixabay, or Storyblocks (queries in each scene)',
        'Generate AI images using Midjourney or DALL-E 3 (prompts in each scene)',
        'Source 3 music tracks: Hook version (punchy), Middle (tension), Outro (resolve)',
        'Download or create SFX: whoosh transitions, impact hits, ambient room tone',
        'Create text overlays and lower-thirds in Canva, After Effects, or CapCut',
      ],
    },
    {
      category: '✂️ Editing',
      items: [
        'Cut voiceover first — remove breaths and >0.5s unintentional silences',
        'Place b-roll on V2 track — every 3-5 seconds maximum on screen per clip',
        `Apply color grade: ${config.tone === 'Dark' ? 'Crushed blacks + red tint' : config.tone === 'Cinematic' ? 'S-curve + golden LUT' : config.tone === 'Energetic' ? 'Vibrant saturation + cyan/orange split' : 'Warm grade + slight vignette'}`,
        'Add captions using SRT file — verify sync at 00:00, midpoint, and end',
        'Transitions: only use cuts and subtle cross-dissolves — no wipes or spins',
        'Music: duck to -25dB under voiceover, fade in at scene changes',
        'Final listen with headphones — check sibilance, plosives, room noise',
      ],
    },
    {
      category: '📤 Export & Upload',
      items: [
        `Export: H.264, ${config.platform === 'TikTok' || config.platform === 'Shorts' ? '1080x1920 (9:16)' : '1920x1080 (16:9)'}, ${config.platform === 'YouTube' ? '24fps cinematic OR 30fps' : '30fps'}`,
        'Bitrate: 15-20 Mbps for 1080p, 35-45 Mbps for 4K',
        'Upload SRT subtitle file separately in platform settings',
        'Upload thumbnail (1280x720, JPG, under 2MB)',
        'Paste title, description, tags from SEO pack',
        'Schedule upload for peak time: Tue-Thu 2-4PM EST for YouTube',
        'Add end screen elements at final 20 seconds',
        'Pin first comment with key timestamps and CTA',
      ],
    },
    {
      category: '📊 Post-Upload',
      items: [
        'Monitor CTR (aim for 4%+) and AVD (aim for 40%+) in first 48 hours',
        'Share to community post with custom graphic',
        'Cross-post teaser clip to TikTok/Shorts/Instagram Reels',
        'Reply to all comments in first hour of going live',
        'Track performance at Day 3, 7, 30 and log learnings for next video',
      ],
    },
  ];
}

// ─── Main Export ──────────────────────────────────────────────────────────────

export function generateProductionPack(config: VideoConfig): ProductionPack {
  const scenes = generateScenes(config);
  const srt = generateSRT(scenes, config.length);
  const ssml = generateSSML(config, scenes);
  const seo = generateSEO(config);
  const thumbnails = generateThumbnails(config);
  const followUpIdeas = generateFollowUps(config);
  const checklist = generateChecklist(config);
  const td = toneDescriptors[config.tone];

  return {
    config,
    scenes,
    voiceover: {
      tone: td.voice,
      pacing: td.pacing,
      ssml,
    },
    srt,
    seo,
    thumbnails,
    followUpIdeas,
    checklist,
  };
}
