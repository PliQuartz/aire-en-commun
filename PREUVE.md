# Compter ce que l’on perd

[Retour à la manipulation](index.html) · [English proof](PROOF.md) · [Données de l’atelier](cartes.csv) · [Séries finies](placements.csv) · [Fractions exactes](continu.csv)

**Corrigé.** Pour faire vos deux paris et le [défi papier](defi.html) sans connaître les réponses, commencez par la [notice](README.md).

## Le quart de pas

K et Q mesurent le même triangle. Les deux côtés de l’angle droit valent 4,5. L’aire exacte vaut 81/8, soit 10,125. Chaque centre sur le bord compte en entier dans l’essai de départ. Les distances ci-dessous ne tiennent pas compte du signe de l’erreur.

| Carte | A · B · C · D | Moyenne | Moyenne moins aire exacte | Grilles plus proches | À égalité | Plus loin |
|---|---|---:|---:|---|---|---|
| K | 10 · 10 · 10 · 6 | 9 | −1,125 | D | — | ABC |
| Q | 15 · 10 · 10 · 10 | 11,25 | +1,125 | A | — | BCD |
| M | 10 · 10 · 10 · 6 | 9 | −1,125 | D | — | ABC |
| T | 10 · 10 · 10 · 6 | 9 | +1 | ABCD | — | — |
| R | 5 · 4 · 4 · 3 | 4 | −0,6875 | D | BC | A |
| S | 16 · 16 · 16 · 16 | 16 | 0 | — | ABCD | — |

Sur K, D passe de 4,125 à 1,125 d’erreur. Son gain de 3 compense exactement les trois pertes de 1. En Q, A passe de 4,875 à 1,125. Son gain de 3,75 dépasse les trois pertes de 1. **La même erreur finale en valeur absolue cache un changement de signe, un autre bénéficiaire et un autre bilan moyen.**

### Retrouver les neuf centres sans écran

Dans un repère orienté à droite et en haut, placez le coin du triangle à l’origine. Prenez 16 mm pour un grand pas. Tracez les deux côtés de 72 mm. Sur K, placez un disque A à 6 mm à droite et 4 mm au-dessus du coin. Complétez par pas de 8 mm dans les deux sens. Sur la première ligne, alternez A et B. Au-dessus, alternez C et D. Revenez à A et B sur la suivante. Recopiez toutes les marques sur un calque. Déplacez le calque de 4 mm vers la gauche pour Q. La distance entre deux A d’une même ligne reste 16 mm.

À la distance d vers la gauche, les centres possibles dans le triangle ont pour coordonnées

```text
x = 3/8 − d + i/2      y = 1/4 + j/2
i, j entiers ≥ 0       0 ≤ d ≤ 1/4
```

Les indices négatifs sont hors du triangle. Les couples de parités (pair, pair), (impair, pair), (pair, impair), (impair, impair) désignent respectivement A, B, C, D. La condition x + y ≤ 4,5 équivaut à **i + j ≤ 7,75 + 2d**. Pour 0 ≤ d < 1/8, les rangées contiennent 8, 7, …, 1 centres. Dès le huitième, la diagonale i + j = 8 ajoute neuf centres. Cinq ont deux indices pairs et quatre deux indices impairs. Aucun autre centre ne change de statut pendant ce trajet.

| Crans depuis K | Déplacement | Strictement dedans | Sur le bord | Moyenne, bord inclus |
|---|---:|---:|---:|---:|
| 15 | 15/128 | 36 | 0 | 9 |
| 16 · U | 1/8 | 36 | 9 | 11,25 |
| 17 | 17/128 | 45 | 0 | 11,25 |

Déplacer le seul triangle de d à droite enlève aussi d à l’abscisse de chaque point par rapport au coin. Sur le trajet K → M, forme et marques se déplacent ensemble de 3/8 à droite et 1/8 vers le bas. Soustraire les coordonnées du coin annule le mouvement. Les 121 centres visibles, y compris ceux situés à l’extérieur, coïncident après alignement. M est une répétition volontaire de K.

### Défi U et V · un demi-point suffit-il ?

Cette règle supplémentaire a été essayée après l’étude des rotations. N désigne les centres strictement intérieurs et E ceux du bord. Un sommet appartient à deux côtés mais compte une seule fois. Le poids w d’un centre du bord est appliqué sur sa grille avant de calculer la moyenne (N + wE) / 4.

