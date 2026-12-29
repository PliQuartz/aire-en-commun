"""Recouper le comptage, les cellules et les deux CSV par balayage horizontal."""
import csv
from collections import Counter
from fractions import Fraction as F
from math import ceil, floor, lcm
from pathlib import Path

import compter
import decouper

CAS = [(9, k) for k in (0, 128, 64, 32, 16, 8, 6, 4, 3, 2)] + [(8, 0)]


def exiger(test, objet):
    if not test:
        raise AssertionError(objet)


def triangle(m, k):
    t = F(1, k) if k else F(0)
    x = F(m, 2)*(1-t*t)/(1+t*t)
    y = m*t/(1+t*t)
    return [(F(0), F(0)), (x, y), (-y, x)]


def intervalles(tri, y):
    """Intersection de chaque ligne horizontale de pas 1/2 avec les 3 segments."""
    lignes = []
    debut = ceil(2*(min(b for a, b in tri)-y))
    fin = floor(2*(max(b for a, b in tri)-y))
    for j in range(debut, fin+1):
        v = y + F(j, 2)
        bornes = []
        for h, (x1, y1) in enumerate(tri):
            x2, y2 = tri[h-1]
            if min(y1, y2) <= v <= max(y1, y2):
                if y1 == y2:
                    bornes.extend((x1, x2))
                else:
                    bornes.append(x1+(v-y1)*(x2-x1)/(y2-y1))
        lignes.append((j, 2*min(bornes), 2*max(bornes)))
    return lignes


def scanner(lignes, x):
    effectifs = [0]*4
    for j, gauche, droite in lignes:
        for i in range(ceil(gauche-2*x), floor(droite-2*x)+1):
            effectifs[2*(j & 1)+(i & 1)] += 1
    return tuple(effectifs)


def cumul(m, comptes, poids, etat):
    vrai = F(m*m, 8)
    fin = abs(F(sum(comptes), 4)-vrai)
    pertes = 0
    for n in comptes:
        debut = abs(n-vrai)
        indice = 0 if debut > fin else 1 if debut == fin else 2
        pertes += indice == 2
        etat[indice] += poids
        etat[3] += debut*poids
        etat[4] += fin*poids
    exiger(pertes < 4, ("quatre pertes", comptes))


def projections(tri):
    """Dans l'unité du pas fin, axes des grilles et normales du triangle."""
    t = [(2*x, 2*y) for x, y in tri]
    a, b = t[1]
    den = lcm(a.denominator, b.denominator)
    h, v = int(den*a), int(den*b)
    axes = []
    for x, y in [(1, 0), (0, 1), (h, v), (-v, h), (h-v, v+h)]:
        p = [x*s+y*r for s, r in t]
        axes.append((x, y, min(p), max(p)))
    return axes


def certifier_comptes(poly, axes):
    """Certificat valable dans tout l'intérieur, sans point représentatif."""
    domaines, entiers = [], []
    for a, b, debut, fin in axes:
        p = [a*s+b*t for s, t in poly]
        # Une translation entière (i,j) ajoute d = a*i+b*j à la projection.
        # Pour entrer dans le triangle, son intervalle doit chevaucher le sien.
        domaines.append(range(floor(debut-max(p))+1, ceil(fin-min(p))))
        # Intervalle plus étroit où la projection entière reste dans le triangle.
        entiers.append(range(ceil(debut-min(p)), floor(fin-max(p))+1))
    comptes = [0]*4
    a, b = axes[2][:2]
    for i in domaines[0]:
        for j in domaines[1]:
            u, v = a*i+b*j, -b*i+a*j
            if u not in domaines[2] or v not in domaines[3] or u+v not in domaines[4]:
                continue  # Une projection séparée suffit à exclure le point.
            # Les trois projections contenues suffisent à inclure tout le polygone.
            exiger(u in entiers[2] and v in entiers[3] and u+v in entiers[4],
                   ("présence non certifiée", i, j, poly))
            comptes[2*(j & 1)+(i & 1)] += 1
    return tuple(comptes)


def certifier_jointures(aretes):
    """Les arêtes intérieures s'annulent deux à deux. Reste un tour du carré."""
    bord = [[] for _ in range(4)]
    for (p, q), n in aretes.items():
        exiger(n == 1, "arête redoublée")
        if (q, p) in aretes:
            continue
        x, y = p
        u, v = q
        if y == v == 0:
            bord[0].append((x, u))
        elif x == u == 1:
            bord[1].append((y, v))
        elif y == v == 1:
            bord[2].append((u, x))
        elif x == u == 0:
            bord[3].append((v, y))
        else:
            raise AssertionError(("jointure ouverte", p, q))
    for segments in bord:
        position = 0
        for debut, fin in sorted(segments):
            exiger(position == debut < fin, "bord incohérent")
            position = fin
        exiger(position == 1, "bord incomplet")


