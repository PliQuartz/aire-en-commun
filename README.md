# L’aire en commun · Pooling area estimates

[**Essayer en français**](https://pliquartz.github.io/aire-en-commun/) · [**Try in English**](https://pliquartz.github.io/aire-en-commun/#en) · [ZIP 1.0.0](https://github.com/PliQuartz/aire-en-commun/releases/download/v1.0.0/aire-en-commun-1.0.0.zip) · [MIT](LICENSE)

[Défi A4](https://pliquartz.github.io/aire-en-commun/defi.html) · [A4 challenge](https://pliquartz.github.io/aire-en-commun/challenge.html) · [Notice](https://pliquartz.github.io/aire-en-commun/notice.html) · [Guide](https://pliquartz.github.io/aire-en-commun/guide.html)

**Four grids measure one triangle. Would you trade your own estimate for their average?** Make a prediction, slide the marks and decide whether you would still take that deal.

**Quatre grilles mesurent un triangle. Échangeriez-vous votre mesure contre leur moyenne ?** Faites un pari, déplacez les marques puis décidez si vous feriez encore le même choix.

## Try the experiment

Keep the files together and open `index.html` in a browser. Choose **English** or append `#en` to the address. No installation, account, network connection or saved session is needed. The two printable worksheets each work as a single file without scripts.

1. **K.** Each symbol belongs to one of four square grids, A to D. Adjacent circles in a row are one step apart. Count centres inside the triangle, including its edges. Each counts as one square unit on its own grid. Use **Show** to isolate a symbol. The true area is 4.5 × 4.5 ÷ 2. Which estimates would be closer if replaced with the average? Pick any combination, or choose **No grid**. Check your guess.
2. **Q.** Predict again before sliding every mark a quarter step to the left. Unlock the slider, then drag the drawing, choose **Q · ¼** or press Home on the slider. The table compares your absolute error alone and after pooling. The bar shows which side of the true area the average falls on. Keep an eye on the diagonal.
3. **Can you undo it?** Select **U · ⅛**, then press a slider arrow once. Try the opposite direction. Compare **Move the outline right** with **Move both together**. Each path starts at K. Take it to the far end before drawing a conclusion.
4. **A fresh challenge.** Set the experiment aside. Complete [Half a point on the edge](challenge.html) on screen or print it on A4. Predict V before counting it. To check U on screen, select **Slide the grids left**, then **U · ⅛** and **Count half**. Select **V** and choose **Count half** again. Changing the figure restores the original edge rule.

Use Tab, Enter or Space. Each prediction can be skipped. **Start over** clears both. Switching languages keeps the current trial. After **Back**, a page restored from memory keeps its state. A rebuilt document starts a fresh K with the answers hidden. The page saves nothing in the browser.

[Open the proof and answers in English](PROOF.md) after your trial. It includes the failed prediction for a small rotation. The counts concern these four interleaved grids with equal weights. They say nothing about arbitrary sampling schemes or the accuracy of a physical instrument.

## Faire l’essai

Gardez les fichiers ensemble et ouvrez `index.html` dans un navigateur. L’atelier fonctionne sans installation, compte ni connexion. Chaque feuille A4 fonctionne seule, sans script.

1. **K.** Chaque symbole appartient à une grille carrée de A à D. Un pas sépare deux disques voisins sur une ligne. Comptez les centres dans le triangle, bord inclus. Chacun vaut une unité carrée sur sa grille. Utilisez **Voir** pour isoler un symbole. L’aire exacte vaut 4,5 × 4,5 ÷ 2. Quelles grilles réduiraient leur écart en adoptant la moyenne ? Sélectionnez une ou plusieurs lettres, ou **Aucune grille**. Vérifiez.
2. **Q.** Refaites un pari avant de déplacer toutes les marques d’un quart de pas vers la gauche. Débloquez le curseur, puis tirez les marques, choisissez **Q · ¼** ou appuyez sur Début lorsque le curseur est actif. Le tableau donne votre distance à l’aire exacte, seul puis à quatre. La barre montre de quel côté de la cible tombe la moyenne. Surveillez la diagonale.
3. **Peut-on revenir en arrière ?** Choisissez **U · ⅛**, puis avancez d’un seul cran avec une flèche du curseur. Essayez l’autre sens. Comparez **Contour à droite** et **Déplacer le tout**. Chaque trajet repart de K. Allez jusqu’au bout pour conclure.
4. **Nouveau défi.** Mettez l’atelier de côté. Remplissez [Un demi-point sur le bord](defi.html) sur un brouillon ou sur la feuille imprimée en A4. Pariez sur V avant de le compter. Pour contrôler U à l’écran, sélectionnez **Grilles à gauche**, **U · ⅛** et **Compter ½**. Choisissez ensuite **V** et à nouveau **Compter ½**. Changer de figure rétablit la règle initiale.

Utilisez Tab, Entrée ou Espace. On peut passer chaque pari. **Recommencer** efface les deux. Changer de langue conserve l’essai. Après **Précédent**, une page restaurée depuis la mémoire conserve ses réglages. Un document reconstruit reprend en K, réponses cachées. La page ne sauvegarde rien.

[Ouvrir la preuve et les réponses en français](PREUVE.md) après l’essai. La preuve conserve la prévision réfutée sur la petite rotation. Les résultats concernent les quatre grilles emboîtées et leurs poids égaux. Ils ne préjugent ni d’autres méthodes d’échantillonnage ni de la précision d’un instrument réel.

## Reproduce · Refaire les calculs

From this folder, with Python 3.10 or later and its standard library. The optional JavaScript checks use Node.js. No dependencies to install. All commands read the included files without modifying them.

Dans ce dossier, avec Python 3.10 ou ultérieur et sa bibliothèque standard. Les contrôles JavaScript facultatifs utilisent Node.js. Aucune bibliothèque à installer. Ces commandes lisent les fichiers fournis sans les modifier.

```text
python -B quart.py --verifier
python -B compter.py --verifier
python -B decouper.py --verifier
python -B verifier.py
```

| File · Fichier | What to check · À vérifier |
|---|---|
| [cartes.csv](cartes.csv) · [quart.py](quart.py) | 17 examples and 315 settings checked by rational scanlines · 17 exemples et 315 réglages contrôlés par intersections horizontales exactes |
| [placements.csv](placements.csv) · [compter.py](compter.py) | 11 conditions, 45,056 individual estimates · 11 conditions, 45 056 mesures individuelles |
| [continu.csv](continu.csv) · [decouper.py](decouper.py) | 2,105 polygonal regions with exact weights · 2 105 régions polygonales de poids exacts |
| [verifier.py](verifier.py) | Independent check of counts and regions for the rotation study · Contrôle indépendant des comptes et des régions de la série de rotations |
| [aire.js](aire.js) · [verifier.cjs](verifier.cjs) | Compare the browser’s geometry with the Python results · Comparer la géométrie de l’atelier aux résultats Python |

```text
node verifier.cjs
python -B quart.py --tous | node verifier.cjs --tous
python -B compter.py --brut | node verifier.cjs --serie
```

For raw CSV, run `python -B quart.py --tous`, `python -B compter.py --brut` or `python -B decouper.py --detail`. View fractions as text. To report a discrepancy, include the figure, motion, slider tick, edge rule and four estimates.

Pour les CSV bruts, lancez `python -B quart.py --tous`, `python -B compter.py --brut` ou `python -B decouper.py --detail`. Ouvrez les fractions comme texte. Pour signaler un écart, précisez la figure, le mouvement, le cran, la règle de bord et les quatre mesures.

[Signaler un écart · Report a discrepancy](https://github.com/PliQuartz/aire-en-commun/issues)

Original synthetic geometry, drawings and data · Géométrie, dessins et données synthétiques d’origine · **PliQuartz**
