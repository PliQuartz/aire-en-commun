"use strict";
(() => {
  const $=id=>document.getElementById(id);
  const {lettres,figure,mesurer,serie,trajets}=Aires;
  const couleurs=["#005e52","#ad3815","#224f9a","#73346e"];
  const signes=[
    '<circle r="5.9" fill="currentColor"/>',
    '<path d="M0 -6.3L6.3 0 0 6.3 -6.3 0Z" fill="none" stroke="currentColor" stroke-width="2.7"/>',
    '<path d="M0 -7.6L6.6 3.8H-6.6Z" fill="currentColor"/>',
    '<path d="M-6.3 0H6.3M0 -6.3V6.3" fill="none" stroke="currentColor" stroke-width="3.2"/>'
  ];
  const symbole=i=>'<svg class="sym" aria-hidden="true" viewBox="-9 -9 18 18" color="'+couleurs[i]+'">'+signes[i]+'</svg>';
  const contenus=Array.from(document.querySelectorAll("[data-en]"),e=>[e,e.textContent,e.dataset.en]);
  const etatInitial=()=>({phase:0,choix:"",k:"",q:"",atteint:false,mode:"grilles",cran:0,bord:2,filtre:"*"});
  let etat=etatInitial();
  let en=location.hash==="#en";
  let glisse=null;
  const t=(fr,us)=>en?us:fr;
  const nombre=n=>en?String(n):String(n).replace(".",",");
  const noms=()=>t(["disque","losange","triangle","croix"],["circle","diamond","triangle","cross"]);
  const liste=c=>c.split("").join(", ")||t("aucune","none");
  const mobile=()=>etat.phase===2&&trajets.includes(etat.mode);
  const gauche=()=>etat.mode==="grilles";
  const tous=()=>etat.mode==="ensemble";
  const titre=c=>t("Carte ","Card ")+c;
  const code=b=>b===2?"1":b===1?"½":"0";
  const fraction=n=>n===0?"0":n===16?"⅛":n===32?"¼":n+"/128";
  const html=(id,v)=>{$(id).innerHTML=v;};
  const txt=(id,v)=>{$(id).textContent=v;};
  const voir=(id,b)=>{$(id).hidden=!b;};
  const annoncer=v=>txt("annonce",v);
  const nomsGrilles=i=>t("Grille ","Grid ")+lettres[i]+", "+noms()[i];
  const chiffrer=v=>v.map(nombre).join(" + ");
  const boutons=Array.from(lettres,(l,i)=>{
    const b=document.createElement("button");
    b.type="button";b.dataset.lettre=l;
    b.innerHTML=symbole(i)+l;
    $("paris").append(b);
    return b;
  });
  const aucune=document.createElement("button");
  aucune.type="button";aucune.dataset.lettre="-";aucune.className="vide";
  $("paris").append(aucune);

  function langue(){
    document.documentElement.lang=t("fr","en");
    document.title=t("L’aire en commun","Pooling area estimates")+" · PliQuartz";
    for(const [element,fr,us] of contenus) element.textContent=t(fr,us);
    for(const id of ["langue","langueBas"]){
      $(id).lang=t("en","fr");
      txt(id,t("English","Français"));
    }
    $("guide").href=t("notice.html","guide.html");
    $("preuve").href=t("corrige.html","answers.html");
    $("feuille").href=t("defi.html","challenge.html");
    boutons.forEach((b,i)=>b.setAttribute("aria-label",nomsGrilles(i)));
    aucune.textContent=t("Aucune grille","No grid");
    html("cle",Array.from(lettres,(l,i)=>'<span role="img" aria-label="'+nomsGrilles(i)+'">'+symbole(i)+l+'</span>').join(""));
    if($("serie").open && etat.atteint) atlas();
  }

  function commandes(){
    const s=etat;
    for(const [id,v] of [["cas",s.mode],["bord",String(s.bord)],["filtre",s.filtre]]){
      if($(id).value!==v) $(id).value=v;
    }
    for(const b of [...boutons,aucune]) b.setAttribute("aria-pressed",String(s.choix.includes(b.dataset.lettre)));
    $("verifier").setAttribute("aria-disabled",String(!s.choix));
    const el=$("pas");
    if(!mobile()){
      el.min="-32";el.max="0";el.value="0";
      el.removeAttribute("aria-valuetext");
      for(const id of ["nomPas","distance","conduite"]) txt(id,"");
      for(const id of ["gauche","milieu","droite"]){
        $(id).removeAttribute("aria-pressed");
        delete $(id).dataset.cran;
        txt(id,"");
      }
      return;
    }
    el.min=gauche()?"-32":"0"; el.max=gauche()?"0":"32";
    el.value=String(gauche()?-s.cran:s.cran);
    const nom=tous()?t("Le tout","Both"):gauche()?t("Grilles vers la gauche","Grids to the left"):t("Contour vers la droite","Outline to the right");
    const pos=tous()?s.cran+"/32 "+t("du trajet","of the way"):
      s.cran===0?t("0 pas","0 steps"):fraction(s.cran)+t(" de pas"," step");
    txt("nomPas",nom);txt("distance",pos);
    el.setAttribute("aria-valuetext",nom+" · "+pos);
    const arrets=[["gauche",gauche()?32:0],["milieu",16],["droite",gauche()?0:32]];
    for(const [id,v] of arrets){
      const bouton=$(id);
      bouton.dataset.cran=String(v);
      bouton.setAttribute("aria-pressed",String(s.cran===v));
      bouton.textContent=v===0?"K · 0":v===16?(tous()?t("Milieu","Halfway"):"U · ⅛"):(tous()?"M":"Q · ¼");
    }
    txt("conduite",tous()?
      t("K → M. Les grilles et le contour vont ensemble de ⅜ de pas à droite et ⅛ vers le bas.",
        "K → M. Grids and outline move together, ⅜ step right and ⅛ step down."):
      (gauche()?t("Glissez les marques vers la gauche.","Slide the marks left."):
        t("Glissez le triangle vers la droite.","Slide the triangle right."))+
        t(" Un cran du curseur vaut 1/128 de pas. Les boutons placent le dessin exactement.",
          " One slider tick is 1/128 of a step. The buttons set exact positions."));
  }

  function dessiner(d,r){
    const s=etat, dx=d.b?133:90, dy=425, pas=80;
    const X=q=>dx+pas*q/256, Y=q=>dy-pas*q/256;
    const x=X(d.ox), y=Y(d.oy);
    const bx=X(d.ox+d.base*d.a/d.c),by=Y(d.oy+d.base*d.b/d.c);
    const hx=X(d.ox-d.haut*d.b/d.c),hy=Y(d.oy+d.haut*d.a/d.c);
    const sommets=[[x,y],[bx,by]];
    if(d.carre) sommets.push([bx,hy]);
    sommets.push([hx,hy]);
    const filtre=s.filtre==="*"?t("Les quatre grilles","All four grids"):nomsGrilles(lettres.indexOf(s.filtre));
    const forme=d.carre?t("Carré","Square"):t("Triangle rectangle","Right triangle");
    const dimensions=nombre(d.base/256)+" × "+nombre(d.haut/256);
    const angle=d.b?t(", rotation de ",", rotated ")+nombre(d.mode==="G32"?3.58:14.25)+"°":"";
    const nom=titre(d.carte)+". "+forme+" "+dimensions+angle+". "+filtre+".";
    const detail=t("Le relevé ligne par ligne se trouve sous l’expérience.","A row-by-row reading is available below the experiment.");
    const vue=s.phase?t("Chaque centre sur le bord vaut ","Each centre on the edge counts as ")+code(s.bord)+". ":"";
    let svg='<title id="nomPlan">'+nom+'</title><desc id="descriptionPlan">'+vue+detail+'</desc>';
    svg+='<polygon class="cadre" points="'+sommets.map(p=>p.join(",")).join(" ")+'"/>';
    if(!d.b){
      svg+='<g class="mesures" text-anchor="middle" aria-hidden="true"><path class="trait" d="M'+x+' 466v10m0 -5H'+bx+'m0 -5v10M34 '+y+'h10m-5 0V'+hy+'m-5 0h10"/>'+
        '<rect x="'+((x+bx)/2-26)+'" y="457" width="52" height="27" fill="#fbfaf3"/>'+
        '<text x="'+((x+bx)/2)+'" y="477">'+nombre(d.base/256)+'</text>'+
        '<text x="19" y="'+((y+hy)/2+6)+'">'+nombre(d.haut/256)+'</text></g>';
    }
    const lignes=new Map();
    let contactsVisibles=0, entreesVisibles=0;
    const compare=s.phase===2&&["grilles","contour"].includes(s.mode)&&s.cran>=16;
    for(const p of r.points){
      const l=lettres[p.t];
      if(s.filtre!=="*"&&s.filtre!==l) continue;
      const px=X(p.X),py=Y(p.Y);
      const hauteur=p.Y-d.oy;
      if(!lignes.has(hauteur)) lignes.set(hauteur,[]);
      const ligne=lignes.get(hauteur);
      const notation=s.phase?p.pos===0?"["+l+"]":p.pos<0?"·":l:l;
      ligne.push(notation);
      const change=compare&&p.i+p.j===8&&p.i>=0&&p.j>=0;
      if(change) entreesVisibles++;
      if(p.pos===0) contactsVisibles++;
      const hors=s.phase&&p.pos<0;
      const taille=hors ? .62 : 1;
      const classe=!s.phase?"brut":p.pos>0?"interieur":p.pos===0?"limite":"exterieur";
      svg+='<g class="'+classe+'" data-grille="'+l+'" transform="translate('+px+' '+py+')" color="'+(hors?"#71847d":couleurs[p.t])+'">';
      if(s.phase&&p.pos===0) svg+='<circle class="bord" r="11"/>';
      else if(change) svg+='<circle class="entree" r="11.4"/>';
      svg+='<g transform="scale('+taille+')">'+signes[p.t]+'</g></g>';
    }
    html("plan",svg);
    $("plan").classList.toggle("bouge",mobile());
    txt("carte",titre(d.carte));
    txt("notePlan",!s.phase?
      t("Un pas sépare deux disques A voisins sur la même ligne. Comptez le centre, même sur le trait.",
        "One step separates neighbouring A circles in a row. Count the centre, even on the line."):
      (r.touches?(contactsVisibles?t("Anneaux pleins sur le bord","Filled rings on the edge")+" · "+contactsVisibles+".":
                                  t("Aucun centre visible sur le bord.","No visible centre on the edge.")):
        compare?(entreesVisibles?t("Centres entrés depuis K, entourés","New centres since K, ringed")+" · "+entreesVisibles+".":
                                 t("Aucun nouveau centre visible.","No new centre in this grid.")):
        t("Les petits signes gris sont à l’extérieur.","Small grey marks lie outside."))+
        (s.filtre!=="*"?t(" Comptes inchangés par le filtre."," Filtering does not affect counts."):""));
    const rx=nombre((d.ax-d.ox)/256),ry=nombre((d.ay-d.oy)/256);
    const origine=d.carre?t("le coin inférieur gauche","the lower left corner"):t("le sommet de l’angle droit","the right-angle vertex");
    txt("coord",nom+" "+t("Depuis ","From ")+origine+t(", un disque A est à x = ",", an A circle is at x = ")+rx+t(" et y = "," and y = ")+ry+
      t(". B ajoute ½ à x, C ajoute ½ à y, D aux deux. Répétez par pas entiers dans les deux sens.",
        ". B adds ½ to x, C adds ½ to y, D adds ½ to both. Repeat by whole steps in both directions."));
    txt("noticeLignes",t("De bas en haut et de gauche à droite. Hauteurs y mesurées depuis le coin. ","Read from bottom up and left to right. Heights y are relative to the corner. ")+
      (s.phase?t("Une lettre entre crochets touche le bord. Un point médian désigne un centre extérieur.",
        "Brackets mark edge centres. A middle dot marks an outside centre."):
        t("Toutes les marques sont indiquées, y compris celles à l’extérieur.","All marks are listed, including those outside.")));
    txt("releve",Array.from(lignes,([h,l])=>"y = "+nombre(h/256)+"   "+l.join(" ")).join("\n"));
    html("exact",dimensions+(d.carre?"":" ÷ 2")+" = <b>"+nombre(d.aire)+" "+t("u²","sq units")+"</b>");
  }

function resultat(d,r){
    const s=etat;
    voir("repere",s.phase>0);
    if(!s.phase){
      $("barre").setAttribute("width","0");
      $("barre").setAttribute("x","175");
      txt("signe","");
      for(const id of ["valeur","detail","lignes","bilan","analyse","piste","journal"]) txt(id,"");
      return;
    }
    const avant=nombre(r.avant),apres=nombre(r.apres);
    const e=r.commun-d.aire;
    txt("signe",(e>0?"+":e<0?"−":"")+nombre(Math.abs(e))+t(" u²"," sq units"));
    $("barre").setAttribute("x",String(175+50*Math.min(0,e)));
    $("barre").setAttribute("width",String(50*Math.abs(e)));
    html("valeur",nombre(r.commun)+" <small>"+t("u²","sq units")+"</small>");
    const calcul=chiffrer(r.seuls);
    const bilan=e===0?t("Aire exacte","Exact area"):nombre(Math.abs(e))+(e>0?t(" au-dessus"," above"):t(" en dessous"," below"));
    html("detail","("+calcul+") ÷ 4<br><b>"+bilan+"</b>");
    // Les en-têtes du tableau restent disponibles sur l’écran étroit.
    const mot=(libelle,court="")=>'<span aria-hidden="true" data-mot="'+libelle+'" data-court="'+court+'"></span>';
    html("lignes",r.seuls.map((v,i)=>{
      const ecart=r.ecarts[i],delta=r.apres-ecart;
      const clause=delta>0?t("Plus loin","Farther"):delta<0?t("Plus près","Closer"):t("À égalité","Tied");
      return '<tr role="row"'+(s.filtre===lettres[i]?' class="ici"':'')+'><th role="rowheader" scope="row">'+symbole(i)+lettres[i]+'</th><td role="cell">'+
        mot(t("Mesure","Estimate"))+nombre(v)+'</td><td role="cell">'+mot(t("Écart","Error"),t("Écart seul","Error alone"))+
        nombre(ecart)+'</td><td role="cell">'+mot("→",t("À quatre","Pooled"))+apres+'</td><td role="cell" class="'+
        (delta>0?"perte":delta<0?"gain":"egal")+'">'+clause+'</td></tr>';
    }).join(""));
    txt("bilan",t("Erreur absolue moyenne des quatre grilles","Mean absolute error across the four grids")+" · "+avant+" → "+apres+".");
    const formule=r.touches?r.dedans+" + "+r.touches+" × "+code(s.bord)+" = "+nombre(r.somme):
      r.dedans+t(" centres à l’intérieur"," centres inside");
    txt("analyse",formule+". "+t("La moyenne vaut ","The average is ")+nombre(r.somme)+" ÷ 4."+
      (!r.touches&&s.bord!==2?t(" Aucun centre ne touche le bord."," No centre touches the edge."):""));
    const pari=(nom,choix,rep)=>{
      const dit=choix?(t("Pari ","Guess ")+nom+" · "+liste(choix==="-"?"":choix)):t("Sans pari sur ","No guess for ")+nom;
      if(!rep) return dit+t(". À vérifier en Q.",". Check at Q.");
      return dit+". "+t("Plus près","Closer")+" · "+rep+".";
    };
    const premiere=pari("K",s.k,mesurer(figure("grilles")).mieux);
    const deuxieme=s.phase===2?pari("Q",s.q,s.atteint?mesurer(figure("grilles",32)).mieux:""):"";
    html("journal","<p>"+premiere+"</p>"+(deuxieme?"<p>"+deuxieme+"</p>":""));
    if(!s.atteint){txt("piste","");return;}
    let info="";
    switch(s.mode){
      case "ensemble":
        info=t("Du coin à chaque marque, rien ne change. En M, les 121 centres ont exactement les mêmes positions par rapport au triangle qu’en K.",
          "The distance and direction from the corner to every mark stay fixed. At M all 121 centres line up with K relative to the triangle.");
        break;
      case "R":
        info=t("B et C gardent le même écart de 0,6875. Une égalité ne garantit pas une mesure exacte. Ici A s’éloigne et D se rapproche.",
          "B and C keep the same error of 0.6875. A tie need not be exact. Here A gets farther away and D gets closer.");
        break;
      case "S":
        info=t("Chaque grille donne l’aire exacte du carré. Comparez ce type d’égalité avec les deux de R.",
          "Every grid gives the exact area of the square. Compare this tie with the two ties in R.");
        break;
      case "T":
        info=t("Les quatre comptes sont les mêmes qu’en K. La cible est maintenant 8. La moyenne de 9 rapproche les quatre grilles.",
          "All four counts match K. The target is now 8. The average of 9 helps all four grids.");
        break;
      case "V":
        info=t("Le coin tombe sur un disque A. Comptez chaque sommet une seule fois. ",
          "An A circle sits at the corner. Count each vertex only once. ")+
          (s.bord===1?t("Le demi-point laisse un écart de 0,25. Essayez la même règle sur U.",
            "Half credit leaves an error of 0.25. Try the same rule on U."):
            t("Ce placement particulier est absent de la série de décalages. Comparez les trois règles de bord.",
              "This exact placement is absent from the shift sample. Compare the three edge rules."));
        break;
      case "G32":
      case "G8":
        info=t("Le triangle de Q tourne autour du coin. Les grilles restent fixes. Les angles affichés sont arrondis. Ouvrez la série de rotations plus bas pour comparer le nombre de grilles qui s’éloignent.",
          "The triangle from Q rotates about its corner while the grids stay put. The displayed angles are rounded. Open the rotation study below to compare how many grids get farther away.");
        break;
      default:
        if(s.cran===16){
          info=t("Neuf centres touchent la diagonale. Ils comptent chacun pour ","Nine centres lie on the diagonal. Each counts as ")+code(s.bord)+". "+
            (s.bord===1?t("Ici la moyenne atteint exactement la cible. Cette règle fonctionne-t-elle sur V ?",
                          "Here the average hits the target exactly. Will this rule work on V?"):
              t("Changez la règle de bord sans déplacer les marques. Quelle grille gagne maintenant ?",
                "Change the edge rule without moving the marks. Which grid benefits now?"));
        }else if(s.cran>16){
          info=t("Depuis K, cinq disques A et quatre croix D sont entrés. La moyenne passe de 9 à 11,25. L’erreur change de signe sans changer de taille. L’écart de B, C et D est multiplié par neuf.",
            "Five A circles and four D crosses have entered since K. The average goes from 9 to 11.25. The error flips sign but keeps its size. For B, C and D the absolute error grows ninefold.");
        }else{
          info=t("La moyenne est encore du même côté de la cible qu’en K. Le gain de D compense exactement les pertes de A, B et C.",
            "The average is still on the same side of the target as at K. D’s gain exactly balances the losses of A, B and C.");
        }
        if(s.cran!==16) info+=" "+t("Essayez U, puis avancez d’un seul cran.","Try U, then move a single tick.");
    }
    txt("piste",info);
  }

  function atlas(){
    if(!etat.atteint||!$("serie").open) return;
    const couleurs=["#fffef7","#aed9c6","#438c80","#103f40"];
    html("palette",couleurs.map((c,i)=>'<span><svg viewBox="0 0 1 1" aria-hidden="true"><rect width="1" height="1" fill="'+c+'"/></svg>'+
      i+(i===1?t(" perte"," loss"):t(" pertes"," losses"))+"</span>").join(""));
    const titres=t(["Aligné","3,58°","14,25°"],["Aligned","3.58°","14.25°"]);
    const images=[],lignes=[];
    ["grilles","G32","G8"].forEach((mode,k)=>{
      const r=serie(mode), chemins=["","","",""];
      for(const {i,j,n} of r.cellules) chemins[n]+="M"+i+" "+(31-j)+"h1v1h-1z";
      const legende=titres[k]+t(". Pour zéro, une, deux et trois pertes dans le groupe, les effectifs sont ",
        ". For zero, one, two and three losses per group, the numbers of groups are ")+r.histogramme.join(", ")+".";
      const carte=chemins.map((p,i)=>p?'<path d="'+p+'" fill="'+couleurs[i]+'"/>':"").join("");
      const pct=nombre((r.pire*100/4096).toFixed(2));
      images.push('<section><h3>'+titres[k]+'</h3><svg role="img" aria-label="'+legende+
        '" viewBox="0 0 32 32" shape-rendering="crispEdges">'+carte+'</svg><p><strong>'+pct+
        '%</strong> '+t("plus loin","farther")+'</p><p>'+r.pire+t(" sur 4 096"," out of 4,096")+
        '</p><p class="petit">'+r.mieux+t(" plus près · "," closer · ")+r.egal+t(" à égalité"," tied")+'</p></section>');
      lignes.push('<tr role="row"><th role="rowheader" scope="row">'+titres[k]+'</th>'+r.histogramme.map(n=>'<td role="cell">'+n+'</td>').join("")+"</tr>");
    });
    html("atlas",images.join(""));html("histogramme",lignes.join(""));
  }

function retourVocal(d,r){
    const s=etat, nom=titre(d.carte)+". "+t("Aire exacte ","True area ")+nombre(d.aire)+". ";
    if(!s.phase) return nom+$("question").textContent;
    const action=mobile()?$("pas").getAttribute("aria-valuetext")+". ":"";
    return nom+action+t("Mesures de A à D, ","Estimates A through D, ")+r.seuls.map(nombre).join(", ")+". "+
      t("Moyenne ","Average ")+nombre(r.commun)+t(". Écart commun ",". Pooled error ")+nombre(r.apres)+". "+
      t("Plus près, ","Closer, ")+liste(r.mieux)+t(". À égalité, ",". Tied, ")+liste(r.egal)+t(". Plus loin, ",". Farther, ")+liste(r.pire)+". "+
      (r.touches?r.touches+t(" sur le bord, poids "," on the edge, weight ")+code(s.bord)+". ":"")+
      (s.phase===1?$("question").textContent:!s.atteint?$("invitation").querySelector("h2").textContent:"");
  }

  function montrer(parler=true){
    const s=etat, d=figure(s.mode,s.cran), r=mesurer(d,s.bord);
    commandes();
    document.querySelector("main").classList.toggle("actif",s.phase>0);
    voir("atelier",true);voir("resultats",s.phase>0);
    voir("depart",s.phase===0);voir("suivant",s.phase===1);voir("choisir",s.phase!==2);
    voir("invitation",s.phase===2&&!s.atteint);voir("journal",s.phase>0);
    voir("mouvement",mobile());
    for(const id of ["piste","serie","raison","reglages","rejouer"]) voir(id,s.atteint);
    txt("question",s.phase===0?t("Qui gagne en K ? Plusieurs choix possibles.","Who benefits at K? Select all that apply."):t("Vos choix pour Q","Your choices for Q"));
    txt("verifier",s.phase===0?t("Vérifier en K","Check K"):t("Débloquer le curseur","Unlock the slider"));
    dessiner(d,r);resultat(d,r);
    if(parler) annoncer(retourVocal(d,r));
  }

  function viser(id){
    const c=$(id);
    c.focus({preventScroll:true});
    const cadre=c.getBoundingClientRect();
    if(cadre.top<0||cadre.bottom>innerHeight) c.scrollIntoView({block:"center",behavior:"instant"});
  }
  function choisir(l){
    if(etat.phase===2) return;
    if(l==="-") etat.choix=etat.choix==="-"?"":"-";
    else etat.choix=Array.from(lettres).filter(x=>x===l?!etat.choix.includes(x):etat.choix.includes(x)).join("");
    commandes();annoncer("");
  }
  function confirmer(sansPari){
    if(etat.phase===2) return;
    if(!sansPari&&!etat.choix){
      annoncer(t("Choisissez une ou plusieurs grilles, aucune ou passez le pari.",
        "Select one or more grids, choose no grid, or skip the guess."));
      return;
    }
    etat[etat.phase?"q":"k"]=sansPari?"":etat.choix;
    etat.phase++;etat.choix="";etat.filtre="*";
    montrer();
    viser(etat.phase===1?"resultats":"pas");
  }
  function placer(v,parler=true){
    if(!mobile()) return;
    const ancien=etat.atteint;
    etat.cran=Math.max(0,Math.min(32,Math.round(v)));
    if(etat.cran===32&&!tous()) etat.atteint=true;
    montrer(parler);
    if(parler&&!ancien&&etat.atteint) annoncer($("annonce").textContent+" "+$("piste").textContent);
  }
  function changerLangue(us,modifierAdresse){
    glisse=null;
    en=us;langue();montrer();
    if(modifierAdresse){
      try{
        const url=new URL(location.href);
        url.hash=en?"#en":"";
        history.replaceState(null,"",url.href);
      }catch{ /* La traduction reste utilisable si le fichier est en lecture seule. */ }
    }
  }
  function reprendre(){
    glisse=null;etat=etatInitial();
    for(const elt of document.querySelectorAll("details")) elt.open=false;
    for(const id of ["palette","atlas","histogramme"]) txt(id,"");
    montrer(false);
    annoncer(t("Retour à K. Les deux paris sont effacés.","Back to K. Both guesses have been cleared."));
    viser("atelier");
  }
  $("paris").addEventListener("click",e=>{
    const b=e.target.closest("button");
    if(b) choisir(b.dataset.lettre);
  });
  $("verifier").addEventListener("click",()=>confirmer(false));
  $("passer").addEventListener("click",()=>confirmer(true));
  $("filtre").addEventListener("change",e=>{
    etat.filtre=e.target.value;montrer(false);
    annoncer($("nomPlan").textContent+" "+t("Seul le dessin est filtré.","Only the drawing is filtered."));
  });
  $("cas").addEventListener("change",e=>{
    if(!etat.atteint) return;
    glisse=null;etat.mode=e.target.value;etat.cran=0;etat.bord=2;etat.filtre="*";
    montrer();
  });
  $("bord").addEventListener("change",e=>{
    if(!etat.atteint) return;
    etat.bord=Number(e.target.value);montrer();
  });
  $("pas").addEventListener("input",e=>placer(Math.abs(Number(e.target.value)),false));
  $("pas").addEventListener("change",()=>montrer());
  for(const id of ["gauche","milieu","droite"]) $(id).addEventListener("click",()=>placer(Number($(id).dataset.cran)));

  const plan=$("plan");
  plan.addEventListener("pointerdown",e=>{
    if(!mobile()||e.button!==0||glisse||!e.isPrimary) return;
    const facteur=plan.getScreenCTM()?.a;
    if(!facteur) return;
    glisse={id:e.pointerId,x:e.clientX,depart:etat.cran,pas:facteur*80*(tous()?3/8:1/4)/32*(gauche()?-1:1)};
    plan.setPointerCapture(e.pointerId);
  });
  plan.addEventListener("pointermove",e=>{
    if(!glisse||glisse.id!==e.pointerId) return;
    placer(glisse.depart+(e.clientX-glisse.x)/glisse.pas,false);
  });
  function finir(e){
    if(!glisse||glisse.id!==e.pointerId) return;
    glisse=null;
    if(plan.hasPointerCapture(e.pointerId)) plan.releasePointerCapture(e.pointerId);
    montrer();
  }
  for(const type of ["pointerup","pointercancel","lostpointercapture"]) plan.addEventListener(type,finir);

  $("serie").addEventListener("toggle",atlas);
  $("repartir").addEventListener("click",reprendre);
  for(const id of ["langue","langueBas"]) $(id).addEventListener("click",()=>changerLangue(!en,true));
  document.querySelector(".saut").addEventListener("click",e=>{
    e.preventDefault();viser("atelier");
  });
  function restaurer(){
    glisse=null;
    const us=location.hash==="#en";
    if(en!==us){en=us;langue();}
    montrer(false);
    annoncer("");
  }
  window.addEventListener("pageshow",restaurer);
  window.addEventListener("popstate",restaurer);
  window.addEventListener("hashchange",restaurer);
  langue();montrer(false);
})();
