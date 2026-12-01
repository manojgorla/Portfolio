"""Parse GNS3 (.gns3) project files into structured JSON/JS for the portfolio site."""

from __future__ import annotations

import glob
import html
import json
import os
import re
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
LABS_DIR = ROOT_DIR / "labs"
DATA_DIR = ROOT_DIR / "data"
METADATA_PATH = DATA_DIR / "lab_metadata.json"

NODE_DIMENSIONS = {
    "dynamips": (66, 45),
    "ethernet_switch": (72, 32),
    "vpcs": (65, 59),
}


def classify_node(node: dict[str, Any]) -> str:
    node_type = node.get("node_type", "")
    if node_type == "ethernet_switch":
        return "switch"
    if node_type == "vpcs":
        return "pc"
    return "router"


def parse_svg_drawing(drawing: dict[str, Any]) -> dict[str, Any] | None:
    svg = drawing.get("svg", "")
    x = float(drawing.get("x", 0))
    y = float(drawing.get("y", 0))
    z = int(drawing.get("z", 0))

    width_m = re.search(r'<svg[^>]*width="([0-9.]+)"', svg)
    height_m = re.search(r'<svg[^>]*height="([0-9.]+)"', svg)
    width = float(width_m.group(1)) if width_m else 100.0
    height = float(height_m.group(1)) if height_m else 40.0

    if "<rect" in svg:
        fill_m = re.search(r'<rect[^>]*fill="([^"]+)"', svg)
        return {
            "kind": "rect",
            "x": x,
            "y": y,
            "z": z,
            "width": width,
            "height": height,
            "fill": fill_m.group(1) if fill_m else "#38bdf8",
        }

    if "<ellipse" in svg:
        fill_m = re.search(r'<ellipse[^>]*fill="([^"]+)"', svg)
        return {
            "kind": "ellipse",
            "x": x,
            "y": y,
            "z": z,
            "width": width,
            "height": height,
            "fill": fill_m.group(1) if fill_m else "#a855f7",
        }

    text_m = re.search(r"<text[^>]*>(.*?)</text>", svg, re.S)
    if text_m:
        raw_text = html.unescape(text_m.group(1)).strip()
        if not raw_text:
            return None
        lines = [line.strip() for line in raw_text.splitlines() if line.strip()]
        # Long multi-line CLI config blocks go into the CLI panel, not the canvas SVG.
        lower_raw = raw_text.lower()
        if (
            len(raw_text) > 160
            or "crypto isakmp" in lower_raw
            or "ip nat " in lower_raw
            or "access-list " in lower_raw
        ):
            return {
                "kind": "note",
                "x": x,
                "y": y,
                "text": "\n".join(line.rstrip() for line in raw_text.splitlines()).strip(),
            }
        return {
            "kind": "label",
            "x": x,
            "y": y,
            "z": z,
            "width": width,
            "height": height,
            "lines": lines,
        }

    return None