| Carte | N | E | Aire exacte | Bord exclu | Demi-point | Bord inclus |
|---|---:|---:|---:|---:|---:|---:|
| U | 36 | 9 | 10,125 | 9 | 10,125 | 11,25 |
| V | 21 | 24 | 8 | 5,25 | 8,25 | 11,25 |

Sur U, les neuf centres sont tous sur la diagonale. Le demi-point donne exactement (36 + 9/2)/4. Pour V, les côtés mesurent 4 et A tombe au sommet. En demi-pas, les points intérieurs satisfont i, j ≥ 1 et i + j ≤ 7. On trouve 6 + 5 + 4 + 3 + 2 + 1 = 21. Chacun des trois côtés porte neuf centres, sommets compris. Les trois sommets ont été comptés deux fois. Il reste donc 27 − 3 = 24 centres distincts sur le bord. **Le demi-point donne 8,25 sur V, soit 0,25 de trop.** Les poids exacts requis pour ces deux cartes sont respectivement 1/2 et 11/24. Aucun poids unique appliqué uniformément aux centres du bord ne peut être exact sur les deux.

### Trois contrôles de lecture

**T** conserve le premier point de Q, avec deux côtés de longueur 4. Les mêmes 36 indices qu’en K sont retenus. Ici la cible est 8. Le compte seul ne permet donc pas de décider qui gagne sans connaître l’aire de référence.

**R** conserve le premier point de K. La base vaut 5/2 et la hauteur 15/4. La diagonale donne 3x + 2y ≤ 15/2, soit 13 + 12i + 8j ≤ 60. Le décompte par lignes donne 5, 4, 4 et 3. B et C gardent une distance de 11/16 à la cible 75/16. Sur le carré **S** de côté 4, avec les mêmes origines, l’égalité des quatre grilles correspond à l’exactitude.

## Relire les données de l’atelier

[quart.py](quart.py) coupe les polygones par des lignes horizontales en fractions exactes. [aire.js](aire.js) utilise les coordonnées entières des centres et les inégalités des côtés. [verifier.cjs](verifier.cjs) compare leurs mesures, leurs écarts et leurs verdicts. Les [commandes](README.md) couvrent 3 mouvements × 33 positions × 3 poids, plus 6 figures fixes × 3 poids, soit 315 réglages. Le vérificateur contrôle aussi les 121 centres à chacun des 99 placements mobiles. Des comptes égaux ne suffisent pas à établir la superposition. Le calcul des déplacements ne dépend pas des pixels.

Dans [cartes.csv](cartes.csv), `tick` est le nombre de crans depuis K sur 32. Un cran déplace les marques ou le contour de 1/128 de pas. Pour M, il parcourt 1/32 de la translation commune. `edge` est le poids du bord, `inside` et `boundary` sont N et E. Les colonnes A à D donnent les mesures après pondération. `area` est la cible, `pooled` la moyenne, `mean_error_before` la moyenne des distances individuelles et `error_after` la distance commune. Les trois dernières colonnes classent les lettres. Un champ vide signifie qu’aucune grille n’est dans ce groupe.

## Étude initiale des rotations

La prévision, les mesures et les cinq figures de l’étude initiale sont conservées. Les dessins 1 à 5 correspondent dans l’ordre à **Q, G32, G8, T et V** avec le bord inclus. La carte Q retrouve donc un placement déjà étudié. La translation depuis K, le test des crans voisins et les règles de bord supplémentaires sont des vérifications distinctes des onze séries ci-dessous.

## Ce que « plus juste » peut vouloir dire

Appelons S l’aire réelle et A, B, C, D les quatre comptes. Chaque grille de pas 1 donne une estimation en unités carrées. Les quatre décalages d’un demi-pas fournissent exactement les quatre classes de parité d’une grille de pas ½. Chaque ancien point est conservé une fois. La densité quadruple. Le nombre de points **dans** la figure, lui, dépend du bord.

La mesure finale F vaut (A + B + C + D)/4. Pour une table de compte N, on compare |N − S| et |F − S|. Une table perd si la seconde distance est strictement supérieure à la première.

- **Maximum de trois pertes.** F reste dans l’intervalle des quatre mesures. Un des deux bouts est au moins aussi loin de S que F. Le raisonnement utilise les quatre comptes de même poids.
- **Moyenne des distances.** Par l’inégalité triangulaire, 4|F − S| ≤ |A − S| + |B − S| + |C − S| + |D − S|. La baisse est stricte quand il y a des erreurs des deux signes. Une grande amélioration peut dépasser trois petites pertes.
- **Moyenne signée.** La moyenne des quatre erreurs avec leur signe vaut exactement F − S. Elle reste donc inchangée si les quatre tables adoptent F. Remplacer cette moyenne par une moyenne de distances change la question.

