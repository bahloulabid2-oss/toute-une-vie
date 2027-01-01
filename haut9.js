/* Le haut de l'écran : sous l'heure et la batterie, le téléphone peint une bande. On lui donne la couleur du décor, pour que l'image monte jusqu'en haut. */
(()=>{
const el=(id,c)=>{const d=document.createElement('div');d.id=id;d.setAttribute('aria-hidden','true');document.body.append(d);return d};
const H=el('bh9'),B=el('bb9'),M=document.querySelector('meta[name=theme-color]'),petit=()=>innerWidth<720;
let prec='',att=0;
const pose=(r,g,b)=>{const c=`rgb(${r|0},${g|0},${b|0})`;if(c===prec)return;prec=c;H.style.backgroundColor=c;M?.setAttribute('content',c);document.body.style.backgroundColor=/^(ev|acc)$/.test(document.body.dataset.e||'')?c:''};
/* l'en-tête assombrit déjà le haut de l'image : on applique le même voile */
const voile=([r,g,b])=>{const h=$('haut'),k=!h||getComputedStyle(h).visibility==='hidden'||h.offsetHeight<4?0:.5;pose(r*(1-k)+10*k,g*(1-k)+18*k,b*(1-k)+48*k)};
const lis=()=>{att=0;H.style.display='';if(!petit()){document.body.style.backgroundColor='';return}
 const p=document.querySelector('.pau');if(page==='debut'||p&&p.dataset.y!=null&&+p.dataset.y<2){pose(8,10,20);return}
 if(D3.ok&&T3.S.pret&&T3.teinte&&$('scene')?.querySelector('canvas')&&document.body.dataset.e!=='jeu')T3.teinte(voile);else if(!D3.ok){H.style.display='none';document.body.style.backgroundColor='';return}else pose(58,66,98);
 const e=document.body.dataset.e;B.style.backgroundColor=e==='ev'?'#0a1030':getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()||'#fff'};
const dem=t=>{clearTimeout(att);att=setTimeout(lis,t)};
const v0=vue;vue=function(){v0();prec='';dem(120);setTimeout(()=>{prec='';lis()},1400)};
addEventListener('resize',()=>dem(300));dem(600);
})();
