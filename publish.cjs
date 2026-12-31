// Keep the React homepage intact. Generate the separate case studies after the React build.
const fs = require("node:fs");
const base = "https://salikur-portfolio.netlify.app/";
const github = "https://github.com/Salikur6";
const linkedin = "https://www.linkedin.com/in/salikur-islam/";
const google = '<meta name="google-site-verification" content="VjXvy4hb9LC6jr_Dex6PhoKEuMl6iVEDrwKlxMQ-LdE" />';
const facebook = "https://www.facebook.com/Salikur/";
const person = {
  "@type": "Person", "@id": base + "#salikur",
  name: "Salikur Islam", alternateName: ["Salikur", "Salik", "Salikur6"],
  url: base, jobTitle: "Frontend Developer",
  image: base + "assets/img/salikur11.png",
  sameAs: [github, linkedin, facebook],
  knowsAbout: ["React", "Next.js", "TypeScript", "JavaScript"]
};
const website = {
  "@type": "WebSite", "@id": base + "#website", url: base,
  name: person.name, alternateName: ["Salikur", "Salik"],
  inLanguage: "en", publisher: {"@id":person["@id"]}
};
const identityTags = `<meta name="author" content="${person.name}">
<meta property="og:site_name" content="${website.name}">`;
const projects = [
  {
    slug:"fitlog", name:"FitLog", product:"Workout planner", tech:"Next.js · TypeScript · Tailwind CSS",
    repo:"FitLog-B14A6", demo:"https://fitlog-a6b14.netlify.app/",
    summary:"Build a daily workout and see how each exercise changes the total time and calories.",
    question:"How much can I fit into one session?",
    detail:"A workout library can tell you how long one exercise takes. I wanted the plan to answer a different question. How long will everything take together? FitLog keeps the totals next to your list, so you can adjust the session before you start.",
    test:"Add a bench press to today’s plan and save a second exercise for later. Open My Plan, compare the two lists, then remove the bench press and watch the totals change.",
    code:"src/app/page.tsx",note:"The home page uses React Suspense to show a loading state while the workout library loads."
  },
  {
    slug:"devstack", name:"DevStack", product:"Technology picker", tech:"React · TypeScript · Vite",
    repo:"DevStack-B14A5", demo:"https://devstack-b14a5.netlify.app/",
    summary:"Explore development tools by category and put together a stack without duplicate choices.",
    question:"What happens if I pick the same tool twice?",
    detail:"When a catalogue grows, it’s easy to lose track of earlier choices. I put the selected tools in their own list and added feedback for duplicate selections. You can remove one tool without starting over.",
    test:"Add React, try adding it again, then choose a database. Remove React and check that the database stays in your stack.",
    code:"src/Components/Technologies/Technologies.tsx",note:"The Technologies component loads a JSON catalogue and keeps the current selection in React state."
  }
];
const style = `
*{box-sizing:border-box}html{color-scheme:dark;background:#081626;color:#f1f6ff;font:17px/1.6 system-ui,sans-serif}
body{margin:auto;max-width:1180px;padding:0 5%}a{color:#64ead1;text-underline-offset:5px}a:hover{color:white}
nav,footer,.links{display:flex;gap:12px 24px;align-items:center;flex-wrap:wrap}
nav,footer{padding:24px 0;border-bottom:1px solid #304359;font-size:.93rem}
nav a,footer a{text-decoration:none}nav a:first-child,footer strong{margin-right:auto;font-weight:750;color:white}
nav b,span{color:#64ead1}header{padding:clamp(50px,7vw,100px) 0 56px}
h1,h2,h3,p{margin:0 0 18px}h1,h2,h3{line-height:1.1;letter-spacing:-.045em}
h1{font-size:clamp(2.5rem,7.6vw,5.6rem)}h2{font-size:clamp(1.8rem,4vw,2.7rem)}h3{font-size:2rem}
p{color:#becee1;max-width:64ch}.intro{font-size:clamp(1.12rem,2.1vw,1.38rem);max-width:55ch}
small{display:block;font:600 .81rem/1.6 monospace;text-transform:uppercase;letter-spacing:.1em;color:#64ead1;margin-bottom:18px}
.links{margin-top:25px}.button{display:inline-block;background:#64ead1;padding:11px 18px;border-radius:8px;text-decoration:none;color:#081626;font-weight:700}.button:hover{background:white;color:#081626}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:22px}
article{background:#10263d;border:1px solid #2c455c;border-radius:18px;padding:clamp(22px,3vw,34px);display:flex;flex-direction:column}
article:nth-child(2) small{color:#a7bbff}article .links{margin-top:auto;padding-top:18px}article div{font-size:.91rem}
section{padding:34px 0 48px;border-top:1px solid #304359}section h2{margin-bottom:26px}footer{border-top:1px solid #304359;margin-bottom:30px}
@media(max-width:560px){nav,footer{gap:12px;font-size:.85rem}nav a:first-child{width:100%}header{padding:40px 0}.links{gap:14px}article .links{flex-wrap:wrap}}
`;
function write(path,html){
  fs.mkdirSync("build/"+path,{recursive:true});
  fs.writeFileSync("build/"+path+"index.html",html);
}
const nav=`<nav><a href="/"><b>&lt;/&gt;</b> Salikur Islam</a><a href="/#projects">Projects</a><a href="${github}">GitHub ↗</a><a href="/contact/">Contact</a></nav>`;
const footer=`<footer id="contact"><strong>Salikur Islam</strong><a href="/contact/">Send a message</a><a href="${linkedin}">LinkedIn</a><a href="${github}">GitHub</a><a href="https://drive.google.com/file/d/1DaEiKKb7Wu6tGWO31D3fKzC_Jl_nnoyB/view?usp=sharing">Résumé</a></footer>`;
function page(path,title,description,body,entity){
  const url=base+path;
  const data={"@context":"https://schema.org","@type":path?"WebPage":"ProfilePage","@id":url+"#page",name:title,url,description,inLanguage:"en",isPartOf:website,author:{"@id":person["@id"]},mainEntity:entity};
  write(path,`<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title}</title><meta name="description" content="${description}"><link rel="canonical" href="${url}">
  ${identityTags}
  <meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${url}"><meta property="og:type" content="website">
  <meta name="theme-color" content="#081626"><script type="application/ld+json">${JSON.stringify(data)}</script><style>${style}</style></head>
  <body>${nav}<main>${body}</main>${footer}</body></html>`);
}
const original=fs.readFileSync("build/index.html","utf8");
const routes={contact:"Contact Salikur Islam",carproject:"Acura Parts | Salikur Islam",furnitureproject:"Homely Furniture | Salikur Islam",blogs:"Blog | Salikur Islam"};
for(const [slug,title] of Object.entries(routes)){
  write(slug+"/",original.replace("<head>",'<head><base href="/"><meta name="robots" content="noindex,follow">').replace(/<title>.*?<\/title>/i,"<title>"+title+"</title>").replace("Web site created using create-react-app",title));
}
fs.copyFileSync("build/furnituredata.json","build/furnitureData.json");
// Keep the original HTML body, script order and styles. Only update the homepage head.
const title="Salikur Islam | Frontend Developer in the UK";
const description="Explore Salikur Islam’s React, Next.js and TypeScript projects. Try FitLog and DevStack, read the code on GitHub or get in touch.";
const data={
  "@context":"https://schema.org",
  "@graph":[
    website,
    {"@type":"ProfilePage","@id":base+"#profile",name:title,url:base,description,
     inLanguage:"en",isPartOf:{"@id":website["@id"]},mainEntity:person,
     author:{"@id":person["@id"]}}
  ]
};
const metadata=`<title>${title}</title>
<link rel="canonical" href="${base}">
${google}
${identityTags}
${person.sameAs.map(url=>`<link rel="me" href="${url}">`).join("\n")}
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<meta property="og:url" content="${base}"><meta property="og:type" content="website">
<script type="application/ld+json">${JSON.stringify(data)}</script>`;
const homepage=original.replace(/<title>.*?<\/title>/i,metadata)
  .replace("Web site created using create-react-app",description);
