(() => {
  'use strict';
  // The desktop composition and the phone sheet use the same headings, art and actions.
  const phone = window.matchMedia('(max-width: 767px)');
  const placements = [];
  function placeOnPhone(element, parent) {
    if (!element || !parent) return;
    const home = document.createComment('room composition');
    element.before(home);
    placements.push({element, parent, home});
  }
  const opening = document.querySelector('.v-sheet-opening');
  if (opening) {
    placeOnPhone(document.getElementById('v-title'), opening);
    placeOnPhone(document.querySelector('.v-lede'), opening);
  }
  if (document.body.classList.contains('room-creative')) {
    placeOnPhone(document.getElementById('next'), document.getElementById('creative-story'));
  }
  function arrange() {
    for (const {element, parent, home} of placements) {
      if (phone.matches) parent.append(element);
      else home.after(element);
    }
  }
  arrange();
  phone.addEventListener('change', arrange);
})();
