/* Run with “node verify-grants.cjs path/to/index.html”. Uses Node built-ins only.
   Only use with a trusted copy of the Second Look application.
   Checks arithmetic on synthetic portfolios, not real-world prediction accuracy. */
const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync(process.argv[2]||'grant/index.html','utf8').split('<script>')[1].split('function render()')[0];
const math=vm.runInNewContext(src+'\nrows=>{data=rows;return data.map(assess)}');
let seed=1234567;
const random=(max=100)=>{seed=seed*16807%2147483647;return seed%(max+1)};
const pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
const best=vals=>Math.max(...pairs.map(([i,j])=>vals[i]+vals[j]));
for(let run=0;run<10000;run++){
 const rows=[...'alpc'].map(id=>{const p=random(),q=random();return {id,pass:Math.max(p,q),fail:Math.min(p,q),time:1+random(998),q:random()}});
 const gains=math(rows),priors=rows.map(r=>r.pass*(r.q/100)+r.fail*(1-r.q/100));
 rows.forEach((r,i)=>{
 const base=best(priors),hi=best(priors.map((x,j)=>j===i?r.pass:x)),lo=best(priors.map((x,j)=>j===i?r.fail:x));
 const gain=(hi*r.q+lo*(100-r.q))/100-base;
 if(Math.abs(gain-gains[i].gain)>1e-8||Math.abs(gain/r.time-gains[i].rate)>1e-8)throw new Error(JSON.stringify({rows,gains,i,gain}));
 });
}
console.log('PASS for 40,000 checks in 10,000 reproducible portfolios against independent six-pair enumeration. Seed 1234567, tolerance 1e−8.');
