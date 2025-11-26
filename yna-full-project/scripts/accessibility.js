(function(){
  function toggleClass(c){ document.documentElement.classList.toggle(c); localStorage.setItem('yna_'+c, document.documentElement.classList.contains(c)); }
  // apply stored prefs
  ['high-contrast','large-text','dyslexia-bg','hide-distractions'].forEach(c=>{
    const val = localStorage.getItem('yna_'+c);
    if(val==='true') document.documentElement.classList.add(c);
  });
  window.ynaAccessibility = { toggleHighContrast:()=>toggleClass('high-contrast'), toggleLargeText:()=>toggleClass('large-text'), toggleDyslexiaBg:()=>toggleClass('dyslexia-bg'), toggleHideDistractions:()=>toggleClass('hide-distractions') };
})();