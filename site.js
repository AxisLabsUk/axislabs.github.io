(function(){var r=document.documentElement,b=document.getElementById('theme');
var sun='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
var moon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
function paint(){var d=r.getAttribute('data-theme')==='dark';b.innerHTML=(d?sun+'<span>Light</span>':moon+'<span>Dark</span>');b.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')}
b.hidden=false;b.addEventListener('click',function(){var n=r.getAttribute('data-theme')==='dark'?'light':'dark';r.setAttribute('data-theme',n);try{localStorage.setItem('axis-theme',n)}catch(e){}paint()});paint()})();
