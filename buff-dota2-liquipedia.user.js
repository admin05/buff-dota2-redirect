// ==UserScript==
// @name         网易 BUFF Dota 2 饰品 Liquipedia 链接
// @namespace    https://github.com/admin05/buff-dota2-redirect
// @version      1.0.2
// @description  在网易 BUFF 的 Dota 2 饰品详情页显示英文名和 Liquipedia 链接。
// @match        https://buff.163.com/goods/*
// @run-at       document-end
// @noframes
// @grant        none
// @updateURL    https://raw.githubusercontent.com/admin05/buff-dota2-redirect/refs/heads/main/buff-dota2-liquipedia.user.js
// @downloadURL  https://raw.githubusercontent.com/admin05/buff-dota2-redirect/refs/heads/main/buff-dota2-liquipedia.user.js
// ==/UserScript==

(() => {
    'use strict';

    const wiki = 'https://liquipedia.net/dota2/';
    const knownArticleTitles = new Set([
        'Demon Eater',
        'Golden Seclusions of the Void',
        'Judgement of the Fallen',
        'Seclusions of the Void',
        'Seclusions of the Void of the Crimson Witness',
    ]);
    const rowId = 'buff-dota2-liquipedia-link';

    function getSteamMarketName(detail) {
        const listing = 'https://steamcommunity.com/market/listings/570/';
        const links = detail.querySelectorAll(`.detail-summ a[href^="${listing}"]`);

        for (const link of links) {
            try {
                const href = link.getAttribute('href');
                const encodedName = href.slice(listing.length).split(/[?#]/, 1)[0];
                const name = decodeURIComponent(encodedName).trim();
                if (name && !name.includes('<%')) return name;
            } catch (error) {
                if (!(error instanceof URIError)) throw error;
            }
        }

        return '';
    }

    function getBuffMarketName(goodsId) {
        const selector = `[data-goodsid="${goodsId}"][data-goods-market-hash-name]`;
        const item = document.querySelector(selector);
        if (item) return item.dataset.goodsMarketHashName.trim();

        // When the buy-order list has not rendered, its template still carries the current item name.
        const source = document.getElementById('buying_list_pat');
        if (!source) return '';

        const template = document.createElement('template');
        template.innerHTML = source.textContent;
        const name = template.content.querySelector(selector)?.dataset.goodsMarketHashName.trim();
        return name && !name.includes('<%') ? name : '';
    }

    function getWikiTitle(englishName) {
        // BUFF groups Steam quality variants together. Gold and Crimson use separate groups.
        const baseName = englishName.replace(/^(?:Inscribed|Autographed|Corrupted|Ascendant)\s+/i, '');
        if (baseName === englishName) return englishName;

        const variants = document.querySelectorAll('#relative-goods .scope-btns a[data-goodsid]:not([data-is_change])');
        const hasNormalVariant = Array.from(variants).some((link) =>
            /^(?:普通|普通品质|标准|Normal|Standard)(?:\s|$)/i.test(link.textContent.trim()),
        );
        return hasNormalVariant ? baseName : englishName;
    }

    function createWikiLink(url, label) {
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'c_Blue2';
        link.style.textDecoration = 'underline';
        link.textContent = label;
        return link;
    }

    const goodsId = location.pathname.match(/^\/goods\/(\d+)\/?$/)?.[1];
    const detail = document.querySelector('.detail-header .detail-cont');
    const heading = detail?.querySelector('h1');
    if (!goodsId || !heading || document.getElementById(rowId)) return;

    const steamName = getSteamMarketName(detail);
    if (!steamName && !document.body.classList.contains('dota2')) return;

    const englishName = steamName || getBuffMarketName(goodsId);
    const wikiTitle = englishName ? getWikiTitle(englishName) : '';
    const query = wikiTitle || document.querySelector('span.cru-goods')?.textContent.trim();
    if (!query) return;

    const row = document.createElement('p');
    row.id = rowId;
    row.style.margin = '4px 0 8px';

    if (knownArticleTitles.has(wikiTitle)) {
        const articleUrl = wiki + encodeURIComponent(wikiTitle.replace(/\s+/g, '_'));
        row.append(createWikiLink(articleUrl, `${englishName} ↗ Liquipedia`));
    } else {
        const searchUrl = new URL(`${wiki}Special:Search`);
        searchUrl.searchParams.set('search', query);
        searchUrl.searchParams.set('go', 'Go');
        const label = englishName ? `${englishName} ↗ 在 Liquipedia 搜索` : '在 Liquipedia 搜索';
        row.append(createWikiLink(searchUrl.href, label));
    }

    heading.after(row);
})();
