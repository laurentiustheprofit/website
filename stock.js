// ---------------------------------------------------------------------------
// IS THE PAPERBACK IN STOCK?
//
// This is the only file you edit to pause or resume paperback sales.
//
//   true  -> the Buy button works as usual.
//   false -> the button is greyed out, stops being a link, and reads
//            "Paperbacks paused". The note under it changes too.
//
// HOW TO CHANGE IT (no terminal, no code):
//   1. Open the repository on github.com in a browser or on your phone.
//   2. Open this file: stock.js
//   3. Press the pencil icon. Change true to false (or back).
//   4. Scroll down, press "Commit changes".
// The live site updates within about a minute. Nothing else to do.
//
// The ebook, the album and the Substack are never affected by this switch.
// ---------------------------------------------------------------------------

window.PAPERBACK_IN_STOCK = false;

// Preview without changing anything: add ?paused or ?instock to the address, e.g.
//   index.html?paused    shows the paused state
//   index.html?instock   shows the normal state
// This only affects the browser tab you are in.
(function () {
  var p = new URLSearchParams(location.search);
  if (p.has('paused')) window.PAPERBACK_IN_STOCK = false;
  if (p.has('instock')) window.PAPERBACK_IN_STOCK = true;
})();

// The note shown instead of the button while it is false.
// Change the wording if you like — it is plain text.
window.PAPERBACK_PAUSED_NOTE = "Paperbacks are paused while Laurentius is away. The ebook is available now.";

// This part does the work. You do not need to touch it.
// The button itself stays on the page at full size but stops being a link, so the
// product card does not change height when you flip the switch.
(function () {
  if (window.PAPERBACK_IN_STOCK !== false) return;

  var buy = document.getElementById('paperback-buy');
  if (buy) {
    buy.classList.add('is-paused');
    buy.textContent = 'Paperbacks paused';
    buy.removeAttribute('href');
    buy.removeAttribute('target');
    buy.removeAttribute('rel');
    buy.setAttribute('aria-disabled', 'true');
  }

  var note = document.getElementById('paperback-note');
  if (note && window.PAPERBACK_PAUSED_NOTE) note.textContent = window.PAPERBACK_PAUSED_NOTE;
})();