Ces affirmations portent sur un groupe avec quatre poids égaux. Elles ne garantissent aucune amélioration à une table prise isolément.

## Pourquoi 10, 10, 10 et 15 ?

Plaçons l’angle droit à l’origine, les côtés de longueur L vers la droite et vers le haut. Le point de départ de A est (x, y) avec 0 ≤ x,y < ½. B ajoute (½, 0), C ajoute (0, ½), D ajoute (½, ½). Les déplacements suivants sont entiers. Hors de ce premier carré de pas 1, les déplacements négatifs placent les points hors du triangle.

Pour une table dont le premier point est (u, v), écrivons les centres (u + i, v + j), avec i et j entiers positifs ou nuls. Dans le triangle, i + j ≤ L − u − v. Avec q la partie entière de la borne, on trouve q + 1 centres sur la ligne du bas, puis q, et ainsi de suite jusqu’à 1. Le compte vaut (q + 1)(q + 2)/2 pour q ≥ 0, et zéro sinon.

Sur le dessin 1, x = ⅛, y = ¼ et L = 4,5. Les bornes entières sont 4, 3, 3, 3. La première grille donne 5 + 4 + 3 + 2 + 1 points, chacune des autres 4 + 3 + 2 + 1.

| Position du premier point, s = x + y | A | B | C | D | F | Moyenne des distances avant | Après | Pertes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 < s ≤ ½ | 15 | 10 | 10 | 10 | 11,25 | 1,3125 | 1,125 | 3 |
| ½ < s < 1 | 10 | 10 | 10 | 6 | 9 | 1,125 | 1,125 | 3 |
| s = 0, bords inclus | 15 | 15 | 15 | 10 | 13,75 | 3,6875 | 3,625 | 1 |

Les deux premières régions ont la même aire dans le carré des décalages. L’origine isolée a une aire nulle. Si le décalage est uniforme et chaque table équiprobable, la fréquence des pertes vaut exactement 3/4. La moyenne des distances passe de **39/32 à 9/8**. Le gain moyen vaut 3/32. Dans la seconde région, l’égalité des moyennes coexiste avec trois pertes.

La série finie donne 528 groupes dans la première région et 496 dans la seconde. On retrouve les 3 072 pertes sur 4 096. La moyenne avant réunion vaut cette fois 1 251/1 024. Il serait inexact d’attribuer la valeur 1,3125 du premier dessin à toute la série.

### Un facteur qui peut grandir

Pour L = n + ½ avec n entier au moins égal à 1, posons T = n(n + 1)/2. L’aire vaut T + ⅛. Pour 0 < s ≤ ½, les comptes sont T + n + 1 et trois fois T. Pour ½ < s < 1, ils sont trois fois T et T − n. Dans les deux régions, les trois tables proches font une erreur de ⅛ et la grille commune fait une erreur de (2n + 1)/8.

L’écart de ces trois tables est donc multiplié par **2n + 1**, ce qui donne 9 pour n = 4. Ce facteur peut être arbitrairement grand dans cette famille. L’erreur finale divisée par l’aire vaut pourtant 1/(2n + 1) et tend vers zéro. L’exemple met en évidence une perte par rapport à une mesure déjà très précise. Cette généralisation est une déduction algébrique. Le calcul de cette famille décrit uniquement ces quatre grilles. Les programmes joints sont bornés aux longueurs de l’expérience.

## Le contrôle que le bord peut renverser

Pour L = 4 et s > 0, les comptes sont 10, 10, 10, 6 si s ≤ ½ et 10, 6, 6, 6 sinon. L’aire vaut 8. Toutes les distances passent de 2 à 1. C’est le dessin 4 dans le premier cas.

Au dessin 5, x = y = 0. On compte les côtés. Les comptes deviennent 15, 10, 10, 10. F vaut 11,25 et l’écart final vaut 3,25. Trois tables perdent. **Une position d’aire nulle peut être facile à choisir à la main.** Ce contrôle de bord a été ajouté après la série. Il n’entre dans aucun de ses taux.

## Orientation et échantillonnage

