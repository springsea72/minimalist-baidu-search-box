// ==UserScript==
// @name         极简百度搜索框
// @namespace    https://github.com/springsea72/minimalist-baidu-search-box.git
// @version      1.2
// @description  简化百度首页搜索框
// @author       springsea
// @match        https://www.baidu.com/*
// @match        https://www.baidu.com/s*
// @grant        GM_addStyle
// @license      GPL-3.0
// ==/UserScript==

(function () {
  'use strict';

  // 百度可能在同一文档里切换首页和搜索结果。
  function syncHome() {
    const home = location.pathname === '/' || location.pathname === '/index.html';
    document.documentElement.classList.toggle('tm-bd-home', home);
  }
  syncHome();
  window.navigation?.addEventListener('currententrychange', syncHome);
  window.addEventListener('popstate', syncHome);
  window.addEventListener('pageshow', syncHome);

  // 新版和旧版共用布局。用 CSS 适配动态重绘，保留原生事件和联想面板。
  const main = '.tm-bd-home :is(#ci-main, #chat-input-main)';
  GM_addStyle(`
    /* #s_wrap 同时承载热搜和资讯。只隐藏文心推荐条，保留百度原生的模块开关和布局。 */
    .tm-bd-home #s_wrap > .panel-list[data-capability-group],
    .tm-bd-home :is(#bottom_layer, #s_side_wrapper, #s_popup_advert,
                     #ftCon, #chat-input-extension, #ci-tools),
    .tm-bd-home .home-index-middle #s_tab,
    ${main} :is(#ci-left-tool, #ci-right-tool, #left-tool, #right-tool,
                #voice-input-wrapper, .tools-clear-icon, .tools-placeholder-wrapper,
                .ci-tool-placeholder, .more-dropdown-container) {
      display: none !important;
    }

    ${main} #chat-textarea::placeholder,
    .tm-bd-home #kw::placeholder {
      opacity: 0 !important;
    }

    ${main} {
      height: auto !important;
      padding-bottom: 0 !important;
    }

    /* 工具栏与输入区并排，联想面板独占下方空间。 */
    ${main} :is(.ci-container, .chat-input-container) {
      display: flex !important;
      flex-direction: row !important;
      align-items: center !important;
      padding: 4px 5px 4px 17px !important;
    }
    ${main} .ci-file-input-wrapper,
    ${main} .chat-input-container > :has(#chat-textarea) {
      flex: 1 1 auto !important;
      min-width: 0 !important;
    }
    ${main} #chat-textarea {
      box-sizing: border-box !important;
      white-space: nowrap !important;
      max-height: 28px !important;
      overflow: hidden !important;
    }
    ${main} :is(.ci-tool, .chat-input-tool) {
      position: static !important;
      display: flex !important;
      align-items: center !important;
      flex: none !important;
      width: auto !important;
      margin: 0 0 0 auto !important;
      padding: 0 0 0 8px !important;
      transform: none !important;
    }
    ${main} .right-tools-wrapper {
      padding: 0 !important;
      margin: 0 !important;
      background: transparent !important;
    }
    ${main} :is(#ci-submit-button, #chat-submit-button) {
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      box-sizing: border-box !important;
      height: 38px !important;
      width: 108px !important;
      padding: 0 !important;
      border: none !important;
      border-radius: 13px !important;
      font-size: 17px !important;
      font-weight: 500 !important;
    }
  `);
})();
