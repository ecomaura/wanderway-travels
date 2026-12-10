(()=>{const d=document,h=d.documentElement;h.classList.add('js');
const mb=d.getElementById('mb'),nv=d.getElementById('nav');
mb.onclick=()=>{const o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
nv.addEventListener('click',e=>{if(e.target.closest('a'))nv.classList.remove('open')});
const hd=d.querySelector('.hd'),sc=()=>hd.classList.toggle('sc',scrollY>10);sc();addEventListener('scroll',sc,{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.12});
d.querySelectorAll('.rv').forEach(el=>{const i=[...el.parentNode.children].indexOf(el);el.style.setProperty('--i',i%4);io.observe(el)});
const q=(new URLSearchParams(location.search).get('q')||'').toLowerCase(),cs=d.querySelectorAll('[data-n]');
if(q&&cs.length){let n=0;cs.forEach(c=>{const m=c.dataset.n.toLowerCase().includes(q);c.hidden=!m;n+=m});
const f=d.getElementById('fl');f.hidden=false;f.textContent='Showing packages for: '+q;d.getElementById('ne').hidden=n>0}
const cf=d.getElementById('cf');
if(cf)cf.onsubmit=e=>{e.preventDefault();const f=new FormData(cf);
const t=`Hi WanderWay, I'm ${f.get('n')}. Phone: ${f.get('p')}. Destination: ${f.get('d')}. Date: ${f.get('t')||'flexible'}. ${f.get('m')}`;
open('https://wa.me/919876543210?text='+encodeURIComponent(t),'_blank','noopener')};
})();