Le protocole fixait avant calcul le triangle aligné, les rotations codées par k = 128, 64, 32, 16, 8, 6, 4, 3, 2 et le contrôle aligné de côtés 4. Les deux rotations décisives pour la prévision étaient k = 32 et k = 8. Les autres servent à décrire les variations. Aucun nouvel angle n’a été sélectionné pour corriger le verdict.

| k | Angle en degrés, arrondi | Mesures dégradées sur 4 096 | Proportion continue, arrondie |
|---:|---:|---:|---:|
| 0 | 0 | 3 072 | 75,00 % |
| 128 | 0,90 | 2 399 | 59,00 % |
| 64 | 1,79 | 1 855 | 45,38 % |
| 32 | 3,58 | 1 041 | 25,21 % |
| 16 | 7,15 | 254 | 5,57 % |
| 8 | 14,25 | 1 106 | 27,25 % |
| 6 | 18,92 | 1 186 | 29,22 % |
| 4 | 28,07 | 352 | 8,56 % |
| 3 | 36,87 | 1 097 | 27,00 % |
| 2 | 53,13 | 1 114 | 27,00 % |

Le code 0 désigne l’alignement. Pour k positif, le cosinus et le sinus valent (k² − 1)/(k² + 1) et 2k/(k² + 1). Le triangle tourne autour de l’angle droit. L’aire et les grilles restent fixes.

**La prévision de robustesse à 3,58° est rejetée.** La distance moyenne sur les 4 096 mesures passe de 17 289/16 384 à 721/2 048. Les 1 041 pertes restent en dessous du seuil de majorité. Le découpage continu donne 2 118 503/8 405 000. À 14,25°, les 1 106 pertes sont compatibles avec la borne prévue.

Pourquoi une si petite rotation peut-elle compter ? Sur le dessin de 72 mm, l’extrémité du côté horizontal monte de 72 × 64/1 025 mm, soit près de 4,5 mm. C’est plus de la moitié de l’espacement de 8 mm de la grille commune. La rotation modifie quels centres passent le contour. Le cas aligné doit ses trois mesures proches à l’empilement des rangées en diagonale. La série ne donne ni loi monotone ni angle critique universel.

### Une mesure ou un groupe ?

| Rotation | Groupes avec 0 perte | 1 perte | 2 pertes | 3 pertes |
|---|---:|---:|---:|---:|
| 0° | 0 | 0 | 0 | 1 024 |
| 3,58° | 437 | 233 | 254 | 100 |
| 14,25° | 621 | 5 | 93 | 305 |

À 3,58° on vérifie 233 + 2 × 254 + 3 × 100 = 1 041 pertes individuelles. À 14,25° on trouve 5 + 2 × 93 + 3 × 305 = 1 106. Malgré ces effectifs individuels voisins, le nombre de groupes à trois pertes a plus que triplé. Les trois cartes de la page montrent ces 1 024 groupes dans le carré des décalages.

### Deux reflets et dix-sept mesures d’écart

Les directions (4/5, 3/5) et (3/5, 4/5) donnent des triangles en miroir par réflexion autour de l’axe vertical, après échange des deux côtés de l’angle droit. Pour 0 < x < ½, cette réflexion remplace x par ½ − x et échange A avec B, C avec D. Les distances sont permutées. La réflexion conserve les aires dans le carré des décalages. Les deux proportions continues sont donc rigoureusement égales. Le calcul donne 27/100.

Sur la série finie, x = (4i + 1)/256 devient (4(31 − i) + 3)/256. Cette seconde famille d’abscisses n’est pas dans la première. C’est ainsi que le tableau peut donner **1 097 et 1 114**. L’écart de 17 disparaît si l’on compare chaque placement à son propre reflet. Cet écart ne suffit pas à conclure à un avantage intrinsèque de l’une des deux orientations.

## Refaire le découpage exact

### Série finie

[compter.py](compter.py) choisit x = (4i + 1)/256 et y = (4j + 2)/256 pour 0 ≤ i,j ≤ 31. Les comptes A à D ont chacun un pas entier. En notant a/c et b/c le cosinus et le sinus réduits ensemble, un point (X/256, Y/256) est retenu si

```text
U = aX + bY ≥ 0
V = aY − bX ≥ 0
U + V ≤ 128mc       avec m = 2L
```

