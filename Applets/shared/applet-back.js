/* Applet back link: return to the page the applet was opened from.

   Every applet's banner has a "← All Applets" link to ../../../browse.html#/applets, built into its
   own compiled React bundle. When the site opens an applet from a course page (a section page, or a
   course's Applets page), it adds ?from=<page path>&fromLabel=<label> to the applet's URL — see
   appletHref() in js/app.js. This script rewrites that one link to point back there instead
   ("← Section 5.1"), so a student who came in from a section isn't dropped on All Applets.

   It runs outside React: it waits for the link to appear (the bundle renders after this file loads)
   and patches its href and text. React leaves the patched link alone, since its own idea of the link
   never changes. With no ?from=, nothing happens and the link stays "All Applets". */
(function () {
  var params = new URLSearchParams(window.location.search);
  var from = params.get('from');
  var label = params.get('fromLabel');
  // Only a path inside the site's own browse.html routes, never an outside URL.
  if (!from || !label || !/^\/[A-Za-z0-9\/._-]*$/.test(from)) return;
  label = label.slice(0, 60);

  function patch() {
    var links = document.querySelectorAll('a[href$="browse.html#/applets"]');
    for (var k = 0; k < links.length; k++) {
      var a = links[k];
      a.setAttribute('href', a.getAttribute('href').replace(/#\/applets$/, '#' + from));
      a.textContent = '← ' + label;
      a.title = 'Back to ' + label;
    }
  }
  function start() {
    patch();
    // Tab switches can re-mount an applet's banner; patch any fresh copy of the link too.
    new MutationObserver(patch).observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
