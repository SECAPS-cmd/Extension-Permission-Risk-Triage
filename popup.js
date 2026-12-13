
"use strict";

document
  .getElementById("launch")
  .addEventListener("click", function () {

    const toolUrl = chrome.runtime.getURL(
      "Extension Permission Risk Triage.html"
    );

    chrome.tabs.create({
      url: toolUrl
    });

    window.close();
  });
