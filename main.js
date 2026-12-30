"use strict";
const stop=new Set("a an the is are was were be been to of on at in for with and or it this that from how can should what when if my".split(" "));
const tokenize=text=>(text.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(word=>!stop.has(word));
const docs=runbooks.map(doc=>{
  const terms=tokenize(doc.lines.join("\n"));
  const counts=new Map();
  for(const term of terms)counts.set(term,(counts.get(term)||0)+1);
  return {...doc,counts,length:terms.length};
});
const average=docs.reduce((sum,doc)=>sum+doc.length,0)/docs.length||1;
function findRunbook(query){
  const terms=[...new Set(tokenize(query))];
  return docs.map(doc=>{
    const score=terms.reduce((sum,term)=>{
      const tf=doc.counts.get(term)||0;
      if(!tf)return sum;
      const df=docs.filter(other=>other.counts.has(term)).length;
      const idf=Math.log(1+(docs.length-df+.5)/(df+.5));
      return sum+idf*tf*2.5/(tf+1.5*(.25+.75*doc.length/average));
    },0);
    return {...doc,score};
  }).filter(doc=>doc.score>0).sort((a,b)=>b.score-a.score)[0];
}
function make(tag,text,className){
  const el=document.createElement(tag);el.textContent=text;
  if(className)el.className=className;
  return el;
}
function highlight(line,query){
  const terms=new Set(tokenize(query));
  const p=document.createElement("p");
  for(const token of line.split(/([a-zA-Z0-9]+)/)){
    if(terms.has(token.toLowerCase()))p.append(make("mark",token));
    else p.append(document.createTextNode(token));
  }
  return p;
}
const field=document.querySelector("#query");
const output=document.querySelector("#retrieval-result");
function search(){
  const query=field.value.trim(),doc=findRunbook(query);
  const top=make("div","","result-top");
  top.append(make("span",doc?"Top match":"No matches"));
  if(!doc){output.replaceChildren(top,make("h3","Not enough evidence"),make("p","Try a different search or choose one of the examples above."));return;}
  top.append(make("span",doc.file+" · lines 1–"+doc.lines.length,"source"));
  const heading=doc.lines[0].replace(/^#\s*/,"").replace(/\s*\(synthetic\)$/i,"");
  const terms=new Set(tokenize(query));
  const lines=doc.lines.slice(1).map((line,i)=>({line,i,score:tokenize(line).filter(word=>terms.has(word)).length})).sort((a,b)=>b.score-a.score||a.i-b.i).slice(0,2).sort((a,b)=>a.i-b.i);
  output.replaceChildren(top,make("h3",heading),...lines.map(item=>highlight(item.line,query)));
}
document.querySelector("#search-form").addEventListener("submit",event=>{event.preventDefault();search()});
document.querySelectorAll("[data-query]").forEach(button=>button.addEventListener("click",()=>{field.value=button.dataset.query;search()}));
search();
const grid=document.querySelector("#case-grid"),count=document.querySelector("#metric-count"),label=document.querySelector("#metric-label"),detail=document.querySelector("#case-detail");
let metric="ok",selected=null;
function drawCases(){
  grid.replaceChildren();
  count.replaceChildren(document.createTextNode(String(evaluationCases.filter(item=>item[metric]).length)),make("span","/"+evaluationCases.length));
  label.textContent=metric==="ok"?"All fields correct":"Schema checks passed";
  for(const item of evaluationCases){
    const button=make("button",item.id);
    button.type="button";
    button.dataset.match=String(item[metric]);
    button.setAttribute("aria-label","Invoice "+item.id+": "+(item[metric]?"pass":"miss"));
    button.setAttribute("aria-pressed",String(selected===item.id));
    button.addEventListener("click",()=>{
      selected=item.id;
      grid.querySelectorAll("button").forEach(el=>el.setAttribute("aria-pressed",String(el===button)));
      detail.textContent="Invoice "+item.id+" — "+(metric==="valid"?(item.valid?"valid JSON schema.":"invalid output."):(item.ok?"all fields correct.":"Mismatch: "+item.misses.map(name=>name.replaceAll("_"," ")).join(", ")+"."));
    });
    grid.append(button);
  }
  detail.textContent="Select a case to inspect its result.";
}
document.querySelectorAll("[data-metric]").forEach(button=>button.addEventListener("click",()=>{
  metric=button.dataset.metric;selected=null;
  document.querySelectorAll("[data-metric]").forEach(el=>el.setAttribute("aria-pressed",String(el===button)));
  drawCases();
}));
drawCases();
