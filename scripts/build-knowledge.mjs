import {readdir,readFile,writeFile} from 'node:fs/promises';
const docs=[];
for(const file of (await readdir('knowledge')).filter(f=>f.endsWith('.md')).sort()){
 const raw=await readFile(`knowledge/${file}`,'utf8');
 docs.push({id:raw.match(/^id: (.+)$/m)[1],title:raw.match(/^# (.+)$/m)[1],url:raw.match(/^source: (.+)$/m)[1],tags:raw.match(/^tags: (.+)$/m)[1],fr:raw.split('## fr\n')[1].split('\n## en')[0].trim(),en:raw.split('## en\n')[1].trim()});
}
await writeFile('supabase/functions/portfolio-api/knowledge.json',JSON.stringify(docs,null,2));
