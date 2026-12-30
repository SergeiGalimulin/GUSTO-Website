import {mkdir,copyFile,rm} from "node:fs/promises";
import {dirname} from "node:path";
const files = [
  "favicon.svg", "favicon.ico",
  "assets/gusto-categories.webp",
  "assets/desktop.mp4", "assets/desktop.webm", "assets/desktop.webp",
  "assets/mobile.mp4", "assets/mobile.webm", "assets/mobile.webp",
  "assets/fonts/Nunito-OFL.txt",
  "assets/fonts/nunito-variable.woff2",
  "assets/franchise.css",
  "assets/franchise.js",
  "assets/gusto-9.svg",
  "assets/gusto-9b.svg",
  "assets/gusto-branded-products-concept.webp",
  "assets/gusto-hero-mall.webp",
  "assets/gusto-assistant.mp4", "assets/gusto-assistant.webp",
  "assets/gusto-hero-concept.webp",
  "assets/investors.css",
  "assets/investors.js",
  "assets/site.css",
  "assets/site.js",
  "business-model.html",
  "franchise.html",
  "index.html",
  "investors.html",
  "assets/patent-module.webp",
  "assets/patent-water.webp",
  "assets/patent-ea.webp",
  "assets/gusto-prototypes.webp",
  "assets/roadmap.css",
  "assets/gusto-water.webp",
  "assets/gusto-pilot.webp",
  "assets/GUSTO-Pilot.pdf",
  "assets/team/sergei-galimulin.webp",
  "assets/team/oleg-kistin.webp",
  "assets/team/guseyn-alizade.webp",
  "assets/team/alexey-yasyuchenya.webp",
  "assets/team/mikhail-tatarinov.webp",
  "assets/team/pavel-sifulin.webp",
  "assets/team/alexander-yasyuchenya.webp",
  "assets/team/evgeny-nikolaev.webp",
  "assets/team.css",
  "roadmap.html"
];
const output = new URL("./dist/", import.meta.url);
await rm(output, {recursive:true,force:true});
for (const path of files) {
  await mkdir(new URL(dirname(path)+"/",output),{recursive:true});
  await copyFile(new URL(path,import.meta.url), new URL(path,output));
}

// The full roadmap owns the stage names, links and statuses in both summaries.
import {readFile, writeFile} from "node:fs/promises";
const roadmap=await readFile(new URL("roadmap.html",output),"utf8");
const stages=[...roadmap.matchAll(/<details class="rm-phase (stage--\w+)" id="([\w-]+)"[^>]*data-short="([^"]+)" data-state="([^"]+)"/g)];
if(stages.length!==3) throw Error("Check roadmap stages");
const summary=stages.map(([,kind,id,title,status])=>
  `<li class="stage ${kind}"><span class="stage-marker" aria-hidden="true"></span><strong><a href="roadmap.html#${id}">${title}</a></strong><span class="stage-status">${status}</span></li>`).join("");
for(const name of ["index.html","investors.html"]){
  const file=new URL(name,output);
  const html=await readFile(file,"utf8");
  const block=/<!-- roadmap:start -->[\s\S]*?<!-- roadmap:end -->/;
  if(!block.test(html)) throw Error("Missing roadmap in "+name);
  await writeFile(file,html.replace(block,summary));
}
