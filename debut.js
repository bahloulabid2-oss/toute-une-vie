/* Le tout début : ta ville la nuit, vue de très haut, et une seule fenêtre allumée */
let tiD=[];const stopD=()=>{tiD.forEach(clearTimeout);tiD=[]};
const calD=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||REG.calme;
const goD=A.go;A.go=o=>{const r=goD(o);if(D3.ok&&page==='cartes'&&S&&!S.age&&!calD())page='debut';return r};
const phD=()=>{const v=vil9(),h=['3 h 12','4 h 07','2 h 48','5 h 21'][Math.abs(S.gr||0)%4];return[`${v.n}, ${S.an0}.`,`${h} du matin. Tout le monde dort.`,'Presque tout le monde.',typeof NA!=='undefined'&&NA?'Quelqu\'un arrive.':`Bienvenue, ${S.nom}.`]};
FEU.debut=()=>`<div class="deb9"><p id="deT"></p><button data-a="finD">Passer</button></div>`;
A.finD=()=>{stopD();T3.ville9?.fin?.();$('halo')?.remove();ep='';page='cartes'};
const joueD=()=>{const L=phD();stopD();const e=t=>{const p=$('deT');if(!p||page!=='debut')return;p.classList.remove('la');void p.offsetWidth;p.textContent=t;p.classList.add('la')};[300,2300,4500,6500].forEach((t,i)=>tiD.push(setTimeout(()=>{e(L[i]);if(i===2){const h=document.createElement('i');h.id='halo';$('scene').append(h);bip(392)}if(i===3)bip(523,659,784)},t)));tiD.push(setTimeout(()=>{if(page==='debut'){A.finD();vue()}},8900))};
let vuD=null;const desD=dessine;dessine=function(){if(!(D3.ok&&S&&page==='debut'))return desD();if(vuD===S)return;vuD=S;T3.monte($('scene'));T3.S.haut=0;T3.S.bas=0;$('art').innerHTML='';$('pins')?.remove();$('meteo').innerHTML='';const pl=planV();T3.carte({lieu:pl,gr:S.gr%9973,ciel:'#1f2a55',nuit:.95,chez:'t2',voie:0,niv:0,club:null,...payV()}).then(v=>{if(page!=='debut')return;T3.ville9=v;v.pins([]);v.film('hopital',pl,7.4);joueD()}).catch(()=>{if(page==='debut'){A.finD();vue()}})};
const vueD=vue;vue=function(){vueD();document.body.classList.toggle('debut',page==='debut');if(page!=='debut'){$('halo')?.remove();if(tiD.length)stopD()}};
/* les cartes de naissance ont un dessin et une couleur chacune */
const carD=FEU.cartes;FEU.cartes=()=>{let i=0;return carD().replace(/<span class="cd"><b>/g,()=>{const e=['🌙','🎁','🩹'][i++%3];return`<span class="cd k${i}">${px(e)}<b>`})};
Object.assign(IE,{sauve:'💾'});
