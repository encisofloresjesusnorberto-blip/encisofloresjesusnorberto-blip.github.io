
/* V2.15 — el encabezado del universo se oculta al interactuar con el gráfico 3D */
(function(){
 const universe=document.getElementById('universo');
 const canvas=document.getElementById('universeCanvas');
 if(!universe||!canvas)return;
 const revealHeading=()=>universe.classList.remove('universe-heading-dismissed');
 const hideHeading=()=>universe.classList.add('universe-heading-dismissed');
 let interacted=false;
 const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
     if(entry.isIntersecting && entry.intersectionRatio>=0.35){
       if(!interacted) revealHeading();
     } else {
       interacted=false;
       revealHeading();
     }
   });
 },{threshold:[0.12,0.35,0.7]});
 observer.observe(universe);
 ['pointerdown','pointermove','pointerup','wheel','touchstart'].forEach(evt=>canvas.addEventListener(evt,()=>{interacted=true;hideHeading();},{passive:true}));
 document.getElementById('planetSelector')?.addEventListener('click',()=>{interacted=true;hideHeading();});
})();
