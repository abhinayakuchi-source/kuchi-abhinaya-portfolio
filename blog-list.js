// Searchable technical article library.
(function (){
  const articles = window.PortfolioBlogArticles;
  const normalize = value => String(value).toLowerCase().trim();
  function filterArticles(query, category){
    const tokens = normalize(query).split(/\s+/).filter(Boolean);
    return articles.filter(a => {
      const text = normalize([a.title,a.summary,a.category,...a.tags].join(' '));
      return (category === 'All' || category === a.category) && tokens.every(token=>text.includes(token));
    });
  }
  window.filterPortfolioArticles = filterArticles;
  window.createBlogSection = function(React) {
    const h=React.createElement, categories=['All',...new Set(articles.map(a=>a.category))];
    return function TechnicalBlog(){
      const [query,setQuery]=React.useState(''),[category,setCategory]=React.useState('All');
      const results=filterArticles(query,category);
      return h('section',{id:'blog',className:'section technical-blog'},h('div',{className:'wrap'},
        h('h2',{className:'heading'},'Technical ',h('em',null,'Blog')),
        h('p',{className:'extra-intro'},'Notes from my projects and learning journey, with practical examples in analytics, Python, SQL and AI.'),
        h('div',{className:'blog-toolbar'},h('label',{className:'blog-search'},'Search articles',h('input',{type:'search',placeholder:'Search Power BI, SQL, RAG…',value:query,onChange:e=>setQuery(e.target.value)})),
        h('div',{className:'blog-filters',role:'group','aria-label':'Article category'},categories.map(c=>h('button',{key:c,type:'button','aria-pressed':category===c,onClick:()=>setCategory(c)},c)))),
        h('p',{className:'blog-results',role:'status'},results.length+' '+(results.length===1?'article':'articles')),
        h('div',{className:'blog-grid'},results.map((a,i)=>h('article',{key:a.slug,className:'card blog-card'},
          a.image&&h('a',{className:'blog-image',href:'blog/'+a.slug+'.html',tabIndex:-1,'aria-hidden':true},h('img',{src:a.image,alt:'',loading:'lazy'})),
          h('div',{className:'blog-card-body'},h('span',{className:'domain'},a.category),h('h3',null,h('a',{href:'blog/'+a.slug+'.html'},a.title)),h('p',null,a.summary),h('div',{className:'extra-tags'},a.tags.map(t=>h('span',{className:'extra-tag',key:t},t))),
          h('a',{className:'blog-read',href:'blog/'+a.slug+'.html'},'Read article ',h('span',{'aria-hidden':true},'→')))))),
        results.length===0&&h('p',{className:'card blog-empty'},'No articles match those filters. Try a different keyword or select All.')));
    };
  };
})();
