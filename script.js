// 60s looping countdown; button always visible with pulse
(function(){
  let time = 60;
  const el = document.getElementById('count');
  if (!el) return;

  // initialize display
  el.textContent = time;

  setInterval(() => {
    time--;
    if (time <= 0) {
      time = 60; // reset to loop continuously
      // optional: briefly flash the button to draw attention
      const b = document.getElementById('joinBtn');
      if (b) {
        b.animate([{ transform: 'scale(1.02)' }, { transform: 'scale(1)' }], { duration: 400 });
      }
    }
    el.textContent = time;
  }, 1000);
})();
