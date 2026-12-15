/**
 * Vercel Web Analytics Initialization
 * This file initializes Vercel Web Analytics for the car rental application
 */

// Initialize the analytics queue
(function() {
  if (window.va) return;
  window.va = function() {
    (window.vaq = window.vaq || []).push(arguments);
  };
})();

// Inject the analytics script
(function() {
  var script = document.createElement('script');
  script.defer = true;
  script.src = '/_vercel/insights/script.js';
  document.head.appendChild(script);
})();
