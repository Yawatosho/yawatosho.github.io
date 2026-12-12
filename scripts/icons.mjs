const paths = {
  play:'<path fill="currentColor" stroke="none" d="M5 4q0-3 2.6-1.5l13 8q2.3 1.5 0 3l-13 8Q5 23 5 20Z"/>',
  film:'<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
  heart:'<path d="M12 21S2 15 2 8.8C2 3 9 1 12 6c3-5 10-3 10 2.8C22 15 12 21 12 21Z"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.3"/><path d="m16 16 5 5"/>',
  dice:'<g transform="rotate(-14 12 12)"><rect width="18" height="18" x="3" y="3" rx="4"/><path stroke-width="3" d="M8 8h.01M16 16h.01M12 12h.01M16 8h.01M8 16h.01"/></g>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M9 15l2 2 4-4"/>',
  right:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
  left:'<path d="M4 12h16M11 5l-7 7 7 7"/>',
  next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>',
  up:'<path d="M6 18 18 6M6 6h12v12"/>',down:'<path d="m5 9 7 7 7-7"/>',
  menu:'<path d="M2 6h20M2 12h20M2 18h20"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',
  share:'<circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 10 6-3M9 14l6 3"/>',
  bolt:'<path fill="currentColor" stroke="none" d="M11 1H22L13 10H20L3 24l6-11H2Z"/>',
  pad:'<path d="M8 6h8c3 0 4 2 5 6l1 5c0 3-3 4-5 2l-3-3h-4l-3 3c-2 2-5 1-5-2l1-5c1-4 2-6 5-6Z"/><path d="M6 11h4M8 9v4M15 12h.1M18 10h.1"/>',
}
export const icons='<svg aria-hidden="true" style="display:none">'+Object.entries(paths).map(([id,path])=>'<symbol id="i-'+id+'" viewBox="0 0 24 24">'+path+'</symbol>').join('')+'</svg>'
export const icon=name=>'<svg class="icon" aria-hidden="true"><use href="#i-'+name+'"/></svg>'