def parse_gns3_file(path: Path, metadata: dict[str, Any]) -> dict[str, Any]:
    raw = json.loads(path.read_text(encoding="utf-8"))
    slug = path.stem
    meta = metadata.get(slug, {})
    topo = raw.get("topology", {})

    nodes: list[dict[str, Any]] = []
    node_lookup: dict[str, dict[str, Any]] = {}
    for n in topo.get("nodes", []):
        ntype = n.get("node_type", "")
        w, h = NODE_DIMENSIONS.get(ntype, (60, 48))
        if n.get("width") and n.get("height"):
            w, h = float(n["width"]), float(n["height"])
        cx = float(n.get("x", 0)) + w / 2.0
        cy = float(n.get("y", 0)) + h / 2.0
        node_obj = {
            "id": n["node_id"],
            "name": n["name"],
            "role": classify_node(n),
            "nodeType": ntype,
            "platform": n.get("properties", {}).get("platform") or ("Cisco IOS" if ntype == "dynamips" else ntype.upper()),
            "x": float(n.get("x", 0)),
            "y": float(n.get("y", 0)),
            "cx": round(cx, 1),
            "cy": round(cy, 1),
            "width": w,
            "height": h,
        }
        nodes.append(node_obj)
        node_lookup[node_obj["id"]] = node_obj

    links: list[dict[str, Any]] = []
    for l in topo.get("links", []):
        endpoints = l.get("nodes", [])
        if len(endpoints) != 2:
            continue
        a, b = endpoints[0], endpoints[1]
        na = node_lookup.get(a["node_id"])
        nb = node_lookup.get(b["node_id"])
        if not na or not nb:
            continue
        links.append(
            {
                "id": l["link_id"],
                "source": na["name"],
                "sourceId": na["id"],
                "sourcePort": a.get("label", {}).get("text", "").strip(),
                "target": nb["name"],
                "targetId": nb["id"],
                "targetPort": b.get("label", {}).get("text", "").strip(),
            }
        )

    zones: list[dict[str, Any]] = []
    labels: list[dict[str, Any]] = []
    notes: list[dict[str, Any]] = []

    for dr in topo.get("drawings", []):
        parsed = parse_svg_drawing(dr)
        if not parsed:
            continue
        if parsed["kind"] in ("rect", "ellipse"):
            zones.append(parsed)
        elif parsed["kind"] == "label":
            labels.append(parsed)
        elif parsed["kind"] == "note":
            notes.append(parsed)

    # Sort notes left-to-right (e.g. R1 then R2)
    notes.sort(key=lambda item: item["x"])

    # Compute SVG viewBox bounds around nodes, zones, and labels
    xs: list[float] = []
    ys: list[float] = []
    for n in nodes:
        xs.extend([n["x"] - 30, n["x"] + n["width"] + 30])
        ys.extend([n["y"] - 30, n["y"] + n["height"] + 45])
    for z in zones:
        xs.extend([z["x"], z["x"] + z["width"]])
        ys.extend([z["y"], z["y"] + z["height"]])
    for lb in labels:
        xs.extend([lb["x"], lb["x"] + lb["width"]])
        ys.extend([lb["y"], lb["y"] + lb["height"]])

    if not xs:
        xs, ys = [0, 600], [0, 400]

    min_x = min(xs) - 35
    min_y = min(ys) - 35
    max_x = max(xs) + 35
    max_y = max(ys) + 35

    routers = sum(1 for n in nodes if n["role"] == "router")
    switches = sum(1 for n in nodes if n["role"] == "switch")
    pcs = sum(1 for n in nodes if n["role"] == "pc")

    return {
        "slug": slug,
        "fileName": path.name,
        "gns3Name": raw.get("name", slug),
        "title": meta.get("title", raw.get("name", slug)),
        "subtitle": meta.get("subtitle", "GNS3 Network Simulation Lab"),
        "category": meta.get("category", "Networking Lab"),
        "featured": bool(meta.get("featured", False)),
        "protocols": meta.get("protocols", []),
        "summary": meta.get("summary", ""),
        "highlights": meta.get("highlights", []),
        "verification": meta.get("verification", []),
        "stats": {
            "totalNodes": len(nodes),
            "routers": routers,
            "switches": switches,
            "pcs": pcs,
            "links": len(links),
        },
        "viewBox": {
            "x": round(min_x, 1),
            "y": round(min_y, 1),
            "width": round(max_x - min_x, 1),
            "height": round(max_y - min_y, 1),
        },
        "nodes": nodes,
        "links": links,
        "zones": zones,
        "labels": labels,
        "notes": [
            {
                "label": f"IOS Config Note #{idx + 1}",
                "text": note["text"],
            }
            for idx, note in enumerate(notes)
        ],
    }


def main() -> None:
    metadata: dict[str, Any] = {}
    if METADATA_PATH.exists():
        metadata = json.loads(METADATA_PATH.read_text(encoding="utf-8"))

    order = list(metadata.keys())
    gns3_paths = [Path(p) for p in glob.glob(str(LABS_DIR / "*.gns3"))]
    gns3_paths.sort(key=lambda p: (order.index(p.stem) if p.stem in order else 999, p.name))

    labs = [parse_gns3_file(p, metadata) for p in gns3_paths]

    DATA_DIR.mkdir(parents=True, exist_ok=True)
    json_path = DATA_DIR / "labs.json"
    js_path = DATA_DIR / "labs.js"

    json_text = json.dumps(labs, indent=2)
    json_path.write_text(json_text + "\n", encoding="utf-8")
    js_path.write_text(f"window.PORTFOLIO_LABS = {json_text};\n", encoding="utf-8")

    print(f"Generated {len(labs)} labs -> {json_path.name} and {js_path.name}")
    for lab in labs:
        s = lab["stats"]
        print(
            f"  - {lab['slug']}: {s['totalNodes']} nodes "
            f"({s['routers']}R/{s['switches']}S/{s['pcs']}PC), {s['links']} links, "
            f"{len(lab['notes'])} CLI notes"
        )


if __name__ == "__main__":
    main()
