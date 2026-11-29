/* rules.js: 화면(index.html)과 검사(tests/check.js)가 함께 쓰는 처리 코드. 규칙은 이 파일 한 곳에만 있습니다. */
(function(root){
const CT={"20GP":[5898,2352,2393],"40GP":[12032,2352,2393],"40HC":[12032,2352,2698],"40RF(냉동 HC)":[11580,2290,2550]};
function plan(ct,pl,pw,ph,D,W,gap,margin){
 const [CL,CW,CH]=CT[ct],lim=CH-margin;let best=null;
 [[pl,pw],[pw,pl]].forEach(([a,b])=>{
  const per=Math.floor(a/D)*Math.floor(b/D);
  const along=Math.floor(CL/a),across=Math.floor(CW/b);
  const s=CL-along*a; const sr=Math.floor(s/D)*Math.floor(b/D);
  let n=0; while(ph+(n+1)*W+n*gap<=lim) n++;
  const full=along*across, half=sr>0?across:0;
  const cap=full*per*n+half*sr*n;
  const h=n>0?ph+n*W+(n-1)*gap:0;
  if(!best||cap>best.cap) best={a,b,per,along,across,s,sr,n,full,half,cap,h,lim,CL,CW,CH};
 });
 return best;}

const LIM={D:[100,1500],W:[100,2000],Q:[1,100000]};
function parseCSV(t){t=t.replace(/^\uFEFF/,"");const out=[];let row=[],f="",q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==","){row.push(f);f=""}else if(c=="\n"||c=="\r"){if(c=="\r"&&t[i+1]=="\n")i++;row.push(f);f="";if(row.some(x=>x!==""))out.push(row);row=[]}else f+=c}
 if(f!==""||row.length){row.push(f);if(row.some(x=>x!==""))out.push(row)}return out}
function okDate(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const d=new Date(s+"T00:00:00Z");return !isNaN(d)&&d.toISOString().slice(0,10)===s}
function processData(text){
 const rows=parseCSV(text).slice(1),log=[],valid=[];
 rows.forEach((r,i)=>{const [code="",d="",w="",q="",dt=""]=r.map(x=>x.trim());const no=i+1,raw=(r[0]||"").replace(/ /g,"\u2423");
  if(!code||!d||!w||!q||!dt){log.push({no,code:raw,kind:"제외",why:"필수 칸 빠짐"});return}
  const nd=Number(d),nw=Number(w),nq=Number(q);
  if(!okDate(dt)||![nd,nw,nq].every(Number.isInteger)){log.push({no,code:raw,kind:"제외",why:"형식 틀림(날짜 YYYY-MM-DD / 숫자)"});return}
  if(nd<LIM.D[0]||nd>LIM.D[1]||nw<LIM.W[0]||nw>LIM.W[1]||nq<LIM.Q[0]||nq>LIM.Q[1]){log.push({no,code:raw,kind:"제외",why:"범위 밖(직경 100~1500, 지폭 100~2000, 수량 1~100000)"});return}
  valid.push({no,key:code.toUpperCase(),d:nd,w:nw,q:nq,dt})});
 const m=new Map();
 valid.forEach(v=>{const e=m.get(v.key);if(!e){m.set(v.key,v)}else if(v.dt>e.dt){log.push({no:e.no,code:e.key,kind:"중복",why:"같은 제품코드, 확인일이 더 오래됨("+e.dt+") → "+v.dt+" 남김"});m.set(v.key,v)}else{log.push({no:v.no,code:v.key,kind:"중복",why:"같은 제품코드, "+(v.dt<e.dt?"확인일이 더 오래됨":"확인일 같음, 먼저 나온 줄 남김")})}});
 const list=[...m.values()].sort((a,b)=>b.d-a.d||(a.key<b.key?-1:a.key>b.key?1:0));
 const asOf=list.reduce((s,x)=>x.dt>s?x.dt:s,"");
 return {n:rows.length,x:log.filter(l=>l.kind=="제외").length,y:log.filter(l=>l.kind=="중복").length,k:list.length,list,log:log.sort((a,b)=>a.no-b.no),asOf}}

const api={CT,plan,LIM,parseCSV,okDate,processData};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Rules=api;
})(typeof window!=='undefined'?window:globalThis);
