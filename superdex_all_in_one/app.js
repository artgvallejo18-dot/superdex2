// SuperDEX All-in-one demo JS
document.getElementById('year')?.textContent = new Date().getFullYear();
const bg = document.getElementById('bg');
const ctx = bg.getContext('2d');
let w = bg.width = innerWidth, h = bg.height = innerHeight;
const particles = [];
for(let i=0;i<80;i++) particles.push({x:Math.random()*w,y:Math.random()*h,dx:(Math.random()-0.5)*0.5,dy:(Math.random()-0.5)*0.5,t:Math.random()*100});
function anim(){
  w=bg.width=innerWidth; h=bg.height=innerHeight;
  ctx.clearRect(0,0,w,h);
  particles.forEach(p=>{
    p.x+=p.dx; p.y+=p.dy; p.t+=0.2;
    if(p.x<0||p.x>w) p.dx*=-1; if(p.y<0||p.y>h) p.dy*=-1;
    ctx.beginPath();
    ctx.strokeStyle='rgba(255,138,0,0.06)';
    ctx.moveTo(p.x,p.y);
    ctx.lineTo(p.x+Math.sin(p.t*0.01)*100,p.y+Math.cos(p.t*0.01)*60);
    ctx.stroke();
  });
  requestAnimationFrame(anim);
}
anim();

// Modal controls
const signupBtn = document.getElementById('signupBtn');
const authModal = document.getElementById('authModal');
const closeModal = document.getElementById('closeModal');
const createBtn = document.getElementById('createBtn');
const loginBtn = document.getElementById('loginBtn');
const emailIn = document.getElementById('email');
const passIn = document.getElementById('password');
const authMsg = document.getElementById('authMsg');
const start = document.getElementById('start');
const openApp = document.getElementById('openApp');
const stakeBtn = document.getElementById('stakeBtn');

signupBtn?.addEventListener('click', ()=>{ authModal.classList.remove('hidden'); });
closeModal?.addEventListener('click', ()=>{ authModal.classList.add('hidden'); });
createBtn?.addEventListener('click', ()=>{
  const email = emailIn.value.trim(); const pass = passIn.value;
  if(!email || !pass){ authMsg.innerText='Email and password required'; return; }
  const users = JSON.parse(localStorage.getItem('sdx_users')||'[]');
  if(users.find(u=>u.email===email)){ authMsg.innerText='Account already exists. Please log in.'; return; }
  users.push({email,pass,balance:1000});
  localStorage.setItem('sdx_users', JSON.stringify(users));
  authMsg.innerText='Account created. You can now log in.';
});
loginBtn?.addEventListener('click', ()=>{
  const email = emailIn.value.trim(); const pass = passIn.value;
  const users = JSON.parse(localStorage.getItem('sdx_users')||'[]');
  const u = users.find(x=>x.email===email && x.pass===pass);
  if(!u){ authMsg.innerText='Login failed. Check credentials.'; return; }
  localStorage.setItem('sdx_session', JSON.stringify({email:u.email,balance:u.balance}));
  authMsg.innerText='Logged in. Redirecting to app...';
  setTimeout(()=>{ authModal.classList.add('hidden'); openDemoApp(); },800);
});

function openDemoApp(){
  // open demo trading UI in new tab (simple)
  window.open('demo_app/index.html','_blank');
}

start?.addEventListener('click', ()=> authModal.classList.remove('hidden'));
openApp?.addEventListener('click', openDemoApp);
stakeBtn?.addEventListener('click', ()=> alert('Staking (demo): earn test rewards.'));

// close modal when clicking outside
authModal?.addEventListener('click', (e)=>{ if(e.target===authModal) authModal.classList.add('hidden'); });

// quick sample: pre-seed one admin and a user if none exist
if(!localStorage.getItem('sdx_users')){
  localStorage.setItem('sdx_users', JSON.stringify([{email:'admin@superdex.demo',pass:'password',balance:10000},{email:'user1@demo.test',pass:'password',balance:500}]));
}
