/* New portfolio features. No backend, API key or third-party JS library required. */
(function () {
  'use strict';
  // Deliberately synthetic, deterministic data for the interactive analytics demonstration.
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const regions = ['North', 'South', 'East', 'West'];
  const categories = ['Grocery', 'Snacks', 'Beverages', 'Personal care'];
  const sampleSales = months.flatMap((month, m) => regions.flatMap((region, r) =>
    categories.map((category, c) => {
      const orders = 15 + ((m * 19 + r * 11 + c * 17) % 55) + m * 4;
      const sales = orders * (150 + c * 65 + r * 18 + m * 9);
      return { month, region, category, orders, sales };
    })));
  const currency = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
  const formatNumber = n => new Intl.NumberFormat('en-IN').format(n);
  const sum = (rows, key) => rows.reduce((total, row) => total + row[key], 0);
  function summarize(region = 'All', category = 'All') {
    const rows = sampleSales.filter(row =>
      (region === 'All' || row.region === region) &&
      (category === 'All' || row.category === category));
    const revenue = sum(rows, 'sales'), orders = sum(rows, 'orders');
    const byMonth = months.map(label => ({ label, value: sum(rows.filter(row => row.month === label), 'sales') }));
    const byCategory = categories.filter(c => category === 'All' || category === c).map(label =>
      ({ label, value: sum(rows.filter(row => row.category === label), 'sales') })).sort((a, b) => b.value - a.value);
    return { rows, revenue, orders, average: orders ? revenue / orders : 0, byMonth, byCategory };
  }
  const toCSV = rows => ['Month,Region,Category,Orders,Sales_INR', ...rows.map(r => [r.month,r.region,r.category,r.orders,r.sales].join(','))].join('\r\n');
  const normalize = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const projectKeys = ['blinkit','student performance','placement','carbon','taskflow','meditrack','fintrack','smartcart','calculator','snake','retail'];
  function answer(question, projects) {
    const q = normalize(question);
    if (!q) return { text: 'Ask me about skills, projects, education, availability or rÃ©sumÃ©.' };
    const aliases = [['blinkit','grocery sales'],['student performance','student marks','student analytics'],['placement','placetrack'],['carbon','carbontrack','emissions'],['taskflow','task management'],['meditrack','medicine','medical reminder'],['fintrack','finance tracker'],['smartcart','kartly','storefront'],['calculator'],['snake','pygame'],['retail','e commerce intelligence']];
    const index = aliases.findIndex(list => list.some(key => q.includes(key)));
    if (index >= 0) {
      const p = projects.find(p => normalize(p.title).includes(projectKeys[index]));
      if (p) return { text: p.title + ': ' + p.description + ' Technologies: ' + p.tech.join(', ') + '. ' + p.contribution, href: p.url, link: 'View project repository' };
    }
    if (/resume|cv|curriculum/.test(q)) return { text: 'Download Abhinayaâ€™s latest rÃ©sumÃ©, including education, analytics skills and selected projects.', href: 'Abhinayaresume1.pdf', link: 'Download rÃ©sumÃ©', download: true };
    if (/training|experience|she builds|team everest|internpe|virtualworkslab/.test(q)) return {text:'Abhinaya has shared Data Analytics experience at VirtualWorksLab, a Python programming project for InternPe and Team Everestâ€™s She Builds project-based training, including the MediTrack capstone.',href:'#training',link:'Training and experience'};
    if (/intern|hire|job|available|availability|opportunit/.test(q)) return { text: 'Abhinaya is seeking opportunities to apply her skills in data analytics, data science and AI. Use the contact form to discuss internships or relevant roles.', href:'#contact',link:'Get in touch' };
    if (/skill|technolog|python|sql|power bi|excel|machine learning|tools/.test(q)) return { text: 'Core analytics skills include Python, SQL, Power BI, DAX, Power Query, Excel, data cleaning, preprocessing and exploratory analysis. She also works with PostgreSQL, MongoDB, Git and web development, and is building knowledge of ML and generative AI.',href:'#skills',link:'Explore skills' };
    if (/educat|degree|college|graduat|student|b tech/.test(q)) return { text: 'Abhinaya is pursuing B.Tech in Artificial Intelligence and Data Science at Prathyusha Engineering College (2024â€“2028).',href:'#education',link:'Education' };
    if (/goal|passion|innovat|aspir|career/.test(q)) return { text: 'Her goal is to grow as a data analyst and AI professional, developing practical solutions and communicating meaningful insights. She is passionate about analytics, dashboards and intelligent systems.',href:'#vision',link:'Vision and aspirations' };
    if (/certif|achievement|award/.test(q)) return {text:'The portfolio includes NPTEL Python for Data Science, Excel analytics, Oracle Cloud Foundations, other certificates and achievements.',href:'#certifications',link:'View certifications'};
    if (/learn|roadmap|rag|genai|mlops/.test(q)) return {text:'Learning priorities include advanced Python, SQL, Power BI, machine learning, generative AI, RAG, MLOps and big data. These are learning goals, with progress tracked through practice.',href:'#learning',link:'Learning roadmap'};
    if (/github|linkedin|contact|email/.test(q)) return {text:'Reach Abhinaya at abhinayakuchi@gmail.com or use the contact form. Her GitHub profile is abhinayakuchi-source.',href:'#contact',link:'Contact'};
    if (/blog|article|writing/.test(q)) return {text:'The technical blog includes practical articles about the Blinkit dashboard, Python data cleaning, SQL for analytics, RAG and the MediTrack capstone.',href:'#blog',link:'Read the technical blog'};
    if (/project|portfolio|built|work/.test(q)) return {text:'Explore '+projects.length+' projects, including '+projects.map(p=>p.title).join(', ')+'.',href:'#projects',link:'All projects'};
    return { text: 'I can answer questions about the information in this portfolio. Try â€œskillsâ€, â€œMediTrackâ€, â€œretail projectâ€, â€œinternshipâ€, â€œeducationâ€ or â€œrÃ©sumÃ©â€.' };
  }

  window.PortfolioData = { sampleSales, summarize, toCSV, answer };
  window.createPortfolioExtras = function (React, projects) {
    const h = React.createElement;
    const section = (id, title, accent, inner) => h('section',{id,className:'section extra-section'},
      h('div',{className:'wrap'},h('h2',{className:'heading'},title+' ',h('em',null,accent)),inner));
    const tag = (text) => h('span',{className:'extra-tag',key:text},text);
    function Vision() {
      const cards = [
        ['01','My Goal','Grow into a skilled Data Analyst and AI professional who turns complex data into actionable insights and supports meaningful business decisions.','Career direction'],
        ['02','My Innovation','Explore data analytics, machine learning and emerging technologies to create practical, scalable solutions for real-world challenges.','Problem solving'],
        ['03','My Passion','Discover hidden patterns in data, build interactive dashboards and continuously develop my skills in Artificial Intelligence and Data Science.','Continuous learning']
      ];
      return section('vision','Vision &','Aspirations',h('div',{className:'values-grid'},cards.map(([n,title,body,label])=>
        h('article',{className:'card vision-card',key:title},h('span',{className:'domain'},label),h('h3',null,title),h('p',null,body)))));
    }
    function Learning() {
      const tracks = [
        ['Analytics foundations','Advanced Python & SQL','Complex queries, window functions, Pandas and practical data preparation.',['Python','SQL','Pandas']],
        ['Business intelligence','Power BI & DAX','Data models, DAX measures, Power Query and dashboard storytelling.',['Power BI','DAX','Power Query']],
        ['Machine learning','Applied ML & evaluation','Feature engineering, model selection, validation and interpretable results.',['Scikit-learn','Statistics']],
        ['Intelligent systems','Generative AI & RAG','Embeddings, document retrieval, evaluation and grounded answers.',['GenAI','RAG']],
        ['Engineering','Big Data & MLOps','Distributed data processing, model deployment and monitoring fundamentals.',['Spark','MLOps']]
      ];
      return section('learning','Learning','Roadmap',h(React.Fragment,null,h('p',{className:'extra-intro'},'Areas I want to deepen through hands-on projects, structured practice and continuous learning.'),h('div',{className:'roadmap-grid'},tracks.map(([label,title,body,tags],i)=>h('article',{className:'card roadmap-card',key:title},h('div',{className:'step-dot','aria-hidden':true},String(i+1).padStart(2,'0')),h('span',{className:'domain'},label),h('h3',null,title),h('p',null,body),h('div',{className:'extra-tags'},tags.map(tag)))))));
    }
    function TrainingExperience() {
      return h('div',{className:'experience-grid'},
        h('article',{className:'card experience-card'},
          h('span',{className:'domain'},'Data Analytics experience'),
          h('h3',null,'VirtualWorksLab'),
          h('p',null,'Data Analytics experience listed as part of my learning and professional development.')),
        h('article',{className:'card experience-card'},
          h('span',{className:'domain'},'Python programming'),
          h('h3',null,'InternPe'),
          h('p',null,'Implemented a keyboard-controlled Snake Game using Python and Pygame, practicing event handling, scoring and game-state updates.'),
          h('a',{className:'experience-link',href:'https://github.com/abhinayakuchi-source/Snake-Game-Project',target:'_blank',rel:'noopener noreferrer'},'View Python project')));
    }
    function Bars({ data, label, monthly }) {
      const max = Math.max(1,...data.map(d=>d.value));
      return h('div',{className:'lab-chart',role:'group','aria-label':label},
        h('h3',null,label),h('div',{className:monthly?'month-bars':'category-bars'},data.map(d=>h('div',{className:'lab-bar-row',key:d.label},
          h('span',{className:'lab-bar-label'},d.label),h('div',{className:'lab-track','aria-hidden':true},h('div',{className:'lab-fill',style:{width:(100*d.value/max).toFixed(2)+'%'}})),h('strong',null,currency(d.value))))));
    }
    function AnalyticsLab() {
      const [region,setRegion] = React.useState('All'), [category,setCategory]=React.useState('All');
      const report = summarize(region,category);
      const peak = report.byMonth.reduce((best,item)=>item.value>best.value?item:best,report.byMonth[0]);
      const top = report.byCategory[0];
      function exportCsv() {
        window.portfolioAnalyticsTrack?.("lab_csv_download");
        const url = URL.createObjectURL(new Blob([toCSV(report.rows)],{type:'text/csv;charset=utf-8'}));
        const a=document.createElement('a'); a.href=url; a.download='abhinaya-analytics-lab.csv'; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
      }
      const select = (label,value,set,list) => h('label',{className:'lab-filter'},label,h('select',{value,onChange:e=>set(e.target.value)},['All',...list].map(o=>h('option',{key:o,value:o},o==='All'?'All '+label.toLowerCase()+'s':o))));
      return section('lab','Interactive','Analytics Lab',h(React.Fragment,null,
        h('p',{className:'extra-intro'},'Explore a sample retail dataset to see how filters change KPIs, trends and category performance. This demonstration uses synthetic data and is separate from my original project dashboards.'),
        h('div',{className:'card lab-card'},
          h('div',{className:'lab-top'},h('div',null,h('span',{className:'domain'},'Retail performance Â· Janâ€“Jun'),h('h3',null,'Sales overview')),h('span',{className:'extra-tag'},'Sample dataset')),
          h('div',{className:'lab-controls'},select('Region',region,setRegion,regions),select('Category',category,setCategory,categories),
            h('button',{className:'lab-secondary',onClick:()=>{setRegion('All');setCategory('All')}},'Reset filters'),
            h('button',{className:'button primary lab-download',onClick:exportCsv},'Download CSV')),
          h('div',{className:'lab-kpis','aria-live':'polite'},[['Total sales',currency(report.revenue)],['Total orders',formatNumber(report.orders)],['Average order value',currency(report.average)],['Filtered records',String(report.rows.length)]].map(([label,value])=>h('div',{className:'lab-kpi',key:label},h('span',null,label),h('strong',null,value)))),
          h('div',{className:'lab-charts'},h(Bars,{data:report.byMonth,label:'Sales by month',monthly:true}),h(Bars,{data:report.byCategory,label:'Sales by category'})),
          h('div',{className:'lab-insight','aria-live':'polite'},h('strong',null,'Insights from the selected data'),h('p',null,peak.label+' has the highest monthly sales ('+currency(peak.value)+'). '+top.label+' contributes '+(top.value/report.revenue*100).toFixed(1)+'% of sales.')),
          h('details',{className:'lab-table'},h('summary',null,'View filtered data ('+report.rows.length+' records)'),h('div',{className:'lab-table-scroll'},h('table',null,h('thead',null,h('tr',null,['Month','Region','Category','Orders','Sales'].map(col=>h('th',{key:col,scope:'col'},col)))),h('tbody',null,report.rows.map(r=>h('tr',{key:r.month+r.region+r.category},[r.month,r.region,r.category,formatNumber(r.orders),currency(r.sales)].map((value,i)=>h('td',{key:i},value)))))))))));
    }
    function ThemeToggle() {
      const [light,setLight]=React.useState(()=>{try{return localStorage.getItem('abhinaya-theme')==='light'}catch{return false}});
      React.useEffect(()=>{document.documentElement.dataset.theme=light?'light':'dark';try{localStorage.setItem('abhinaya-theme',light?'light':'dark')}catch{}},[light]);
      return h('button',{type:'button',className:'theme-toggle',title:light?'Switch to dark mode':'Switch to light mode','aria-label':light?'Switch to dark mode':'Switch to light mode','aria-pressed':light,onClick:()=>setLight(v=>!v)},h('span',{'aria-hidden':true},light?'â˜¾':'â˜€'));
    }
    function Assistant() {
      const [open,setOpen]=React.useState(false),[input,setInput]=React.useState('');
      const [messages,setMessages]=React.useState([{role:'assistant',text:'Hi! Explore Abhinayaâ€™s projects, skills, rÃ©sumÃ© and goals. What would you like to know?'}]);
      const field=React.useRef(null), toggle=React.useRef(null), log=React.useRef(null);
      const suggestions=['Technical skills','MediTrack project','Retail project','Internship availability','Download rÃ©sumÃ©'];
      function send(value){
        const q=value.trim();if(!q)return;
        setMessages(old=>[...old,{role:'user',text:q},{role:'assistant',...answer(q,projects)}].slice(-30));setInput('');
      }
      function close(){setOpen(false);toggle.current?.focus()}
      React.useEffect(()=>{if(open)field.current?.focus()},[open]);
      React.useEffect(()=>{if(log.current)log.current.scrollTop=log.current.scrollHeight},[messages,open]);
      return h('aside',{className:'portfolio-assistant','aria-label':'Portfolio assistant'},open&&h('div',{id:'assistant-panel',className:'assistant-panel',role:'region','aria-labelledby':'assistant-title',onKeyDown:e=>{if(e.key==='Escape')close()}},
        h('div',{className:'assistant-header'},h('div',null,h('h2',{id:'assistant-title'},'Ask Abhinaya'),h('small',null,'Local portfolio Q&A')),h('button',{className:'assistant-close',onClick:close,'aria-label':'Close assistant'},'Ã—')),
        h('div',{className:'assistant-log',ref:log,role:'log','aria-live':'polite'},messages.map((message,i)=>h('div',{className:'assistant-message '+message.role,key:i},h('small',null,message.role==='user'?'You':'Portfolio assistant'),h('p',null,message.text),message.href&&h('a',{href:message.href,download:message.download||undefined,target:message.href.startsWith('https:')?'_blank':undefined,rel:'noopener noreferrer',onClick:()=>{if(message.href.startsWith('#'))close()}},message.link)))),
        h('div',{className:'assistant-suggestions','aria-label':'Suggested questions'},suggestions.map(q=>h('button',{key:q,onClick:()=>send(q)},q))),
        h('form',{className:'assistant-form',onSubmit:e=>{e.preventDefault();send(input)}},h('input',{ref:field,value:input,onChange:e=>setInput(e.target.value),maxLength:240,'aria-label':'Ask a portfolio question',placeholder:'Ask about my workâ€¦',required:true}),h('button',{className:'button primary',type:'submit',disabled:!input.trim(),'aria-label':'Send question'},'Send')),
        h('p',{className:'assistant-disclosure'},'Uses curated portfolio answers. No live AI service or personal data collection.')),
        h('button',{ref:toggle,className:'assistant-toggle button primary',onClick:()=>open?close():setOpen(true),'aria-expanded':open,'aria-controls':open?'assistant-panel':undefined},h('span',{'aria-hidden':true},'âœ¦'),open?'Close assistant':'Ask Abhinaya'));
    }
    return {Vision,Learning,TrainingExperience,AnalyticsLab,ThemeToggle,Assistant};
  };
})();

