// Haze Arcade: the games page, the loading screen and the game player.
//
// Every game is downloaded from the FT-Games/ftgames repository on GitHub (raw.githubusercontent.com), never from
// the ftgames.xyz website, and built into a frame of its own:
//   - GitHub serves HTML, JavaScript and CSS as text/plain, which browsers refuse to run, so the arcade downloads
//     the page and its scripts itself and hands the scripts to the page as blob: copies;
//   - the page gets a <base> pointing at its folder on GitHub, so pictures, sounds, fonts and data load from there;
//   - Scratch (TurboWarp) games get their whole project downloaded first, which also drives the loading bar;
//   - a small compatibility layer (gameShim) stands in for what an extension page cannot give its frames:
//     storage, cookies, crypto.subtle, a clipboard, and real addresses for scripts and workers.
(() => {
  'use strict';

  // ---------------------------------------------------------------- constants
  const $ = (id) => document.getElementById(id);
  const REPO = 'https://raw.githubusercontent.com/FT-Games/ftgames/main';
  const SITE = /^(?:https?:)?\/\/(?:www\.)?ftgames\.xyz(?=[/?#]|$)/i;
  const MAKECODE = 'https://arcade.makecode.com/';
  const EXTRA_MS = 1000; // the loading screen keeps on loading this long once everything is in
  const CACHE_BYTES = 220 * 1024 * 1024; // downloaded games kept for the PhantomHaze session
  const PARALLEL = 8;
