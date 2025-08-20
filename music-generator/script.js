const synth = new Tone.Synth().toDestination();

const noteMap = {
  a: "C4", b: "D4", c: "E4", d: "F4", e: "G4",
  f: "A4", g: "B4", h: "C5", i: "D5", j: "E5",
  k: "F5", l: "G5", m: "A5", n: "B5",
  o: "C6", p: "D6", q: "E6", r: "F6",
  s: "G6", t: "A6", u: "B6", v: "C7",
  w: "D7", x: "E7", y: "F7", z: "G7"
};

document.getElementById("generateBtn").addEventListener("click", async () => {
  await Tone.start(); // must be called once in response to a user gesture
  const input = document.getElementById("userInput").value.toLowerCase();
  const notes = input.split("").map(ch => noteMap[ch]).filter(n => n);

  let time = 0;
  notes.forEach(note => {
    synth.triggerAttackRelease(note, "8n", Tone.now() + time);
    time += 0.5;
  });
});

document.getElementById("stopBtn").addEventListener("click", () => {
  Tone.Transport.stop();
});
