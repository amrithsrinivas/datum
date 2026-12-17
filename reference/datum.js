// Optional progressive enhancement. All commands use native click semantics.
window.Datum = (() => {
  let audio,
    sound = false;
  function tick(release = false) {
    if (!sound || !window.AudioContext) return;
    audio ||= new AudioContext();
    if (audio.state === "suspended") audio.resume();
    const t = audio.currentTime;
    for (const [freq, gain] of [
      [release ? 1280 : 780, 0.046],
      [release ? 520 : 310, 0.08],
    ]) {
      const osc = audio.createOscillator(),
        env = audio.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.65, t + 0.027);
      env.gain.setValueAtTime(gain, t);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 0.038);
      osc.connect(env).connect(audio.destination);
      osc.start(t);
      osc.stop(t + 0.04);
    }
  }
  function dial(input) {
    let start;
    function sync() {
      const ratio = (+input.value - +input.min) / (+input.max - +input.min);
      input.parentNode.style.setProperty("--angle", ratio * 270 - 135 + "deg");
    }
    input.addEventListener("input", sync);
    input.addEventListener("sync", sync);
    sync();
    input.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      input.focus({ preventScroll: true });
      input.setPointerCapture(e.pointerId);
      start = { x: e.clientX, y: e.clientY, value: +input.value };
    });
    input.addEventListener("pointermove", (e) => {
      if (!start || !input.hasPointerCapture(e.pointerId)) return;
      const delta = start.y - e.clientY + e.clientX - start.x;
      input.value = start.value + (delta * (input.max - input.min)) / 170;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    function cancel(){
      if(!start)return;
      input.value=start.value;
      start=null;
      input.dispatchEvent(new Event("input",{bubbles:true}));
    }
    input.addEventListener("pointercancel",cancel);
    input.addEventListener("keydown",e=>{if(e.key==="Escape")cancel()});
    window.addEventListener("blur",cancel);
    input.addEventListener("lostpointercapture", () => {
      if(!start)return;
      start = null;
      input.dispatchEvent(new Event("change", { bubbles: true }));
    });
    input.addEventListener("click", (e) => e.preventDefault());
    input.addEventListener("mousedown", (e) => e.preventDefault());
  }
  // A single normalized input drives both scales. A missing total clears both.
  function level(bezel, value, maximum = 1) {
    const known = Number.isFinite(value) && Number.isFinite(maximum) && maximum > 0;
    const r = known ? Math.min(1, Math.max(0, value / maximum)) : 0;
    const meter = bezel.querySelector('.meter');
    const strip = bezel.querySelector('.light-strip');
    if (meter) {
      meter.hidden = !known;
      meter.style.setProperty('--level', (100 * r) + '%');
    }
    if (strip) {
      strip.hidden = !known;
      if (!strip.childElementCount) {
        const count = Number(getComputedStyle(bezel).getPropertyValue('--dt-segments'));
        for (let i = 0; i < count; i++) strip.append(document.createElement('i'));
      }
      const lit = Math.floor(r * strip.childElementCount + 0.5);
      [...strip.children].forEach((cell, i) => cell.classList.toggle('lit', i < lit));
    }
  }

  function mount(root) {
    root.querySelectorAll(".dial input").forEach(dial);
    let down;
    function release() {
      if (down) {
        down.classList.remove("down");
        down = null;
        tick(true);
      }
    }
    function press(e) {
      const key = e.target.closest(".key:not(:disabled)");
      if (key && !down) {
        down = key;
        key.classList.add("down");
        tick();
      }
    }
    root.addEventListener("pointerdown", (e) => {
      if (e.button === 0) press(e);
    });
    root.addEventListener("keydown", (e) => {
      if (![" ", "Enter"].includes(e.key))return;
      if(e.repeat && e.target.closest(".key"))e.preventDefault();
      else press(e);
    });
    for (const type of ["pointercancel", "pointerup", "keyup", "blur"])
      window.addEventListener(type, release);
  }
  return {
    mount, level,
    setSound(val) {
      sound = val;
      if (val) tick(true);
    },
  };
})();
