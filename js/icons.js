/* KOREAN MASTER — inline SVG icon set (no emoji in UI chrome, so no tofu boxes on devices without an emoji font). */
window.I = (function () {
  const P = {
    speaker: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18 6a8.5 8.5 0 0 1 0 12"/>',
    repeat: '<path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
    mic: '<rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v4"/><path d="M8 22h8"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/>',
    book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22.5z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20"/>',
    link: '<path d="M10 13.5a4 4 0 0 0 5.7 0l2.6-2.6a4 4 0 1 0-5.7-5.7l-1 1"/><path d="M14 10.5a4 4 0 0 0-5.7 0l-2.6 2.6a4 4 0 1 0 5.7 5.7l1-1"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/>',
    pencil: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14.5 5.5l3 3"/>',
    headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13" width="4.5" height="7" rx="2"/><rect x="17" y="13" width="4.5" height="7" rx="2"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H5a3 3 0 0 0 3 3"/><path d="M16 5h3a3 3 0 0 1-3 3"/><path d="M12 13v4"/><path d="M8.5 21h7l-1-4h-5z"/>',
    glyph: '<rect x="3.5" y="3.5" width="8" height="8" rx="1.5"/><path d="M16 3.5v8M20.5 3.5v8"/><rect x="3.5" y="15" width="17" height="5.5" rx="1.5"/>',
    gamepad: '<rect x="2.5" y="7" width="19" height="10" rx="5"/><path d="M7 10v4M5 12h4"/><circle cx="16.5" cy="10.5" r="1.1"/><circle cx="18.5" cy="13.5" r="1.1"/>',
    chart: '<path d="M4 20V4"/><path d="M4 20h16"/><rect x="7" y="12" width="3" height="5"/><rect x="12" y="8" width="3" height="9"/><rect x="17" y="5" width="3" height="12"/>',
    play: '<path d="M7 4l13 8-13 8z"/>',
    next: '<path d="M14 6l6 6-6 6"/><path d="M4 12h16"/>',
    back: '<path d="M10 6l-6 6 6 6"/><path d="M20 12H4"/>',
    sliders: '<path d="M4 7h10M18 7h2"/><circle cx="16" cy="7" r="2"/><path d="M4 17h6M14 17h6"/><circle cx="12" cy="17" r="2"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6"/>',
    lock: '<rect x="4.5" y="10" width="15" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4.5h6V7"/><path d="M6.5 7l1 13h9l1-13"/>',
    check: '<path d="M4 12.5l5 5L20 6.5"/>',
    image: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="8.5" cy="10" r="1.6"/><path d="M4 17l5-4.5 4 3.5 3-2.5 4 3.5"/>',
    child: '<circle cx="12" cy="7" r="3.4"/><path d="M6 21c0-3.3 2.7-6 6-6s6 2.7 6 6"/>',
    backpack: '<rect x="5" y="8" width="14" height="12" rx="3"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M9 14h6"/>',
    briefcase: '<rect x="3" y="7.5" width="18" height="12" rx="2"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5"/>',
    leaf: '<path d="M20 4C10 4 4 9 4 16v4"/><path d="M20 4c0 9-5 13-12 13"/>',
    wave: '<path d="M7 10.5V8a1.6 1.6 0 1 1 3.2 0v3"/><path d="M10.2 11V6.5a1.6 1.6 0 1 1 3.2 0V11"/><path d="M13.4 11V7.5a1.6 1.6 0 1 1 3.2 0v6.2a6 6 0 0 1-6 6h-.4a5.6 5.6 0 0 1-5.2-3.6L3.4 12a1.7 1.7 0 0 1 3-1.6l1 2"/>',
    numbers: '<path d="M6 4h12"/><path d="M9 4l-2 8"/><path d="M15 4l-2 8"/><path d="M4 12h12"/><path d="M14 20l3-8 3 8"/><path d="M15 17h4"/>',
    family: '<circle cx="8" cy="8" r="2.6"/><circle cx="16" cy="8" r="2.6"/><path d="M3.5 19c0-2.5 2-4.5 4.5-4.5s4.5 2 4.5 4.5"/><path d="M11.5 19c0-2.5 2-4.5 4.5-4.5s4.5 2 4.5 4.5"/>',
    food: '<path d="M6 3v8a2.5 2.5 0 0 0 5 0V3"/><path d="M8.5 11v10"/><path d="M17 3c-1.7 1-2.5 2.6-2.5 5s.8 3 2.5 3v10"/>',
    travel: '<path d="M2 15l20-6-4 9-4-1.5-3 3-.5-4z"/>',
    flame: '<path d="M12 2.5c3.5 4 6 6.6 6 10.2A6 6 0 0 1 6 12.7c0-2.2 1-3.6 2.5-5 .3 1.4 1 2.2 2 2.6-.4-2.6.3-5.2 1.5-7.8z"/>',
    warn: '<path d="M12 3.5 22 20H2z"/><path d="M12 9v5"/><path d="M12 17.2v.2"/>',
    puzzle: '<path d="M9 4a2 2 0 0 1 4 0h3v3a2 2 0 1 1 0 4v3h-3a2 2 0 1 1-4 0H6v-3a2 2 0 1 1 0-4V4z"/>'
  };
  return function I(name, size) {
    const s = size || 20;
    const d = P[name] || P.glyph;
    return '<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-0.18em">'+d+'</svg>';
  };
})();
