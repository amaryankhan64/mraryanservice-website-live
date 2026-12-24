import { mkdirSync, copyFileSync, cpSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
rmSync('dist',{recursive:true,force:true}); mkdirSync('dist',{recursive:true});
for (const f of ['index.html']) copyFileSync(f,'dist/'+f);
for (const f of ['CNAME','robots.txt','sitemap.xml']) copyFileSync('public/'+f,'dist/'+f);
cpSync('public/privacy-policy','dist/privacy-policy',{recursive:true});
for (const f of ['mr-aryan-assets-1.zip','mr-aryan-assets-2.zip']) execFileSync('unzip',['-q','-o',f,'-d','dist'],{stdio:'inherit'});
