// 5つのデザインで共通: 部署・文面・下書きを開く処理
// テスト用の仮アドレス。公開リポジトリなので本物は書かない
const N=(()=>{
const A={bankin:'bankin@example.com',tosou:'tosou@example.com',hinsyou:'hinsyou@example.com',seisan:'seisan@example.com',gyoumu:'gyoumu@example.com'};
const body='購入品が入荷しましたので引き取りをお願いいたします。\n\n※本アドレスは送信専用です。';
const D=[
 {id:'bankin',name:'板金',icon:'sheet_metal',color:'#1257d6',to:A.bankin,cc:A.gyoumu},
 {id:'tosou',name:'塗装',icon:'paint',color:'#b3207c',to:A.tosou,cc:A.gyoumu},
 {id:'hinsyou',name:'品質保証',icon:'quality_assurance',color:'#0b7a4b',to:A.hinsyou,cc:A.gyoumu},
 {id:'seisan',name:'生産管理',icon:'production_management',color:'#6a3fc9',to:A.seisan,cc:A.gyoumu},
 {id:'gyoumu',name:'業務',icon:'procurement',color:'#0a7285',to:A.gyoumu},
 {id:'all',name:'全体',icon:'team',color:'#cc1f2f',to:Object.values(A).join(',')},
 {id:'shikomi',name:'仕込み板金',icon:'outsourcing_stock',color:'#b84a00',to:A.gyoumu,subject:'仕込み板金完成・入荷(配信)',body:'ご担当者さま\n\n仕込み板金が完成・入荷しましたので入庫処理をお願いいたします。\n\n※本アドレスは送信専用です。'}
].map(d=>({cc:'',subject:d.name+'_購入品入荷(配信)',body,...d}));
const K='nyuka_design_last',S='nyuka_design_sound',get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const mem=get(K)||{},hm=t=>{const x=new Date(t);return x.getHours()+':'+String(x.getMinutes()).padStart(2,'0')};
const N={D,hm,calm:matchMedia('(prefers-reduced-motion:reduce)').matches,done:'下書きを開きました。送信はメールアプリで押してください',
 last:d=>{const t=mem[d.id];return t&&new Date(t).toDateString()===new Date().toDateString()?t:0},
 note:d=>N.last(d)?`今日 ${hm(N.last(d))} に下書きを開きました`:'今日はまだ作っていません',
 open(d){mem[d.id]=Date.now();put(K,mem);const e=t=>encodeURIComponent(t.replace(/\n/g,'\r\n'));
  location.href='mailto:'+d.to+'?'+(d.cc?'cc='+encodeURIComponent(d.cc)+'&':'')+'subject='+e(d.subject)+'&body='+e(d.body)},
 icon(d){const i=document.createElement('span');i.className='ic';i.setAttribute('aria-hidden','true');i.style.setProperty('--m',`url(${base}icons/${d.icon}.png)`);return i},
 peek(d){let g=document.getElementById('dlg');if(!g){g=document.createElement('dialog');g.id='dlg';g.setAttribute('aria-label','メールの文面');g.onclick=e=>{if(e.target===g)g.close()};document.body.append(g)}
  g.textContent='';const l=document.createElement('dl');for(const[k,v]of[['宛先',d.to.replace(/,/g,'\n')],['CC',d.cc||'なし'],['件名',d.subject],['本文',d.body]]){const a=document.createElement('dt'),b=document.createElement('dd');a.textContent=k;b.textContent=v;l.append(a,b)}
  const c=document.createElement('button');c.textContent='閉じる';c.onclick=()=>g.close();g.append(l,c);g.showModal()},
 buzz:n=>{if(navigator.vibrate)navigator.vibrate(n)},
 wait:ms=>new Promise(r=>setTimeout(r,ms))};
const base=new URL('.',document.currentScript.src).href;
// 効果音(その場で合成)
let ac,on=get(S)!==false;
function hit(f,len,vol,noise){if(!on)return;try{ac=ac||new(window.AudioContext||webkitAudioContext)();if(ac.state==='suspended')ac.resume();
 const t=ac.currentTime,g=ac.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);g.connect(ac.destination);
 if(noise){const b=ac.createBuffer(1,ac.sampleRate*len|0||1,ac.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1;const s=ac.createBufferSource(),q=ac.createBiquadFilter();q.type='bandpass';q.frequency.value=f;s.buffer=b;s.connect(q);q.connect(g);s.start()}
 else{const o=ac.createOscillator();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.5,t+len);o.connect(g);o.start();o.stop(t+len)}}catch(e){}}
N.snd={flap:()=>hit(1800,.03,.12,1),click:()=>{hit(2600,.025,.5,1);hit(300,.04,.15)},thud:()=>{hit(120,.18,.9);hit(500,.08,.5,1)},roll:()=>hit(220,.25,.12,1),ok:()=>{hit(660,.12,.12);setTimeout(()=>hit(990,.2,.12),90)}};
const b=document.getElementById('snd');if(b){const p=()=>{b.textContent=on?'音を消す':'音を出す'};p();b.onclick=()=>{on=!on;put(S,on);p()}}
return N})();
