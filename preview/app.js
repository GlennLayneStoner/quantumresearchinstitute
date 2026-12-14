const menu=document.querySelector('#menu'),q=document.querySelector('#q'),content=document.querySelector('#content');function closeMenu(){menu.hidden=true;q.setAttribute('aria-expanded','false')}function show(){let id=location.hash.slice(1)||'home';let page=document.getElementById('page-'+id)||document.getElementById('page-home');document.querySelectorAll('.page').forEach(p=>p.hidden=p!==page);content.scrollTop=0;closeMenu()}q.onclick=()=>{menu.hidden=!menu.hidden;q.setAttribute('aria-expanded',String(!menu.hidden))};addEventListener('hashchange',show);document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{if(a.hash===location.hash)show()}));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
// Native touch scrolling; mouse dragging on either side moves the same track.
document.querySelectorAll('.track').forEach(t=>{let startX=0,startScroll=0,down=false,moved=false;
 t.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;down=true;moved=false;startX=e.clientX;startScroll=t.scrollLeft;});
 window.addEventListener('pointermove',e=>{if(!down)return;let dx=e.clientX-startX;if(Math.abs(dx)>5){moved=true;t.classList.add('dragging');t.scrollLeft=startScroll-dx;e.preventDefault();}},{passive:false});
 window.addEventListener('pointerup',()=>{down=false;t.classList.remove('dragging');});
 window.addEventListener('pointercancel',()=>{down=false;t.classList.remove('dragging');});
 t.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false;}},true);
 t.addEventListener('dragstart',e=>e.preventDefault());
 t.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&!e.ctrlKey&&t.scrollWidth>t.clientWidth){t.scrollLeft+=e.deltaY;e.preventDefault();}},{passive:false});
});show();
