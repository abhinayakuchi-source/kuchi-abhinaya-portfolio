(function(){
  let light=false;
  try { light=localStorage.getItem('abhinaya-theme')==='light'; } catch {}
  const button=document.getElementById('article-theme');
  function sync(){
    document.documentElement.dataset.theme=light?'light':'dark';
    button.textContent=light?'☾':'☀';
    button.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');
    button.setAttribute('aria-pressed',String(light));
    try{localStorage.setItem('abhinaya-theme',light?'light':'dark')}catch{}
  }
  sync();button.addEventListener('click',()=>{light=!light;sync()});
  for(const pre of document.querySelectorAll('.article-content pre')){
    const copy=document.createElement('button');copy.type='button';copy.className='copy-code';copy.textContent='Copy code';
    const content=pre.querySelector('code').textContent;
    copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(content);copy.textContent='Copied';setTimeout(()=>copy.textContent='Copy code',1400)}catch{copy.textContent='Select code to copy'}});
    pre.before(copy);
  }
})();
