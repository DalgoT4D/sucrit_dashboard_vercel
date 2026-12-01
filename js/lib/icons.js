/* Sidebar and UI icons (svg helper). */
/* ===================== icons ===================== */
const IC={
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 cloud:'<path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 10.5 3.5 3.5 0 0 0 7 18Z"/>',
 co2:'<circle cx="12" cy="12" r="9"/><text x="12" y="15.5" font-size="8" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">CO₂</text>',
 tree:'<path d="M12 2 5 11h4l-3 5h5v5h2v-5h5l-3-5h4Z"/>',
 bolt:'<path d="M13 2 4 14h6l-1 8 9-12h-6Z"/>',
 plug:'<path d="M9 2v6M15 2v6M7 8h10v3a5 5 0 0 1-10 0ZM12 16v6"/>',
 batt:'<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 10v4"/><rect x="5" y="9" width="7" height="6" fill="currentColor" stroke="none"/>',
 scale:'<path d="M12 3v18M6 7h12M6 7 3 14h6ZM18 7l-3 7h6ZM5 21h14"/>',
 car:'<path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11M4 11h16v5H4ZM7 16v2M17 16v2"/><circle cx="7.5" cy="13.5" r="1" fill="currentColor" stroke="none"/><circle cx="16.5" cy="13.5" r="1" fill="currentColor" stroke="none"/>',
 bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 4v7M16 4v7M7 20v-3M17 20v-3"/>',
 flag:'<path d="M5 22V3M5 4h12l-2 4 2 4H5"/>',
 coin:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6"/>',
 bank:'<path d="M3 10 12 4l9 6M4 10v8M20 10v8M8 10v8M16 10v8M3 21h18"/>',
 doc:'<path d="M6 2h8l4 4v16H6Z"/><path d="M14 2v4h4M9 13h6M9 17h6"/>',
 stack:'<path d="M12 3 2 8l10 5 10-5ZM2 13l10 5 10-5M2 18l10 5 10-5"/>',
 share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8 15.8 7.2M8.2 13.2l7.6 3.6"/>',
 scooter:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M9 17h6M15 17l-2.5-8H10M12.5 9H17l1 8"/>',
 rickshaw:'<circle cx="6.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/><path d="M3 18V8a2 2 0 0 1 2-2h9l3 5h3v7M8.5 18h7M10 6v5h7"/>',
 truck:'<path d="M2 6h11v10H2zM13 9h4l4 4v3h-8"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
 chev:'<path d="M9 6l6 6-6 6"/>',
 back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 dl:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
 leaf:'<path d="M4 20C4 10 12 4 20 4c0 10-8 16-16 16Z" fill="#06281d" stroke="#06281d"/><path d="M4 20C8 14 13 10 18 8" stroke="#8ff0c6" stroke-width="1.6" fill="none"/>'
};
const svg=(p,cls="")=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${IC[p]||""}</svg>`;
