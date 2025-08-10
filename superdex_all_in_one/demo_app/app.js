// Demo app script: reads localStorage session and connects to mock ws via parent server (not required)
const logout = document.getElementById('logout');
const orderbook = document.getElementById('orderbook');
const walletInfo = document.getElementById('walletInfo');
const result = document.getElementById('result');
const place = document.getElementById('place');

const session = JSON.parse(localStorage.getItem('sdx_session')||'null');
if(!session){ alert('You must log in from the main site demo.'); window.close(); }
walletInfo.innerHTML = `<div class='muted'>Address: <strong>${session.email}</strong></div><div>SDX Balance: <strong>${session.balance} SDX</strong></div><div class='muted'>Fee Discount: <strong>50% off</strong></div>`;

// mock websocket to self (we'll simulate updates)
let bids = [0.068,0.0675,0.067,0.0665,0.066];
let asks = [0.069,0.0695,0.07,0.0705,0.071];
function renderOB(){
  orderbook.innerText = 'BIDS:\\n'+bids.map((b,i)=>`${b.toFixed(4)} • ${(100-(i*5))} SDX`).join('\\n')+'\\nASKS:\\n'+asks.map((a,i)=>`${a.toFixed(4)} • ${(50+(i*8))} SDX`).join('\\n');
}
setInterval(()=>{ // random walk
  bids = bids.map(v=>v + (Math.random()-0.5)*0.0004);
  asks = asks.map(v=>v + (Math.random()-0.5)*0.0004);
  renderOB();
},1200);
renderOB();

place?.addEventListener('click', ()=>{
  const amt = document.getElementById('amt').value, price = document.getElementById('price').value;
  result.innerText = `Order placed (demo): ${amt} SDX @ ${price}. Maker/Taker fee: 0.05% (50% discounted)`;
});

logout?.addEventListener('click', ()=>{ localStorage.removeItem('sdx_session'); window.close(); });
