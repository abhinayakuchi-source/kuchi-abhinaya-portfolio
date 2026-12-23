// Consent-controlled, owner-only GA4 analytics. No form contents are collected.
(function () {
  'use strict';
  const id = String(window.PORTFOLIO_GA_MEASUREMENT_ID || '').trim().toUpperCase();
  const configured = /^G-[A-Z0-9]{5,}$/.test(id);
  const key = 'abhinaya-analytics-consent-v1';
  let preference = null, started = false, pageViewSent = false;
  try { preference = localStorage.getItem(key); } catch {}
  const allowedEvents = new Set(['resume_download','project_link_click','blog_article_open','lab_csv_download']);
  function cleanLocation(value) {
    try {
      const url = new URL(value);
      if (!['https:','http:'].includes(url.protocol)) return '';
      return url.origin + url.pathname;
    } catch { return ''; }
  }
  // Only load Google's script after the visitor actively allows analytics.
  function start() {
    if (!configured || preference !== 'allow' || !/^https?:$/.test(location.protocol)) return false;
    if (!started) {
      window['ga-disable-'+id] = false;
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
      window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      window.gtag('js',new Date());
      window.gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:cleanLocation(location.href)});
      const script=document.createElement('script');script.async=true;
      script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);
      document.head.appendChild(script);
      started = true;
    } else {
      window['ga-disable-'+id] = false;
      window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    }
    if (!pageViewSent) {
      window.gtag('event','page_view',{page_title:document.title,page_location:cleanLocation(location.href),page_referrer:cleanLocation(document.referrer)});
      pageViewSent=true;
    }
    return true;
  }
  function track(name) {
    if (!allowedEvents.has(name) || !configured || preference !== 'allow' || !started) return;
    window.gtag('event',name,{page_location:cleanLocation(location.href)});
  }
  function save(choice) {
    preference=choice;
    try { localStorage.setItem(key,choice); } catch {}
    if (choice==='allow') start();
    else if (configured) {
      window['ga-disable-'+id]=true;
      if (started) window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    }
    document.getElementById('analytics-preferences')?.remove();
  }
  function panel() {
    if (document.getElementById('analytics-preferences')) return;
    const box=document.createElement('aside');
    box.id='analytics-preferences';box.className='analytics-preferences card';box.setAttribute('aria-label','Analytics preferences');
    const title=document.createElement('h2');title.textContent='Privacy & analytics';
    const body=document.createElement('p');body.textContent=configured
      ? 'With your permission, Google Analytics measures page visits and selected interactions to help improve this portfolio. Analytics is optional; your contact messages and assistant questions are not sent as analytics events.'
      : 'Visitor analytics is currently disabled. The owner has not configured a Google Analytics measurement ID.';
    const actions=document.createElement('div');actions.className='analytics-actions';
    function button(label, className, fn){const b=document.createElement('button');b.type='button';b.className=className;b.textContent=label;b.addEventListener('click',fn);actions.append(b);return b;}
    if(configured){
      if (preference) {const p=document.createElement('p');p.className='analytics-current';p.textContent='Current choice: '+(preference==='allow'?'Allowed':'Declined');box.append(title,body,p)}
      else box.append(title,body);
      button('Allow analytics','button primary',()=>save('allow'));
      button('Decline','lab-secondary',()=>save('decline'));
      const link=document.createElement('a');link.href='https://policies.google.com/privacy';link.target='_blank';link.rel='noopener noreferrer';link.textContent='Google privacy policy';link.className='analytics-policy';box.append(actions,link);
    }else{
      box.append(title,body);
      button('Close','lab-secondary',()=>box.remove());box.append(actions);
    }
    document.body.appendChild(box);
  }
  document.addEventListener('click',e=>{
    const settings=e.target.closest('[data-privacy-settings]');
    if (settings){ e.preventDefault(); panel(); return;}
    const a=e.target.closest('a');
    if(!a)return;
    const specified=a.getAttribute('data-analytics-event');
    if(specified && allowedEvents.has(specified)) return track(specified);
    const href=a.getAttribute('href')||'';
    if (href.endsWith('Abhinaya-Kuchi-Resume.pdf')) return track('resume_download');
    if (/^(?:\.\.\/)?blog\/[a-z-]+\.html$/.test(href) || (location.pathname.includes('/blog/') && /^[a-z-]+\.html$/.test(href))) return track('blog_article_open');
    if(a.closest('#projects, .detailBody, #training') && /^https?:/.test(href)) return track('project_link_click');
  });
  window.portfolioAnalyticsTrack=track;
  if(configured && preference==='allow')start();
  else if(configured && preference!=='decline')panel();
})();
