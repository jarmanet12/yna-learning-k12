\
window.ynaTTS = (function(){
  function speak(text){ if('speechSynthesis' in window){ var u = new SpeechSynthesisUtterance(text); speechSynthesis.speak(u);} else alert('TTS not supported in this browser'); }
  return { speak };
})();