// Tone.js setup
const synth = new Tone.Synth().toDestination();
const drone = new Tone.Oscillator("C2", "sine").toDestination();
drone.volume.value = -20; // lower volume

// Simple mood/scale mapping
const moodMap = {
  bright: { scale: ["C4","D4","E4","G4","A4"], tempo: 100 },
  dark: { scale: ["C3","D#3","F3","G#3","A#3"], tempo: 60 },
  neutral: { scale: ["C4","D4","E4","F4","G4"], tempo: 80 }
};

// Keyword parser (very simple)
function getMoodFromName(name) {
  const keywords = name.toLowerCase().split(" ");
  if (keywords.some(w => ["hollow","sorrow","wastes","dark","ashen"].includes(w))) return "dark";
  if (keywords.some(w => ["bright","jewel","sun","spark"].includes(w))) return "bright";
  return "neutral";
}

// Map letters to notes in chosen scale
function lettersToNotes(name, scale) {
  const letters = name.toLowerCase().replace(/[^a-z]/g,"").split("");
  const notes = letters.map((l, i) => scale[i % scale.length]);
  return notes;
}

// Generate simple lore blurb
function generateLore(name) {
  return `Exploring "${name}", a place filled with mystery and inspiration.`;
}

// Event listeners
document.getElementById("generateBtn").addEventListener("click", async () => {
  await Tone.start(); // user interaction required for audio

  const placeName = document.getElementById("placeInput").value;
  if (!placeName) return;

  const mood = getMoodFromName(placeName);
  const { scale, tempo } = moodMap[mood];

  const notes = lettersToNotes(placeName, scale);

  // Set Transport tempo
  Tone.Transport.bpm.value = tempo;

  // Start drone
  drone.start();

  // Schedule notes
  Tone.Transport.cancel();
  let time = 0;
  notes.forEach(note => {
    Tone.Transport.schedule(t => synth.triggerAttackRelease(note, "8n", t), `+${time}`);
    time += 0.5;
  });

  Tone.Transport.start();

  // Show lore
  document.getElementById("loreOutput").textContent = generateLore(placeName);
});

document.getElementById("stopBtn").addEventListener("click", () => {
  Tone.Transport.stop();
  drone.stop();
});
