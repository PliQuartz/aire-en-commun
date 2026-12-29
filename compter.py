"""Comptage direct de la série fixée. Python 3.10+, bibliothèque standard."""
import argparse
import csv
import sys
from collections import Counter
from fractions import Fraction
from math import gcd
from pathlib import Path

ORIENTATIONS = (0, 128, 64, 32, 16, 8, 6, 4, 3, 2)
ESSAIS = [(9, k) for k in ORIENTATIONS] + [(8, 0)]
D = 256  # unité de calcul = 1/256 du grand pas


def direction(k):
    if k == 0:  # code réservé au triangle aligné
        return 1, 0, 1
    a, b, c = k*k - 1, 2*k, k*k + 1
    g = gcd(a, b, c)
    return a//g, b//g, c//g


def grille(m, k, x, y, sans_contact=False):
    """Jambes m/2. Un point (p+x/D, q+y/D) par grand carré."""
    a, b, c = direction(k)
    limite = m*c*D//2
    n = 0
    # La distance à l'origine ne dépasse pas 4,5 dans le triangle.
    for p in range(-5, 5):
        X = p*D + x
        for q in range(-5, 5):
            Y = q*D + y
            u, v = a*X + b*Y, a*Y - b*X
            if u >= 0 and v >= 0 and u+v <= limite:
                if sans_contact and 0 in (u, v, limite-u-v):
                    raise ValueError("Contact avec le bord dans la série")
                n += 1
    return n


def quatre(m, k, x, y, sans_contact=False):
    return tuple(grille(m, k, x+dx, y+dy, sans_contact)
                 for dy in (0, D//2) for dx in (0, D//2))


def releves(m, k):
    for i in range(32):
        for j in range(32):
            x, y = 4*i+1, 4*j+2
            yield x, y, quatre(m, k, x, y, sans_contact=True)


def huitiemes(m, comptes):
    """L'aire exacte vaut m²/8. Toutes les distances restent entières ici."""
    ecarts = tuple(abs(8*n - m*m) for n in comptes)
    groupe = abs(2*sum(comptes) - m*m)
    if 4*groupe > sum(ecarts):
        raise ArithmeticError("Inégalité triangulaire violée")
    return ecarts, groupe


def resumer(m, hist):
    """hist associe à 4 comptes un effectif ou une aire rationnelle."""
    mieux = pareil = pire = avant = apres = 0
    for comptes, poids in hist.items():
        ecarts, groupe = huitiemes(m, comptes)
        avant += poids*sum(ecarts)
        apres += poids*4*groupe
        for e in ecarts:
            mieux += poids*(groupe < e)
            pareil += poids*(groupe == e)
            pire += poids*(groupe > e)
    n = 4*sum(hist.values())
    if mieux + pareil + pire != n:
        raise ArithmeticError("Bilan incomplet")
    return mieux, pareil, pire, Fraction(avant, 8*n), Fraction(apres, 8*n)


def serie(brut=False):
    if brut:
        yield ("m", "k", "x_256", "y_256", "A", "B", "C", "D")
    else:
        yield ("m", "k", "a", "b", "c", "mieux", "egal", "pire",
               "erreur_absolue_moyenne_avant", "erreur_absolue_moyenne_apres")
    for m, k in ESSAIS:
        if brut:
            for x, y, comptes in releves(m, k):
                yield (m, k, x, y, *comptes)
        else:
            hist = Counter(comptes for _, _, comptes in releves(m, k))
            yield (m, k, *direction(k), *resumer(m, hist))


def sortie(lignes, fichier, verifier):
    lignes = [list(map(str, l)) for l in lignes]
    if verifier:
        with Path(__file__).with_name(fichier).open(encoding="utf-8", newline="") as f:
            attendues = list(csv.reader(f))
        if lignes != attendues:
            raise SystemExit("Écart avec " + fichier)
        print(f"{fichier} · {len(lignes)-1} lignes identiques après lecture CSV")
    else:
        csv.writer(sys.stdout, lineterminator="\n").writerows(lignes)


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--brut", action="store_true", help="un relevé par origine commune")
    p.add_argument("--verifier", action="store_true", help="relire les totaux joints")
    args = p.parse_args()
    if args.brut and args.verifier:
        p.error("Utiliser --brut et --verifier séparément")
    sortie(serie(args.brut), "placements.csv", args.verifier)
