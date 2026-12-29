/* 1 grand pas = 256. Les décisions de bord ne dépendent jamais du tracé SVG. */
"use strict";
const Aires = (() => {
  const lettres = "ABCD";
  const trajets = ["grilles", "contour", "ensemble"];
  const choix = [...trajets, "V", "T", "R", "S", "G32", "G8"];

  function figure(mode, cran=0) {
    if (!choix.includes(mode) || !Number.isInteger(cran) || cran<0 || cran>32) {
      throw new RangeError("Unknown position");
    }
    // Coordonnées du coin (ox,oy) et du premier point A (ax,ay) dans le cadre.
    const d = {mode, cran, ox:0, oy:0, ax:96, ay:64, base:1152, haut:1152,
      a:1, b:0, c:1, carre:false, carte:mode};
    if (trajets.includes(mode)) {
      if (mode==="grilles") d.ax-=2*cran;
      if (mode==="contour") d.ox+=2*cran;
      if (mode==="ensemble") {
        d.ax+=3*cran; d.ay-=cran;
        d.ox+=3*cran; d.oy-=cran;
      }
      d.carte=cran===0?"K":mode==="ensemble"?(cran===32?"M":"K–M"):
              cran===32?"Q":cran===16?"U":"K–Q";
    } else {
      if (cran!==0) throw new RangeError("Fixed figure");
      if (mode==="T" || mode==="V" || mode==="S") d.base=d.haut=1024;
      if (mode==="V") d.ax=d.ay=0;
      if (mode==="S") d.carre=true;
      if (mode==="R") {d.base=640; d.haut=960;}
      if (mode==="T" || mode==="G32" || mode==="G8") d.ax=32;
      if (mode==="G32") Object.assign(d,{a:1023,b:64,c:1025});
      if (mode==="G8") Object.assign(d,{a:63,b:16,c:65});
    }
    d.aire=d.base*d.haut/(256*256*(d.carre?1:2));
    return d;
  }

  // 1 à l'intérieur, 0 sur le contour, -1 à l'extérieur.
  function position(d,x,y) {
    const u=d.a*x+d.b*y, v=d.a*y-d.b*x;
    if (u<0 || v<0) return -1;
    const marge=d.carre?Math.min(d.base*d.c-u,d.haut*d.c-v)
      :d.base*d.haut*d.c-d.haut*u-d.base*v;
    if (marge<0) return -1;
    return u===0 || v===0 || marge===0 ? 0 : 1;
  }

  function mesurer(d,bord=2,marques=true) {
    if (![0,1,2].includes(bord)) throw new RangeError("Edge weight");
    const seuls=[0,0,0,0], points=[];
    let dedans=0, touches=0;
    // Un carré de 11 × 11 suffit aux cas alignés. Les figures inclinées
    // demandent deux colonnes de plus à gauche pour leurs sommets.
    for (let j=-1;j<=9;j++) {
      for (let i=d.b?-3:-1;i<=9;i++) {
        const X=d.ax+128*i, Y=d.ay+128*j, t=(i&1)+2*(j&1);
        const pos=position(d,X-d.ox,Y-d.oy);
        if (pos>0) dedans++;
        if (pos===0) touches++;
        const poids=pos>0?1:pos===0?bord/2:0;
        seuls[t]+=poids;
        if (marques) points.push({i,j,X,Y,t,pos,poids});
      }
    }
    const somme=dedans+touches*bord/2, commun=somme/4;
    const ecarts=seuls.map(n=>Math.abs(n-d.aire));
    const apres=Math.abs(commun-d.aire);
    const avant=ecarts.reduce((z,x)=>z+x,0)/4;
    const groupe=signe=>Array.from(lettres).filter((_,i)=>Math.sign(ecarts[i]-apres)===signe).join("");
    return {seuls,points,dedans,touches,somme,commun,ecarts,avant,apres,
      mieux:groupe(1),egal:groupe(0),pire:groupe(-1)};
  }

  function serie(mode) {
    if (!["grilles","G32","G8"].includes(mode)) throw new RangeError("Unknown angle");
    const d=figure(mode), cellules=[], histogramme=[0,0,0,0];
    let mieux=0,pire=0;
    for (let i=0;i<32;i++) for (let j=0;j<32;j++) {
      d.ax=4*i+1; d.ay=4*j+2;
      const r=mesurer(d,2,false);
      if (r.touches) throw new Error("Unexpected boundary");
      const n=r.pire.length;
      histogramme[n]++;
      pire+=n;
      mieux+=r.mieux.length;
      cellules.push({i,j,n});
    }
    return {cellules,histogramme,mieux,pire,egal:4096-mieux-pire};
  }
  return {figure,mesurer,serie,lettres,trajets,choix};
})();
if (typeof module!=="undefined") module.exports=Aires;