if(!homepage.includes(google)||!homepage.includes(description)||!homepage.includes('id="root"')){
  throw new Error("Missing React homepage or verification metadata");
}
write("",homepage);
for(const p of projects){
  const repo=github+"/"+p.repo;
  page("projects/"+p.slug+"/",p.name+" – "+p.product+" | Salikur Islam",p.summary,`
  <header><small>${p.product} / ${p.tech}</small><h1>${p.name}<span>.</span></h1><p class="intro">${p.summary}</p>
  <div class="links"><a class="button" href="${p.demo}">Try ${p.name} ↗</a><a href="${repo}">View source on GitHub</a></div></header>
  <section><h2>${p.question}</h2><p>${p.detail}</p></section><section><h2>Try it yourself</h2><p>${p.test}</p></section>
  <section><h2>Inside the code</h2><p>${p.note}</p><a href="${repo}/blob/main/${p.code}">Read the component ↗</a></section>`,
  {"@type":"SoftwareSourceCode",name:p.name,codeRepository:repo,author:person,programmingLanguage:"TypeScript"});
}
const paths=["",...projects.map(p=>"projects/"+p.slug+"/")];
fs.writeFileSync("build/sitemap.xml",`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(path=>"<url><loc>"+base+path+"</loc></url>").join("")}</urlset>`);
fs.writeFileSync("build/robots.txt","User-agent: *\nAllow: /\nSitemap: "+base+"sitemap.xml\n");

