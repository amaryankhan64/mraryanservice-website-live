import { mkdirSync, copyFileSync, cpSync, rmSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
rmSync('dist',{recursive:true,force:true}); mkdirSync('dist',{recursive:true});
for (const f of ['index.html']) copyFileSync(f,'dist/'+f);
for (const f of ['CNAME','robots.txt','sitemap.xml']) copyFileSync('public/'+f,'dist/'+f);
cpSync('public/privacy-policy','dist/privacy-policy',{recursive:true});
for (const f of ['mr-aryan-assets-1.zip','mr-aryan-assets-2.zip']) execFileSync('unzip',['-q','-o',f,'-d','dist'],{stdio:'inherit'});

const proofParts=["payment-proof-bundle-01.bin","payment-proof-bundle-02.bin"];
writeFileSync("dist/.payment-proofs.zip",Buffer.concat(proofParts.map(f=>readFileSync(f))));
execFileSync("unzip",["-q","-o","dist/.payment-proofs.zip","-d","dist"],{stdio:"inherit"});
rmSync("dist/.payment-proofs.zip");

// Copy the two approved responsive footer backgrounds into the deployed assets folder.
for (const f of ['footer-approved-desktop.jpg','footer-approved-phone.jpg']) copyFileSync('assets/'+f,'dist/assets/'+f);