def verifier_cellule(tri, poly, comptes, poids, grille, axes, aretes):
    # Centre intérieur et somme des aires des triangles qui en partent.
    s, t = (sum(v)/len(poly) for v in zip(*poly))
    exiger(scanner(intervalles(tri, t/2), s/2) == comptes, (s, t, comptes))
    exiger(certifier_comptes(poly, axes) == comptes, ("intérieur", s, t, comptes))
    aire = 0
    cotes = []
    for n, (x, y) in enumerate(poly):
        exiger(0 <= x <= 1 and 0 <= y <= 1, (x, y))
        u, v = poly[n-1]
        a, b, c = v-y, x-u, u*y-v*x
        det = a*s+b*t+c
        exiger(det > 0, "sommet ou orientation")
        exiger(all(a*p+b*q+c >= 0 for p, q in poly), "convexité")
        aretes[poly[n-1], poly[n]] += 1
        aire += det/2
        h = lcm(a.denominator, b.denominator, c.denominator)
        cotes.append((int(a*h), int(b*h), int(128*c*h)))
    exiger(aire == poids, ("aire", aire, poids))

    # Rattacher les décalages de la série à la cellule par ses seuls côtés.
    def axe(coordonnees, residue):
        return range(ceil((128*min(coordonnees)-residue)/4),
                     floor((128*max(coordonnees)-residue)/4)+1)
    X, Y = zip(*poly)
    for i in axe(X, 1):
        for j in axe(Y, 2):
            x, y = 4*i+1, 4*j+2
            if all(a*x+b*y+c >= 0 for a, b, c in cotes):
                exiger((x, y) not in grille, ("double classement", x, y))
                grille[x, y] = comptes


def lire(nom):
    with Path(__file__).with_name(nom).open(encoding="utf-8", newline="") as f:
        return list(csv.reader(f))[1:]


def verifier():
    placements, continu = lire("placements.csv"), lire("continu.csv")
    exiger(len(placements) == len(continu) == len(CAS), "nombre de cas")
    nb = 0
    for (m, k), ligne, ref in zip(CAS, placements, continu):
        tri = triangle(m, k)
        a, b, c = map(int, ligne[2:5])
        exiger(ligne[:2] == ref[:2] == [str(m), str(k)], "ordre des essais")
        exiger((F(m*a, 2*c), F(m*b, 2*c)) == tri[1], "direction")

        grille, total = {}, [F(0)]*5
        nombre = 0
        axes, aretes = projections(tri), Counter()
        for poly, comptes, poids in decouper.cellules(m, k):
            verifier_cellule(tri, poly, comptes, poids, grille, axes, aretes)
            cumul(m, comptes, poids/4, total)
            nombre += 1
        certifier_jointures(aretes)
        exiger(len(grille) == 1024, ("couverture", m, k))
        exiger(nombre == int(ref[2]) and sum(total[:3]) == 1, ("cellules", m, k))
        exiger(total == list(map(F, ref[3:])), ("continu", m, k))
        nb += nombre

        lignes = {y: intervalles(tri, F(y, 256)) for y in range(2, 128, 4)}
        total = [F(0)]*5
        for x, y, comptes in compter.releves(m, k):
            autre = scanner(lignes[y], F(x, 256))
            exiger(comptes == autre == grille.pop((x, y)), (m, k, x, y))
            cumul(m, autre, F(1), total)
        exiger(not grille and sum(total[:3]) == 4096, ("placements", m, k))
        total[3:] = [v/4096 for v in total[3:]]
        exiger(total == list(map(F, ligne[5:])), ("fini", m, k))

    for m, k, x, y, attendu in [
        (9, 0, 32, 64, (15, 10, 10, 10)),
        (9, 32, 32, 64, (13, 10, 10, 9)),
        (9, 8, 32, 64, (9, 10, 10, 10)),
        (8, 0, 32, 64, (10, 10, 10, 6)),
        (8, 0, 0, 0, (15, 10, 10, 10)),
    ]:
        exiger(scanner(intervalles(triangle(m, k), F(y, 256)), F(x, 256))
               == compter.quatre(m, k, x, y) == attendu, (m, k, x, y))
    exiger(continu[8][3:] == continu[9][3:], "symétrie des deux reflets")
    print(f"{len(CAS)} cas · {4096*len(CAS)} placements · {nb} cellules · 5 dessins")
    print("Jointures et intérieurs des cellules certifiés par projections exactes.")
    print("Accord des comptages, des fractions et des deux tableaux.")


if __name__ == "__main__":
    verifier()
