// ==UserScript==
// @name         FPS Increaser
// @namespace    http://tampermonkey.net/
// @version      0.11111111
// @description  Increases FPS in game if your monitor can handle it. Do not use if you have a high refresh rate monitor (i.e. over 60hz)
// @author       Revo and gonials
// @match        https://kirka.io/
// @grant        none
// @downloadURL https://update.greasyfork.org/scripts/425103/FPS%20Increaser.user.js
// @updateURL https://update.greasyfork.org/scripts/425103/FPS%20Increaser.meta.js
// ==/UserScript==
(function() {
    'use strict';

let MAX = 1000;
requestAnimationFrame = (a) => setTimeout(a, 1e3/MAX)
})();