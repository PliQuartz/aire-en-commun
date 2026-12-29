# What the average hides

[Experiment](index.html#en) · [Preuve en français](PREUVE.md) · [Workshop data](cartes.csv) · [Fixed shifts](placements.csv) · [Exact weights](continu.csv)

**Answers below.** To make both predictions and try the [worksheet](challenge.html) first, start with the [guide](README.md).

## A quarter of a step

K and Q use the same right triangle. Both legs are 4.5 steps long, so the area is 81/8 or 10.125 square units. Each of four grids gives an estimate by counting centres inside the shape, edges included. The pooled estimate is the average of the four counts.

| Card | A · B · C · D | Average | Average minus true area | Closer | Tied | Farther |
|---|---|---:|---:|---|---|---|
| K | 10 · 10 · 10 · 6 | 9 | −1.125 | D | — | ABC |
| Q | 15 · 10 · 10 · 10 | 11.25 | +1.125 | A | — | BCD |
| M | 10 · 10 · 10 · 6 | 9 | −1.125 | D | — | ABC |
| T | 10 · 10 · 10 · 6 | 9 | +1 | ABCD | — | — |
| R | 5 · 4 · 4 · 3 | 4 | −0.6875 | D | BC | A |
| S | 16 · 16 · 16 · 16 | 16 | 0 | — | ABCD | — |

On K, D’s absolute error goes from 4.125 to 1.125. Its gain of 3 exactly balances three losses of 1. On Q, A goes from 4.875 to 1.125. Its gain of 3.75 outweighs three losses of 1. **The average misses by the same amount on opposite sides of the target. A different grid benefits. Of these two placements, only Q reduces the mean absolute error.**

### Locate the nine centres by hand

Draw a horizontal leg to the right and a vertical leg upwards from a common corner. Use 16 mm per step, so each leg measures 72 mm. Join their ends. On tracing paper, place an A circle 6 mm to the right and 4 mm above the corner. Complete the row at 8 mm intervals, alternating A and B. The next row alternates C and D. Repeat in both directions. Slide the tracing paper 4 mm left for Q. Two A circles in a row remain 16 mm apart.

Let d be the distance slid to the left in steps. Relative to the corner, the centres that can enter the triangle have coordinates

```text
x = 3/8 − d + i/2     y = 1/4 + j/2
i, j integers ≥ 0     0 ≤ d ≤ 1/4
```

Negative indices fall outside. The four parity combinations (even, even), (odd, even), (even, odd), (odd, odd) label A, B, C, D respectively. The diagonal imposes x + y ≤ 4.5, or **i + j ≤ 7.75 + 2d**. For d below 1/8, the rows hold 8, 7, …, 1 centres. At exactly 1/8 the diagonal i + j = 8 brings in nine more. Five have two even indices and four have two odd indices. No other centre changes membership along this path.

| Ticks from K | Shift | Strictly inside | On the edge | Pooled, edges included |
|---|---:|---:|---:|---:|
| 15 | 15/128 | 36 | 0 | 9 |
| 16 · U | 1/8 | 36 | 9 | 11.25 |
| 17 | 17/128 | 45 | 0 | 11.25 |

Moving the outline alone to the right by d also subtracts d from the horizontal coordinates relative to the corner. Moving both grids and shape together from K to M adds 3/8 step right and 1/8 step down to everything. Subtract the corner coordinates and the motion cancels. All 121 visible centres, including those outside, coincide relative to the triangle. M deliberately repeats K.

### Can half credit work twice?

This additional edge rule was tried after the rotation study. Write N for strictly interior centres and E for centres on the perimeter. A vertex belongs to two sides but counts only once. A centre on an edge gets weight w on its own grid. The pooled estimate is (N + wE) / 4.

| Card | N | E | True area | Ignore edges | Half credit | Full credit |
|---|---:|---:|---:|---:|---:|---:|
| U | 36 | 9 | 10.125 | 9 | 10.125 | 11.25 |
| V | 21 | 24 | 8 | 5.25 | 8.25 | 11.25 |

On U all nine edge centres lie along the diagonal. Half credit gives the exact area. On V each leg is 4 steps long and an A circle sits at the right angle. In half steps, the interior points satisfy i, j ≥ 1 and i + j ≤ 7. The rows give 6 + 5 + 4 + 3 + 2 + 1 = 21. Each side contains nine centres including its endpoints. Subtract the three double-counted corners to get 27 − 3 = 24. **Half credit overshoots by 0.25 on V.** Solving for w gives 1/2 on U and 11/24 on V. A single constant weight on every edge centre cannot make both estimates exact.

### Controls

T uses Q’s grid positions but has legs of length 4. It retains the same 36 indices as K. Now the target is 8. Even a complete list of selected indices cannot tell us who benefits without the true area.

R keeps K’s grid. The base is 5/2 and the height is 15/4. The diagonal gives 3x + 2y ≤ 15/2, or 13 + 12i + 8j ≤ 60. Row counts give 5, 4, 4 and 3. B and C tie with an error of 11/16 relative to the true area of 75/16. On S, a square of side 4 at the same grid positions, all four estimates are exact.

## Four equal weights

A, B, C and D are disjoint parts of one grid with step 1/2. Point density quadruples. Each point now represents 1/4 of a square unit. For true area S and estimates A, B, C, D, set F = (A + B + C + D) / 4. A grid loses if its own absolute error is strictly smaller than |F − S|. Ties remain in the denominator.

- F lies between the smallest and largest estimates. At least one extreme lies as far from S as F, or farther. At most three grids can lose.
- The triangle inequality gives 4|F − S| ≤ |A − S| + |B − S| + |C − S| + |D − S|. The reduction is strict when the errors include both signs. The mean signed error remains F − S.

For an aligned triangle of leg length L, place A’s first circle at (x,y) in the half-open square [0,½) × [0,½). Add ½ horizontally for B, vertically for C, and both for D. On a single grid starting at (u,v), the nonnegative row and column indices must sum to at most q = floor(L − u − v). For q ≥ 0 this gives (q + 1)(q + 2)/2 centres. For negative q the count is zero.

| L = 4.5, s = x + y | A · B · C · D | Mean absolute error before | After | Losses |
|---|---|---:|---:|---:|
| 0 < s ≤ ½ | 15 · 10 · 10 · 10 | 1.3125 | 1.125 | 3 |
| ½ < s < 1 | 10 · 10 · 10 · 6 | 1.125 | 1.125 | 3 |
| s = 0, edges included | 15 · 15 · 15 · 10 | 3.6875 | 3.625 | 1 |

The first two regions have equal area. The isolated origin has zero area. With uniform continuous shifts and equal grid weights, the share of losses is 3/4 and mean absolute error drops from 39/32 to 9/8. The fixed sample has 528 groups in the first region and 496 in the second. Its mean before pooling is 1,251/1,024.

For this same four-grid construction with L = n + 1/2 and n a positive integer, let T = n(n + 1)/2. The area is T + 1/8. Away from s = 0, the row formula gives three counts equal to T and a fourth equal to T + n + 1 or T − n. The individual errors of 1/8 grow by a factor of 2n + 1 when pooled. The pooled error divided by the area is only 1/(2n + 1). The factor 9 at n = 4 compares with a very small initial error.

For L = 4 and s > 0, the estimates are 10, 10, 10, 6 or 10, 6, 6, 6. All four absolute errors fall from 2 to 1. At the origin with full edge credit, the estimates become 15, 10, 10, 10, and the pooled error is 3.25. Three grids lose. A zero-area placement is easy to choose by hand. This extra control V is outside the reported frequencies.

## The failed prediction

The five original illustrations correspond to **Q, G32, G8, T and V**, using full edge credit. Q reuses a known placement. K → Q, K → M, the neighbouring slider ticks and the extra edge rules are separate checks.

The original plan fixed an aligned triangle, the nine rotations below, and the aligned control with legs of length 4. For positive k, the cosine and sine are (k² − 1)/(k² + 1) and 2k/(k² + 1). The triangle rotates about the right angle. The grids stay put. The two rotations used to judge the prediction were k = 32 and k = 8.

| k | Degrees, rounded | Losses in 4,096 estimates | Continuous share, rounded |
|---|---:|---:|---:|
| 0 | 0 | 3,072 | 75.00% |
| 128 | 0.90 | 2,399 | 59.00% |
| 64 | 1.79 | 1,855 | 45.38% |
| 32 | 3.58 | 1,041 | 25.21% |
| 16 | 7.15 | 254 | 5.57% |
| 8 | 14.25 | 1,106 | 27.25% |
| 6 | 18.92 | 1,186 | 29.22% |
| 4 | 28.07 | 352 | 8.56% |
| 3 | 36.87 | 1,097 | 27.00% |
| 2 | 53.13 | 1,114 | 27.00% |

**I expected a majority of losses to survive the 3.58° turn. It did not.** Mean absolute error still fell from 17,289/16,384 to 721/2,048. The share of losses was 1,041/4,096 in the fixed sample and 2,118,503/8,405,000 for uniform shifts. On a drawing with 72 mm legs, the end of the horizontal leg rises by 72 × 64/1,025 mm, over half the 8 mm fine spacing. The prediction of at most half at 14.25° held, as did zero losses for the aligned length-4 sample. These observations give no universal threshold angle.

| Turn | Groups losing 0 | 1 | 2 | 3 |
|---|---:|---:|---:|---:|
| 0° | 0 | 0 | 0 | 1,024 |
| 3.58° | 437 | 233 | 254 | 100 |
| 14.25° | 621 | 5 | 93 | 305 |

There are 1,024 groups of four per orientation. These are dependent measurements. At 3.58°, 233 + 2 × 254 + 3 × 100 = 1,041. At 14.25°, 5 + 2 × 93 + 3 × 305 = 1,106. Similar individual loss rates can mask very different group outcomes.

## How to audit the numbers

[quart.py](quart.py) intersects horizontal lines with the actual segments using rational numbers. [aire.js](aire.js) uses integer inequalities. [verifier.cjs](verifier.cjs) compares their results for 3 motions × 33 ticks × 3 weights plus 6 fixed figures × 3 weights. It also checks all 121 centres on each of the 99 moving frames. Equal counts alone cannot prove that the centres coincide.

In [cartes.csv](cartes.csv), `tick` counts from K to 32. One tick moves the grids or the outline by 1/128 step, or both by 1/32 of the path to M. `edge` is the weight w. `inside` and `boundary` are N and E. A through D give the weighted estimates. Empty verdict fields indicate no matching grid.

**Fixed shifts.** [compter.py](compter.py) uses x = (4i + 1)/256 and y = (4j + 2)/256 with i,j from 0 to 31. For a centre (X/256, Y/256), reduced cosine a/c, sine b/c and m = 2L, require U = aX + bY ≥ 0, V = aY − bX ≥ 0 and U + V ≤ 128mc. No centre in this sample hits an edge. All X are 1 modulo 4 and Y are 2 modulo 4. One of a,b is odd and the other divisible by 4. One projection is odd and the other is 2 modulo 4, so the sum is odd.

**Continuous shifts.** [decouper.py](decouper.py) doubles the coordinates to use a unit square of possible shifts. Each fine-grid index pair from −10 to 9 gives three linear inequalities for membership. These bounds cover the triangles of doubled leg length at most 9. The code intersects each membership region with the square and splits the square by the relevant boundary lines, retaining rational vertices. Inside a resulting convex polygon the counts are constant. Evaluate them at the mean of the vertices and weight them by polygon area. Boundaries have area zero. The program checks that weights sum to 1 and that the weighted mean area is m²/8. The largest partition needed 313 regions, below the preset limit of 2,048 per condition.

**Independent checks.** [verifier.py](verifier.py) counts centres using horizontal sections for all 45,056 individual estimates and an interior point of every one of the 2,105 regions. It checks that interior edges cancel in opposing pairs and the remaining edges trace the unit square once. For each region translated by a candidate lattice index, projections onto both coordinate axes and the three triangle edge normals must certify either disjoint interiors or full containment in all three half-planes. An undecided case stops the check. Every fixed shift must belong to exactly one region.

**Mirror control.** The k = 3 and k = 2 triangles are reflections across the vertical axis with the legs exchanged. Reflection maps x to ½ − x for 0 < x < ½, swapping A with B and C with D. Both continuous shares are exactly 27/100. The reflection of (4i + 1)/256 is (4(31 − i) + 3)/256, absent from the original sample. This explains the difference of 17 individual losses. Matching each placement to its own reflection removes it.

The data and figures are synthetic. No user behaviour or real instrument performance was measured.
