// ==UserScript==
// @name         网易 BUFF 首页跳转到 Dota 2
// @namespace    https://buff.163.com/
// @version      1.0.1
// @description  打开网易 BUFF 首页时自动跳转到 Dota 2 市场的在售页。
// @match        https://buff.163.com/
// @run-at       document-start
// @noframes
// @grant        none
// ==/UserScript==

(() => {
    'use strict';

    if (window.location.href === 'https://buff.163.com/') {
        window.location.replace('https://buff.163.com/market/dota2#tab=selling');
    }
})();
