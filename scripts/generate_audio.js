// scripts/generate_audio.js
// Offline pre-generation script for ElevenLabs narration audio files in DivisionQuest.
// Strictly follows audio_generation_pipeline (5).md specifications.

import fs from 'fs';
import path from 'path';

function loadEnv() {
  const envFiles = ['.env.local', '.env'];
  for (const file of envFiles) {
    if (fs.existsSync(file)) {
      const content = fs.readFileSync(file, 'utf-8');
      for (const line of content.split('\n')) {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith('#') && trimmed.includes('=')) {
          const [key, ...rest] = trimmed.split('=');
          const val = rest.join('=').replace(/^["']|["']$/g, '').trim();
          if (!process.env[key.trim()]) {
            process.env[key.trim()] = val;
          }
        }
      }
    }
  }
}

loadEnv();

const apiKey = process.env.VITE_ELEVENLABS_API_KEY || process.env.ELEVENLABS_API_KEY;
if (!apiKey) {
  console.error("\n❌ Error: VITE_ELEVENLABS_API_KEY is not defined in .env.local or .env.");
  console.log("Please create a .env.local file with: VITE_ELEVENLABS_API_KEY=your_key_here\n");
  process.exit(1);
}

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice — Clear, Engaging Educator
const VOICE_MODEL = 'eleven_multilingual_v2';

const VOICE_SETTINGS = {
  statement:     { stability: 0.65, similarity_boost: 0.80, style: 0.30, use_speaker_boost: true },
  instruction:   { stability: 0.65, similarity_boost: 0.80, style: 0.30, use_speaker_boost: true },
  question:      { stability: 0.55, similarity_boost: 0.75, style: 0.50, use_speaker_boost: true },
  encouragement: { stability: 0.50, similarity_boost: 0.85, style: 0.60, use_speaker_boost: true },
  emphasis:      { stability: 0.75, similarity_boost: 0.90, style: 0.20, use_speaker_boost: true },
  thinking:      { stability: 0.70, similarity_boost: 0.78, style: 0.40, use_speaker_boost: true },
  celebration:   { stability: 0.45, similarity_boost: 0.85, style: 0.80, use_speaker_boost: true },
};

const phrases = [
  // ─── INTRO ────────────────────────────────────────────────────────────────
  { text: "Welcome to DivisionQuest! Let's investigate the big division mystery!", style: 'celebration' },

  // ─── WONDER PHASE ────────────────────────────────────────────────────────
  { text: "Max has twelve juicy mangoes at his fruit stand, arranged neatly into three equal rows.", style: 'statement' },
  { text: "How many mangoes are in each row, and how can multiplication facts help us divide in a flash?", style: 'question' },
  { text: "Let's investigate how equal sharing and fact families work!", style: 'celebration' },

  // ─── STORY PHASE: PANEL 1 ────────────────────────────────────────────────
  { text: "Max stacked his fresh mangoes into neat equal rows at his fruit stand this morning.", style: 'statement' },
  { text: "A customer wants to know how many mangoes are in each row, and Max has forgotten!", style: 'statement' },
  { text: "He only remembers there are twelve mangoes in total, arranged into three equal rows.", style: 'thinking' },
  { text: "How many mangoes are in each row?", style: 'question' },

  // ─── STORY PHASE: PANEL 2 ────────────────────────────────────────────────
  { text: "Sophie grins and steps up to help.", style: 'statement' },
  { text: "We already know three times four equals twelve from our multiplication practice!", style: 'statement' },
  { text: "If three equal rows make twelve in total, then each row must have four mangoes — because three groups of four make twelve!", style: 'statement' },
  { text: "Three times four equals twelve, so twelve divided by three equals four!", style: 'celebration' },

  // ─── STORY PHASE: PANEL 3 ────────────────────────────────────────────────
  { text: "Flip the Fox hops onto the fruit stand with a big smile.", style: 'statement' },
  { text: "Multiplication and division are best friends — they always travel in a fact family!", style: 'statement' },
  { text: "If three times four equals twelve, then twelve divided by three equals four, AND twelve divided by four equals three.", style: 'statement' },
  { text: "Same three numbers — just flipped around!", style: 'celebration' },

  // ─── STORY PHASE: PANEL 4 ────────────────────────────────────────────────
  { text: "Max beams proudly and tells his happy customer: There are four mangoes in every row!", style: 'statement' },
  { text: "He hands Sophie a ripe mango as a thank-you.", style: 'statement' },
  { text: "Now I'll just flip my multiplication facts whenever I need to divide!", style: 'statement' },
  { text: "Multiplication facts — the fast, super secret way to divide!", style: 'celebration' },

  // ─── SIMULATE STATION INTROS ─────────────────────────────────────────────
  { text: "Welcome to Station A — Equal Sharing Bakery Lab!", style: 'instruction' },
  { text: "Deal cookies equally into each plate. Tap cookies to distribute them, verify that each plate has the exact same number, and complete the division sentence!", style: 'instruction' },
  { text: "Welcome to Station B — Array Box Packing Lab!", style: 'instruction' },
  { text: "Arrange the chocolate treats into equal rows and columns to fit inside the gift box. See how rows times columns equals total!", style: 'instruction' },
  { text: "Welcome to Station C — Frog Jump Number Line Lab!", style: 'instruction' },
  { text: "Hop backwards from the starting number down to zero in equal leaps. Count the hops to see that division is repeated subtraction!", style: 'instruction' },
  { text: "Welcome to Station D — Fact Family Triangle Detective!", style: 'instruction' },
  { text: "Investigate the mystery number triangle! Find the missing family member and unlock both matching division equations!", style: 'instruction' },

  // ─── FEEDBACK & HINTS ────────────────────────────────────────────────────
  { text: "Spot on! That's correct! 🎉", style: 'celebration' },
  { text: "Awesome! Three in a row! ⭐", style: 'celebration' },
  { text: "Incredible streak! You are unstoppable! 🔥", style: 'celebration' },
  { text: "Not quite — check the hint, flip the multiplication fact, and try again! 💡", style: 'thinking' },
  { text: "Here's your first hint! Think about the related multiplication fact.", style: 'encouragement' },
  { text: "Here's your final clue! Divide the total by the number of groups.", style: 'encouragement' },

  // ─── DISTRICT & BOSS BATTLES ─────────────────────────────────────────────
  { text: "World Complete! Spectacular job on this division district! 🌟", style: 'celebration' },
  { text: "The Boss Battle begins! Answer correctly to defeat the boss and claim your badge!", style: 'emphasis' },
  { text: "Victory! You defeated the boss and claimed the World Badge! 👑", style: 'celebration' },

  // ─── REFLECT PHASE ───────────────────────────────────────────────────────
  { text: "Welcome to the Reflect Phase! Let's review the key division concepts and check your scorecard! 📓", style: 'statement' },
  { text: "Outstanding! You have mastered division, equal sharing, arrays, and fact families! You are a true Division Grand Master! 🏆", style: 'celebration' },
];

const outputDir = './public/assets/audio';
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function cleanString(str) {
  return str.toLowerCase().replace(/[^a-z0-9]/g, '_').substring(0, 45).replace(/_+/g, '_').replace(/^_|_$/g, '');
}

async function main() {
  console.log(`\n🎙️ Starting ElevenLabs Audio Generation Pipeline for DivisionQuest`);
  console.log(`Voice ID: ${VOICE_ID} | Model: ${VOICE_MODEL}`);
  console.log(`Total phrases to process: ${phrases.length}\n`);

  const mapping = {};

  for (let i = 0; i < phrases.length; i++) {
    const { text, style } = phrases[i];
    const cleanText = cleanString(text);
    const fileName = `audio_${cleanText}_${i}.mp3`;
    const destPath = path.join(outputDir, fileName);

    const relativeWebPath = `/assets/audio/${fileName}`;
    mapping[text] = relativeWebPath;

    if (fs.existsSync(destPath)) {
      console.log(`[${i + 1}/${phrases.length}] ⏩ Skipped (already exists): ${fileName}`);
      continue;
    }

    console.log(`[${i + 1}/${phrases.length}] 🔊 Generating: "${text.substring(0, 40)}..." -> ${fileName}`);

    const settings = VOICE_SETTINGS[style] || VOICE_SETTINGS.statement;

    try {
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          model_id: VOICE_MODEL,
          voice_settings: settings,
        }),
      });

      if (!response.ok) {
        const errBody = await response.text();
        throw new Error(`HTTP ${response.status}: ${errBody}`);
      }

      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      fs.writeFileSync(destPath, buffer);
      console.log(`   ✅ Saved: ${destPath}`);
    } catch (e) {
      console.error(`   ❌ Failed to generate phrase "${text}":`, e.message);
    }
  }

  // Write mapping to src/utils/audioMap.js
  const mapContent = `// Auto-generated by generate_audio.js\n// Static asset mapping for offline generated narration phrases in DivisionQuest\n\nexport const audioMap = ${JSON.stringify(mapping, null, 2)};\n\nexport default audioMap;\n`;
  fs.writeFileSync('./src/utils/audioMap.js', mapContent);
  console.log("\n✨ Audio mapping updated in src/utils/audioMap.js!");
  console.log("🎉 Audio generation completed successfully!\n");
}

main().catch(console.error);
