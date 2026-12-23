import {readFileSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
const data = name => JSON.parse(readFileSync('src/data/'+name+'.json','utf8'));
const lab = data('lab');
const names = Object.keys(lab.pages).map(n=>n+'.html');
const pages = Object.fromEntries(names.map(n=>[n,readFileSync('dist/'+n,'utf8')]));
const unique = (values,what) => assert.equal(new Set(values).size,values.length,'Duplicate '+what);
const ids = markup => [...markup.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
const people=data('people'), projects=data('projects'), publications=data('publications');
unique(people.map(p=>p.id),'person ID');
unique(projects.map(p=>p.id),'project ID');
unique(publications.map(p=>p.doi.toLowerCase()),'DOI');
assert(people.some(p=>p.id===data('lab').pi && p.email),'Missing PI or lab email');
for(const item of projects){
  for(const person of item.researchers) assert(people.some(p=>p.id===person),'Unknown researcher '+person);
  for(const doi of item.publications) assert(publications.some(p=>p.doi===doi),'Unknown DOI '+doi);
  assert.equal(ids(pages['current-projects.html']).includes(item.id),item.status==='current');
}
for(const person of people){
  if(person.status==='draft') continue;
  const group=person.status==='alumni'?'Lab alumni':person.group;
  const section=pages['people.html'].split('<h2>'+group+'</h2>')[1]?.split('</section>')[0];
  assert(section && ids(section).includes(person.id),'Missing profile '+person.id);
}
for(const [file,html] of Object.entries(pages)){
  assert(html.includes('<span class="brand-name">'+lab.name+'</span>'),file+' should use the full lab name');
  assert.equal((html.match(/<h1\b/g)||[]).length,1,file);
  unique(ids(html),'element ID on '+file);
  const nav=html.match(/<nav\b[^>]*>(.*?)<\/nav>/s)[1];
  assert.equal((nav.match(/aria-current="page"/g)||[]).length,1,file);
  assert(nav.includes('href="./'+file+'" aria-current="page"'),file);
  for(const target of names) assert(nav.includes('href="./'+target+'"'),file+' missing '+target);
  for(const [,link] of html.matchAll(/(?:href|src)="([^"]+)"|url\("([^"]+)"\)/g)){
    if(!link || /^(https:|mailto:|tel:)/.test(link)) continue;
    const [path,id]=link.split('#');
    const name=path.replace(/^\.\//,'')||file;
    assert(existsSync('dist/'+name),file+' broken link '+name);
    if(id) assert(ids(pages[name]).includes(id),file+' broken target '+id);
  }
  for(const [,font] of html.matchAll(/url\("\.\/(fonts\/[^"]+)"\)/g)) assert(existsSync('dist/'+font),font);
  for(const [tag] of html.matchAll(/<img\b[^>]*>/g)) assert(/alt="[^"]+"/.test(tag),'Image description missing on '+file);
}
const contact = pages['contact.html'];
const pi = people.find(p => p.id===lab.pi);
assert.deepEqual([...contact.matchAll(/href="mailto:([^"]+)"/g)].map(m=>m[1]),[pi.email]);
assert(contact.includes(data('recruitment').message));
for(const detail of [...lab.address,lab.labPhone,lab.officePhone]) assert(contact.includes(detail));
assert(pages['index.html'].includes('<h1>' +lab.name+'</h1>'));
assert(pages['index.html'].replace(/<[^>]+>/g,'').includes(lab.home.intro));
for(const id of ['cell','mouse'])assert(pages['index.html'].includes('research.html#'+id));
for(const pub of publications) assert.equal(pages['publications.html'].includes('https://doi.org/'+pub.doi+'"'),pub.group!=='draft');
console.log('Passed navigation, file, fragment, image, project, roster and citation checks across '+names.length+' pages.');
