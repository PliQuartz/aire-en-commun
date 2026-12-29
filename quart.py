"""Exact checks for the sliding experiment. Python 3.10+, standard library."""
from argparse import ArgumentParser
from csv import reader, writer
from fractions import Fraction as F
from pathlib import Path
import sys

LETTERS = "ABCD"
MOVES = ("grilles", "contour", "ensemble")
FIXED = ("V", "T", "R", "S", "G32", "G8")
HEADER = ("card", "move", "tick", "edge", "inside", "boundary", "A", "B", "C", "D",
          "area", "pooled", "mean_error_before", "error_after", "closer", "tied", "farther")


def require(condition, where):
    if not condition:
        raise AssertionError(where)


def scene(mode, tick=0):
    """World coordinates of A's origin and all vertices, positive y upwards."""
    if mode not in MOVES + FIXED or tick not in range(33) or (mode in FIXED and tick):
        raise ValueError((mode, tick))
    x, y, o, p = F(3, 8), F(1, 4), F(0), F(0)
    a, b, c = F(9, 2), F(0), F(9, 2)
    if mode == "grilles":
        x -= F(tick, 128)
    if mode == "contour":
        o += F(tick, 128)
    if mode == "ensemble":
        o, p = F(3 * tick, 256), -F(tick, 256)
        x, y = x + o, y + p
    if mode in ("S", "T", "V"):
        a = c = F(4)
    if mode == "V":
        x = y = F(0)
    if mode == "R":
        a, c = F(5, 2), F(15, 4)
    if mode in ("T", "G32", "G8"):
        x = F(1, 8)
    if mode in ("G32", "G8"):
        t = F(1, int(mode[1:]))
        a, b = a*(1-t*t)/(1+t*t), a*2*t/(1+t*t)
        c = a
    contour = [(o, p), (o+a, p+b)]
    if mode == "S":
        contour.append((o+a, p+c))
    contour.append((o-b, p+c))
    return (x, y), contour


def scan(grid, vertices):
    """Classify a row from its intersections with the actual line segments."""
    x, y = grid
    low, high = min(v for u,v in vertices), max(v for u,v in vertices)
    marks = {}
    for j in range(-12, 13):
        line = y + F(j, 2)
        if not low <= line <= high:
            continue
        cuts = []
        for k, (u, v) in enumerate(vertices):
            w, z = vertices[k-1]
            if min(v,z) <= line <= max(v,z):
                if v == z:
                    cuts.extend([u,w])
                else:
                    cuts.append(u + (line-v)*(w-u)/(z-v))
        left, right = min(cuts), max(cuts)
        for i in range(-12, 13):
            point = x + F(i, 2)
            if left <= point <= right:
                edge = point in (left, right) or line in (low, high)
                marks[i, j] = (LETTERS[2*(j % 2)+(i % 2)], edge)
    return marks


def measure(mode, tick, edge):
    grid, polygon = scene(mode, tick)
    area = abs(sum(x*polygon[i-1][1]-y*polygon[i-1][0] for i,(x,y) in enumerate(polygon)))/2
    counts = [F(0)]*4
    marks = scan(grid, polygon)
    boundary = 0
    for group, on in marks.values():
        counts[LETTERS.index(group)] += edge if on else 1
        boundary += on
    pooled = sum(counts)/4
    before = [abs(v-area) for v in counts]
    after = abs(pooled-area)
    groups = ["", "", ""]
    for key, value in zip(LETTERS, before):
        groups[0 if value > after else 1 if value == after else 2] += key
    require(sum(before)/4 >= after and len(groups[2]) <= 3, (mode, tick, edge))
    return (len(marks)-boundary, boundary, *counts, area, pooled, sum(before)/4, after, *groups)


def card(mode, tick):
    if mode in FIXED:
        return mode
    if tick == 0:
        return "K"
    if mode == "ensemble":
        return "M" if tick == 32 else "K-M"
    return {16:"U", 32:"Q"}.get(tick, "K-Q")


def records(full):
    yield HEADER
    stops = [("grilles", k) for k in (0,15,16,17,32)] + [("contour",32), ("ensemble",32)]
    if full:
        stops = [(mode,i) for mode in MOVES for i in range(33)]
    for mode, tick in stops + [(m,0) for m in FIXED]:
        for edge in (F(1), F(1,2), F(0)):
            values = measure(mode,tick,edge)
            if not full and edge != 1 and not values[1]:
                continue
            yield (card(mode,tick), mode, tick, edge, *values)


def check():
    with Path(__file__).with_name("cartes.csv").open(encoding="utf8",newline="") as f:
        ref = list(reader(f))
    result = [list(map(str,r)) for r in records(False)]
    require(ref == result, "cartes.csv")
    tests = {(mode,k,e):tuple(row) for _,mode,k,e,*row in list(records(True))[1:]}
    require(len(tests)==315, "Incomplete set")
    k0 = tests["grilles",0,1]
    q = tests["grilles",32,1]
    require(k0==(36,0,10,10,10,6,F(81,8),9,F(9,8),F(9,8),"D","","ABC"), "K")
    require(q==(45,0,15,10,10,10,F(81,8),F(45,4),F(21,16),F(9,8),"A","","BCD"), "Q")
    # Counts alone do not detect a small change in a relative position.
    for k in range(33):
        for mode in MOVES:
            (x,y), vertices = scene(mode,k)
            ox,oy = vertices[0]
            corner = {"grilles":(0,0), "contour":(F(k,128),0),
                      "ensemble":(F(3*k,256),-F(k,256))}[mode]
            require((ox,oy)==corner, ("Corner",mode,k))
            require([(u-ox,v-oy) for u,v in vertices]==[(0,0),(F(9,2),0),(0,F(9,2))],
                    ("Shape",mode,k))
            shift = 0 if mode=="ensemble" else F(k,128)
            require((x-ox,y-oy)==(F(3,8)-shift,F(1,4)), ("Grid",mode,k))
        for edge in (F(0),F(1,2),F(1)):
            g = tests["grilles",k,edge]
            require(g==tests["contour",k,edge], ("Opposite motions",k,edge))
            require(k0==tests["ensemble",k,edge], ("Joint shift",k))
            if k != 16:
                require(g==(k0 if k<16 else q), ("Threshold",k))
            else:
                require(g[:2]==(36,9), "U")
                require(g[2:6]==(10+5*edge,10,10,6+4*edge),"U weights")
                require(g[7]==9+F(9,4)*edge, "U estimate")
    for name, expected in [("V",(21,24)), ("T",(36,0)), ("S",(64,0)), ("R",(16,0))]:
        require(tests[name,0,1][:2]==expected,name)
    require(tests["V",0,F(1,2)][6:10]==(8,F(33,4),F(1,4),F(1,4)), "V")
    require(tests["R",0,1][-3:]==("D","BC","A"), "R")
    require(tests["G32",0,1][2:6]==(13,10,10,9), "G32")
    require(tests["G8",0,1][2:6]==(9,10,10,10), "G8")
    print(f"cartes.csv · {len(result)-1} rows · 315 settings checked by rational scanlines")
    print("33 positions, three motions, three edge rules, six fixed controls")


if __name__ == "__main__":
    p = ArgumentParser(description=__doc__)
    g = p.add_mutually_exclusive_group()
    g.add_argument("--verifier",action="store_true",help="Recompute and compare the reference data")
    g.add_argument("--tous",action="store_true",help="Write all 315 settings to standard output")
    args=p.parse_args()
    if args.verifier:
        check()
    else:
        writer(sys.stdout,lineterminator="\n").writerows(records(args.tous))