Toutes les comparaisons sont entières. Aucune marque de la série finie ne se trouve sur un bord. En effet, X vaut 1 et Y vaut 2 modulo 4, même après les demi-décalages. Pour ces directions, l’un des entiers a,b est impair et l’autre est multiple de 4. L’un de U,V est donc impair, l’autre vaut 2 modulo 4, et leur somme est impaire. Le programme vérifie également l’absence de contact. Les distances en huitièmes sont |8N − m²| pour chaque table et |2(A + B + C + D) − m²| pour le groupe.

### Tous les décalages, pondérés par l’aire

[decouper.py](decouper.py) utilise le pas fin comme unité de longueur. Les décalages deviennent (s, t) = (2x, 2y) dans le carré unité. Ici s est une coordonnée, distincte de la somme x + y utilisée pour le cas aligné.

1. Chaque point (i + s, j + t) appartient à l’une des quatre tables d’après les parités de i et j. Les deux côtés de l’angle droit ont maintenant pour longueur m. L’ensemble du triangle tient dans le disque de rayon m ≤ 9. Les indices entiers de −10 à 9 couvrent donc tout point possible.
2. Pour un point fixé, chaque côté orienté impose une inégalité linéaire en s,t. Le signe du déterminant du côté avec le vecteur vers le point indique de quel côté de la droite se trouve le point. Les trois inégalités découpent sa région de présence dans le carré.
3. Écarter les points de présence nulle en aire. Couper le carré par toutes les droites des inégalités utiles. Le programme garde les deux polygones de chaque coupe et forme les intersections en fractions exactes. Les régions finales sont convexes. Le signe de chaque inégalité y reste constant à l’intérieur.
4. Compter en un point intérieur de chaque région, ici la moyenne de ses sommets. Multiplier les résultats par l’aire de cette région, puis donner un poids de ¼ à chaque table. Les côtés des polygones ont une aire nulle. Ce calcul mesure une répartition uniforme continue, sans attribuer de poids aux cas exceptionnels du bord.
5. Vérifier que les poids valent 1 au total et que l’aire moyenne retrouvée vaut m²/8. Pour cette seconde identité, intégrer le nombre de points d’une grille de pas 1 sur toutes les translations d’un carré de pas 1 revient à additionner les aires découpées dans les carrés qui pavent le plan.

La série comporte 2 105 régions, au maximum 313 par condition. La limite fixée à 2 048 par condition n’a jamais été atteinte.

### Lecture indépendante des nombres

[verifier.py](verifier.py) reprend les polygones de [decouper.py](decouper.py) et traite leur géométrie comme une proposition à vérifier. Un premier contrôle coupe le triangle par les lignes horizontales de la grille. Il retrouve les colonnes admissibles entre les deux extrémités de chaque segment. Il vérifie les 45 056 mesures et un point intérieur de chacune des 2 105 régions. Deux contrôles supplémentaires portent sur les régions entières.

1. **Raccord des régions.** Chaque polygone est convexe, orienté dans le sens direct et contenu dans le carré. Toute arête intérieure doit apparaître exactement deux fois en sens opposés. Le reste doit parcourir une fois le contour complet du carré. Pour le voir, suivez une droite depuis l’extérieur en évitant les sommets. En franchissant une arête intérieure on sort d’une région et on entre dans une autre. Le nombre de régions qui couvrent le point reste donc égal à un dans le carré, hors des arêtes. Une triangulation depuis un point intérieur retrouve aussi chaque aire.
2. **Présence constante à l’intérieur.** Quand le décalage décrit une région P, le point d’indices (i, j) décrit la région translatée P + (i, j). On projette cette région et le triangle sur les axes horizontal, vertical et sur les trois normales aux côtés du triangle. Chaque projection donne un intervalle dont les extrêmes se lisent aux sommets. Les projections horizontale et verticale bornent d’abord tous les indices possibles. Si une des cinq projections ne se recouvre que sur une extrémité ou est disjointe, aucun point intérieur de la région translatée ne peut entrer dans le triangle. Pour tous les autres indices, le contrôle exige que les projections sur les trois normales restent entièrement dans celles du triangle. Cela place toute la région dans ses trois demi-plans. Si aucun de ces deux tests ne tranche, le programme s’arrête.

Ce contrôle exact des intervalles n’a laissé aucune présence indécise. Le vérificateur contrôle également l’affectation unique de chaque placement fini et les deux CSV sans employer la fonction de bilan des deux premiers programmes. La preuve par diagonales et la réflexion donnent deux contrôles supplémentaires sans programme.

Les positions, figures et exemples sont synthétiques. Aucun comportement humain ni aucune performance d’un instrument physique n’est inféré de ces comptes.
