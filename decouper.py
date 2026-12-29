"""Aires exactes dans le carré des décalages. Python 3.10+, bibliothèque standard."""
import argparse
from collections import Counter
from fractions import Fraction as F
from math import gcd, lcm

from compter import ESSAIS, resumer, sortie

CARRE = [(F(0), F(0)), (F(1), F(0)), (F(1), F(1)), (F(0), F(1))]
LIMITE = 2048


def evaluer(d, p):
    a, b, c = d
    return a*p[0] + b*p[1] + c


def couper(poly, d):
    """Rend les deux parties fermées d'un polygone convexe, sans morceau plat."""
    signes = [evaluer(d, p) for p in poly]
    if min(signes) >= 0:
        return poly, []
    if max(signes) <= 0:
        return [], poly
    plus, moins = [], []
    for i, (q, g) in enumerate(zip(poly, signes)):
        p, f = poly[i-1], signes[i-1]
        if f*g < 0:
            r = f/(f-g)
            croix = p[0]+r*(q[0]-p[0]), p[1]+r*(q[1]-p[1])
            plus.append(croix)
            moins.append(croix)
        if g >= 0:
            plus.append(q)
        if g <= 0:
            moins.append(q)
    return plus, moins


def aire(poly):
    return sum(poly[i-1][0]*y - poly[i-1][1]*x for i, (x, y) in enumerate(poly))/2


def primitive(d):
    g = gcd(*d)
    if d[0] < 0 or (d[0] == 0 and d[1] < 0):
        g = -g
    return tuple(v//g for v in d)


def sommets(m, k):
    """Coordonnées dans l'unité du pas fin, multipliées par h."""
    if k:
        h, x, y = 1 + k*k, m*(k*k-1), 2*m*k
    else:
        h, x, y = 1, m, 0
    return h, [(0, 0), (x, y), (-y, x)]


def plans(m, k):
    h, triangle = sommets(m, k)
    droites = set()
    candidats = []
    # Le point fin (i+s, j+t) appartient à la table déterminée par les parités.
    # Chaque côté orienté impose un demi-plan dans les paramètres s,t.
    for i in range(-10, 10):
        for j in range(-10, 10):
            tests = []
            reste = CARRE
            for n, (x, y) in enumerate(triangle):
                u, v = triangle[n-1]
                dx, dy = x-u, y-v
                d = -dy*h, dx*h, dx*(h*j-v) - dy*(h*i-u)
                valeurs = [evaluer(d, p) for p in CARRE]
                if max(valeurs) <= 0:
                    reste = []
                    break
                if min(valeurs) < 0:
                    reste, _ = couper(reste, d)
                    if not reste:
                        break
                    tests.append(d)
            if reste:
                candidats.append((i % 2 + 2*(j % 2), tests))
                droites.update(primitive(d) for d in tests)
    return sorted(droites), candidats


def cellules(m, k):
    droites, points = plans(m, k)
    morceaux = [CARRE]
    for d in droites:
        morceaux = [part for poly in morceaux for part in couper(poly, d) if part]
        if len(morceaux) > LIMITE:
            raise RuntimeError(f"Limite dépassée pour m={m}, k={k}")
    for poly in morceaux:
        # La moyenne des sommets est intérieure. Un même dénominateur
        # permet de classer tous les points sans arrondir les coordonnées.
        s, t = (sum(v)/len(poly) for v in zip(*poly))
        h = lcm(s.denominator, t.denominator)
        x, y = int(h*s), int(h*t)
        comptes = [0]*4
        for table, tests in points:
            if all(a*x + b*y + c*h > 0 for a, b, c in tests):
                comptes[table] += 1
        poids = aire(poly)
        if poids <= 0:
            raise ArithmeticError("Cellule vide ou mal orientée")
        yield poly, tuple(comptes), poids


def loi(m, k):
    hist = Counter()
    nombre = 0
    for _, comptes, poids in cellules(m, k):
        hist[comptes] += poids
        nombre += 1
    if sum(hist.values()) != 1:
        raise ArithmeticError("Aire du carré des décalages incorrecte")
    if sum(sum(c)*p for c, p in hist.items())/4 != F(m*m, 8):
        raise ArithmeticError("Aire moyenne incorrecte")
    return nombre, hist


def continu(detail=False):
    if detail:
        yield ("m", "k", "A", "B", "C", "D", "aire_des_decalages")
    else:
        yield ("m", "k", "cellules", "part_mieux", "part_egale", "part_pire",
               "erreur_absolue_moyenne_avant", "erreur_absolue_moyenne_apres")
    for m, k in ESSAIS:
        nombre, hist = loi(m, k)
        if detail:
            for comptes, poids in sorted(hist.items()):
                yield (m, k, *comptes, poids)
        else:
            mieux, egal, pire, avant, apres = resumer(m, hist)
            yield (m, k, nombre, mieux/4, egal/4, pire/4, avant, apres)


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--detail", action="store_true", help="pondérations des quatre comptes")
    p.add_argument("--verifier", action="store_true", help="relire les totaux joints")
    args = p.parse_args()
    if args.detail and args.verifier:
        p.error("Utiliser --detail et --verifier séparément")
    sortie(continu(args.detail), "continu.csv", args.verifier)
