/* Offline cross-check of the browser calculations.
   node verifier.cjs
   python -B quart.py --tous | node verifier.cjs --tous
   python -B compter.py --brut | node verifier.cjs --serie */
"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const {figure,mesurer,serie,choix,trajets}=require("./aire.js");

function number(s){
  assert.match(s,/^-?\d+(\/\d+)?$/);
  const [n,d=1]=s.split("/").map(Number);
  assert(d>0);
  return n/d;
}
function csv(file){
  return fs.readFileSync(file,"utf8").trim().split(/\r?\n/).map(s=>s.split(","));
}

function compare(rows,full){
  const [head,...body]=rows;
  assert.equal(head.join(","),"card,move,tick,edge,inside,boundary,A,B,C,D,area,pooled,mean_error_before,error_after,closer,tied,farther");
  const seen=new Set();
  for(const row of body){
    assert.equal(row.length,17);
    const [card,move,tick,weight]=row;
    const key=move+","+tick+","+weight;
    assert(!seen.has(key),key); seen.add(key);
    const d=figure(move,+tick);
    const r=mesurer(d,2*number(weight));
    assert.equal(d.carte.replace("–","-"),card,key);
    assert.deepEqual([r.dedans,r.touches,...r.seuls,d.aire,r.commun,r.avant,r.apres],row.slice(4,14).map(number),key);
    assert.deepEqual([r.mieux,r.egal,r.pire],row.slice(14),key);
    assert.equal(r.points.reduce((n,p)=>n+p.poids,0),r.somme);
  }
  if(full){
    for(const m of choix) for(let i=0;i<=(trajets.includes(m)?32:0);i++)
      for(const w of ["1","1/2","0"]) assert(seen.has([m,i,w].join(",")));
  }
  assert.equal(seen.size,full?315:17);
  console.log(seen.size+" scenes matched the rational counts and errors.");
}

// Matching totals can hide a misplaced drawing. Check every centre, including
// those outside the triangle, relative to the corner and to the fixed frame.
function geometry(){
  for(const move of ["grilles","contour","ensemble"]) for(let tick=0;tick<=32;tick++){
    const d=figure(move,tick), key=move+","+tick;
    const shift=tick/128;
    const corner=move==="ensemble"?[1.5*shift,0-shift/2]:[move==="contour"?shift:0,0];
    assert.deepEqual([d.ox/256,d.oy/256],corner,key);
    assert.deepEqual([d.base/256,d.haut/256,d.a,d.b,d.c,d.carre],[4.5,4.5,1,0,1,false],key);
    const seen=new Set(), offset=move==="ensemble"?0:shift;
    const {points}=mesurer(d);
    assert.equal(points.length,121,key);
    for(const {X,Y,i,j,t,pos} of points){
      for(const n of [i,j]) assert(Number.isInteger(n) && n>=-1 && n<=9,key);
      const x=3/8-offset+i/2, y=1/4+j/2;
      assert.deepEqual([X/256-corner[0],Y/256-corner[1]],[x,y],key);
      assert.equal(t,Math.abs(i%2)+2*Math.abs(j%2),key);
      assert.equal(pos,Math.sign(Math.min(x,y,4.5-x-y)),key);
      seen.add(i+","+j);
    }
    assert.equal(seen.size,121,key);
  }
  console.log("121 centres checked in each of 99 positions, including the joint shift.");
}

function placements(){
  const data=csv(path.join(__dirname,"placements.csv")).slice(1);
  const names=["grilles","G32","G8"];
  const hist=[[0,0,0,1024],[437,233,254,100],[621,5,93,305]];
  for(const [idx,mode] of names.entries()){
    const r=serie(mode);
    const line=data.find(l=>l[0]==="9" && l[1]===["0","32","8"][idx]);
    assert.deepEqual([r.mieux,r.egal,r.pire],line.slice(5,8).map(Number));
    assert.deepEqual(r.histogramme,hist[idx]);
  }
  console.log("3 maps of 1,024 groups matched placements.csv and the group totals.");
}

function raw(rows){
  const [head,...body]=rows;
  assert.equal(head.join(","),"m,k,x_256,y_256,A,B,C,D");
  assert.equal(body.length,11264);
  const seen=new Set();
  for(const row of body){
    const [m,k,x,y,...values]=row.map(number);
    if(m!==9 || ![0,32,8].includes(k)) continue;
    assert(x>=1 && x<=125 && x%4===1 && y>=2 && y<=126 && y%4===2);
    const key=k+","+x+","+y;
    assert(!seen.has(key),key);seen.add(key);
    const d=figure(k?"G"+k:"grilles");
    d.ax=x; d.ay=y;
    const r=mesurer(d);
    assert.equal(r.touches,0);
    assert.deepEqual(r.seuls,values,key);
  }
  assert.equal(seen.size,3072);
  console.log("12,288 individual counts matched the raw data for the three maps.");
}

if(require.main===module){
  compare(csv(path.join(__dirname,"cartes.csv")),false);
  geometry();
  placements();
  const opt=process.argv.slice(2);
  if(opt.length){
    assert(opt.length===1 && ["--tous","--serie"].includes(opt[0]));
    const rows=csv(0);
    if(opt[0]==="--tous") compare(rows,true);
    else raw(rows);
  }
}
