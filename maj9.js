/* Une page ouverte depuis hier ne voit pas les nouveautés. Au retour dans le jeu, on regarde si une version plus récente est en ligne. */
(()=>{
let neuve=0,der=0,b=null;
const lis=async()=>{if(neuve||document.hidden||!/^https?:/.test(location.protocol)||Date.now()-der<12e4)return;der=Date.now();try{const r=await fetch(location.pathname+'?x='+Date.now(),{cache:'no-store'});if(!r.ok)return;const v=+(await r.text()).match(/window\.VJ=(\d+)/)?.[1];if(v>(window.VJ||0)){neuve=v;montre()}}catch{/* pas de réseau : on réessaiera */}};
const montre=()=>{if(b)return;b=document.createElement('button');b.id='maj9';b.type='button';b.innerHTML=px('@sparkle.y')+'<span>Mise à jour prête</span><b>Recharger</b>';b.onclick=()=>{if(S)ls('tuv1',S);location.replace(location.pathname+'?v='+neuve)};document.body.append(b)};
document.addEventListener('visibilitychange',lis);addEventListener('pageshow',lis);setInterval(lis,6e5);setTimeout(lis,2e4);
window.MAJ9={lis,montre,force:v=>{neuve=v;montre()},oublie:()=>{der=0}};
})();
