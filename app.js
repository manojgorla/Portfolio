(function () {
  /* =========================================================
     1. Animated 3D-Depth Glowing Network Mesh Canvas
     ========================================================= */
  const TEMPLATE_PALETTES = {
    obsidian: [
      { r: 34, g: 211, b: 238 },
      { r: 124, g: 58, b: 237 },
      { r: 168, g: 85, b: 247 },
      { r: 226, g: 232, b: 240 },
    ],
    terminal: [
      { r: 16, g: 185, b: 129 },
      { r: 52, g: 211, b: 153 },
      { r: 245, g: 158, b: 11 },
      { r: 167, g: 243, b: 208 },
    ],
    blueprint: [
      { r: 37, g: 99, b: 235 },
      { r: 2, g: 132, b: 199 },
      { r: 59, g: 130, b: 246 },
      { r: 15, g: 23, b: 42 },
    ],
    aurora: [
      { r: 56, g: 189, b: 248 },
      { r: 129, g: 140, b: 248 },
      { r: 52, g: 211, b: 153 },
      { r: 224, g: 242, b: 254 },
    ],
  };

  function getActivePalette() {
    const tpl = document.body.getAttribute("data-template") || "obsidian";
    return TEMPLATE_PALETTES[tpl] || TEMPLATE_PALETTES.obsidian;
  }

  function initNetworkMesh() {
    const canvas = document.getElementById("network-mesh");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const isMobileViewport = width < 768;
    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: width * 0.5, y: height * 0.5, active: false };

    const tags = [
      "OSPF · AREA 0",
      "BGP AS 101",
      "IPsec IKEv1",
      "EIGRP 100",
      "NAT / PAT",
      "192.168.1.0/24",
      "HSRP · VRRP",
      "VLAN · SVI",
    ];

    const count = isMobileViewport
      ? Math.min(40, Math.max(24, Math.floor((width * height) / 22000)))
      : Math.min(86, Math.max(46, Math.floor((width * height) / 17000)));
    const nodes = Array.from({ length: count }, (_, idx) => {
      const depth = 0.35 + Math.random() * 0.85;
      const isHub = idx % 9 === 0;
      // Weight core router hubs subtly toward the right half so hero typography stays clean
      const x = isHub ? width * (0.48 + Math.random() * 0.48) : Math.random() * width;
      const y = isHub ? height * (0.14 + Math.random() * 0.72) : Math.random() * height;
      return {
        x,
        y,
        vx: (Math.random() - 0.5) * (isHub ? 0.16 : 0.32) * depth,
        vy: (Math.random() - 0.5) * (isHub ? 0.16 : 0.32) * depth,
        depth,
        isHub,
        tag: isHub ? tags[(idx / 9) % tags.length | 0] : "",
        radius: (isHub ? 5.2 : 2.4 + Math.random() * 4.2) * depth,
        glow: (isHub ? 32 : 16 + Math.random() * 24) * depth,
        slot: idx,
        phase: Math.random() * Math.PI * 2,
      };
    });

    // Live packets traveling between connected nodes
    const packetCount = isMobileViewport ? 8 : 16;
    const packets = Array.from({ length: packetCount }, () => ({
      from: 0,
      to: 1,
      progress: Math.random(),
      speed: 0.008 + Math.random() * 0.01,
      active: false,
    }));

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    });

    function drawTopologyRings(t, isLight, offsetX, offsetY) {
      const cx = width * 0.73 + offsetX * 0.6;
      const cy = height * 0.48 + offsetY * 0.6;
      const baseR = Math.min(width, height) * 0.36;
      const rings = [0.46, 0.74, 1.04];

      ctx.save();
      rings.forEach((mult, idx) => {
        const r = baseR * mult;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((t * 0.00008 + idx * 0.7) * (idx % 2 === 0 ? 1 : -1));
        ctx.setLineDash([6, 10]);
        ctx.strokeStyle = isLight
          ? `rgba(37, 99, 235, ${0.09 - idx * 0.015})`
          : idx === 1
            ? "rgba(139, 92, 246, 0.11)"
            : "rgba(34, 211, 238, 0.09)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });
      ctx.restore();
    }

    function drawFrame(t) {
      if (document.hidden) {
        if (!prefersReducedMotion) requestAnimationFrame(drawFrame);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const palette = getActivePalette();
      const isLight = document.body.getAttribute("data-template") === "blueprint";

      const offsetX = mouse.active ? (mouse.x - width * 0.5) * 0.025 : 0;
      const offsetY = mouse.active ? (mouse.y - height * 0.5) * 0.025 : 0;

      drawTopologyRings(t, isLight, offsetX, offsetY);

      // Update positions
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -60) n.x = width + 60;
        if (n.x > width + 60) n.x = -60;
        if (n.y < -60) n.y = height + 60;
        if (n.y > height + 60) n.y = -60;
      }

      // Build active topology edges & draw mesh links
      const maxDist = Math.min(245, Math.max(160, width * 0.17));
      const activeLinks = [];

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const ca = palette[a.slot % palette.length];
        const ax = a.x + offsetX * a.depth;
        const ay = a.y + offsetY * a.depth;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const cb = palette[b.slot % palette.length];
          const bx = b.x + offsetX * b.depth;
          const by = b.y + offsetY * b.depth;
          const dist = Math.hypot(ax - bx, ay - by);

          if (dist < maxDist) {
            activeLinks.push({ i, j, ax, ay, bx, by, ca, cb });
            const alpha = (1 - dist / maxDist) * (isLight ? 0.24 : 0.42) * Math.min(a.depth, b.depth);
            const grad = ctx.createLinearGradient(ax, ay, bx, by);
            grad.addColorStop(0, `rgba(${ca.r}, ${ca.g}, ${ca.b}, ${alpha.toFixed(3)})`);
            grad.addColorStop(1, `rgba(${cb.r}, ${cb.g}, ${cb.b}, ${alpha.toFixed(3)})`);
            ctx.strokeStyle = grad;
            ctx.lineWidth = a.isHub || b.isHub ? 1.35 : 0.95;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      // Animate live routing data packets along active links
      if (activeLinks.length > 0) {
        for (const pkt of packets) {
          if (!pkt.active || pkt.progress >= 1) {
            const pick = activeLinks[(Math.random() * activeLinks.length) | 0];
            pkt.from = pick.i;
            pkt.to = pick.j;
            pkt.progress = 0;
            pkt.speed = 0.008 + Math.random() * 0.011;
            pkt.active = true;
          } else {
            pkt.progress += pkt.speed;
          }

          const na = nodes[pkt.from];
          const nb = nodes[pkt.to];
          const ax = na.x + offsetX * na.depth;
          const ay = na.y + offsetY * na.depth;
          const bx = nb.x + offsetX * nb.depth;
          const by = nb.y + offsetY * nb.depth;
          if (Math.hypot(ax - bx, ay - by) > maxDist * 1.15) {
            pkt.active = false;
            continue;
          }

          const px = ax + (bx - ax) * pkt.progress;
          const py = ay + (by - ay) * pkt.progress;
          const tail = Math.max(0, pkt.progress - 0.14);
          const tx = ax + (bx - ax) * tail;
          const ty = ay + (by - ay) * tail;

          const pColor = palette[pkt.from % palette.length];
          const trailGrad = ctx.createLinearGradient(tx, ty, px, py);
          trailGrad.addColorStop(0, `rgba(${pColor.r}, ${pColor.g}, ${pColor.b}, 0)`);
          trailGrad.addColorStop(1, `rgba(${pColor.r}, ${pColor.g}, ${pColor.b}, ${isLight ? 0.75 : 0.95})`);
          ctx.strokeStyle = trailGrad;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(px, py);
          ctx.stroke();

          ctx.fillStyle = isLight ? `rgb(${pColor.r}, ${pColor.g}, ${pColor.b})` : "#ffffff";
          ctx.beginPath();
          ctx.arc(px, py, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw glowing bokeh nodes & router hub rings
      for (const n of nodes) {
        const px = n.x + offsetX * n.depth;
        const py = n.y + offsetY * n.depth;
        const pulse = 0.86 + 0.14 * Math.sin(t * 0.0014 + n.phase);
        const rOuter = n.glow * pulse;
        const { r, g, b } = palette[n.slot % palette.length];

        const halo = ctx.createRadialGradient(px, py, 0, px, py, rOuter);
        halo.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${((isLight ? 0.5 : 0.9) * Math.min(1, n.depth)).toFixed(3)})`);
        halo.addColorStop(0.28, `rgba(${r}, ${g}, ${b}, ${((isLight ? 0.18 : 0.38) * Math.min(1, n.depth)).toFixed(3)})`);
        halo.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(px, py, rOuter, 0, Math.PI * 2);
        ctx.fill();

        const coreAlpha = (0.7 * Math.min(1, n.depth)).toFixed(3);
        ctx.fillStyle = isLight ? `rgba(${r}, ${g}, ${b}, ${coreAlpha})` : `rgba(255, 255, 255, ${coreAlpha})`;
        ctx.beginPath();
        ctx.arc(px, py, Math.max(1.2, n.radius * 0.36), 0, Math.PI * 2);
        ctx.fill();

        if (n.isHub) {
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(isLight ? 0.35 : 0.48).toFixed(2)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(px, py, 11 * n.depth, 0, Math.PI * 2);
          ctx.stroke();

          if (n.tag) {
            ctx.font = "600 10px Consolas, monospace";
            ctx.fillStyle = isLight ? "rgba(15, 23, 42, 0.36)" : "rgba(165, 243, 252, 0.34)";
            ctx.fillText(n.tag, px + 15 * n.depth, py + 3);
          }
        }
      }

      if (!prefersReducedMotion) {
        requestAnimationFrame(drawFrame);
      }
    }

    requestAnimationFrame(drawFrame);
  }

  /* =========================================================
     2. Portfolio Labs & Interactive SVG Topology Viewer
     ========================================================= */
  const DEFAULT_VISIBLE_LABS = 4;
  const labs = Array.isArray(window.PORTFOLIO_LABS) ? window.PORTFOLIO_LABS : [];
  const labsGrid = document.getElementById("labs-grid");
  const toggleLabsBtn = document.getElementById("toggle-labs-btn");
  const labsDrawer = document.getElementById("labs-drawer");
  const labsDrawerList = document.getElementById("labs-drawer-list");
  const labsDrawerTitle = document.getElementById("labs-drawer-title");
  const labsDrawerKicker = document.getElementById("labs-drawer-kicker");
  const labsDrawerClose = document.getElementById("labs-drawer-close");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const modal = document.getElementById("topology-modal");
  const modalStage = document.getElementById("modal-svg-stage");
  const resumeModal = document.getElementById("resume-modal");

  let activeFilter = "all";
  let remainingLabs = [];
  let currentLab = null;
  let selectedNodeId = null;
  let viewTransform = { scale: 1, tx: 0, ty: 0 };

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function animateStatValue(el, target) {
    if (!el) return;
    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || target <= 0) {
      el.textContent = String(target);
      return;
    }
    const duration = 650;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function updateSummaryStats() {
    const totalDevices = labs.reduce((sum, lab) => sum + (lab.stats?.totalNodes || 0), 0);
    const totalLinks = labs.reduce((sum, lab) => sum + (lab.stats?.links || 0), 0);
    animateStatValue(document.getElementById("stat-labs"), labs.length);
    animateStatValue(document.getElementById("stat-devices"), totalDevices);
    animateStatValue(document.getElementById("stat-links"), totalLinks);
  }

  function renderNodeIcon(node) {
    const { cx, cy, role, name, id } = node;
    const isSelected = selectedNodeId === id;
    let glyph = "";

    if (role === "router") {
      glyph = `
        <circle class="node-ring" cx="${cx}" cy="${cy}" r="28" fill="none" stroke="#22d3ee" stroke-width="2.5" stroke-dasharray="4 3" />
        <circle cx="${cx}" cy="${cy}" r="21" fill="#0d2240" stroke="#22d3ee" stroke-width="2" />
        <path d="M${cx - 9} ${cy - 6} L${cx - 3} ${cy - 6} M${cx - 6} ${cy - 9} L${cx - 6} ${cy - 3}" stroke="#a5f3fc" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M${cx + 4} ${cy - 6} L${cx + 10} ${cy - 6} M${cx + 7} ${cy - 9} L${cx + 7} ${cy - 3}" stroke="#a5f3fc" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M${cx - 10} ${cy + 5} L${cx + 10} ${cy + 5} M${cx + 6} ${cy + 2} L${cx + 10} ${cy + 5} L${cx + 6} ${cy + 8}" fill="none" stroke="#34d399" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      `;
    } else if (role === "switch") {
      const isL3 = node.nodeType === "multilayer_switch";
      const strokeMain = isL3 ? "#22d3ee" : "#34d399";
      const fillMain = isL3 ? "#0c2538" : "#0b2c2a";
      glyph = `
        <rect class="node-ring" x="${cx - 30}" y="${cy - 20}" width="60" height="40" rx="10" fill="none" stroke="${strokeMain}" stroke-width="2.5" stroke-dasharray="4 3" />
        <rect x="${cx - 24}" y="${cy - 14}" width="48" height="28" rx="6" fill="${fillMain}" stroke="${strokeMain}" stroke-width="2" />
        <path d="M${cx - 14} ${cy - 4} L${cx + 14} ${cy - 4} M${cx + 10} ${cy - 7} L${cx + 14} ${cy - 4} L${cx + 10} ${cy - 1}" fill="none" stroke="#a7f3d0" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M${cx + 14} ${cy + 5} L${cx - 14} ${cy + 5} M${cx - 10} ${cy + 2} L${cx - 14} ${cy + 5} L${cx - 10} ${cy + 8}" fill="none" stroke="#22d3ee" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        ${isL3 ? `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#0c2538" stroke="#34d399" stroke-width="1.4" />` : ""}
      `;
    } else {
      glyph = `
        <rect class="node-ring" x="${cx - 25}" y="${cy - 24}" width="50" height="48" rx="10" fill="none" stroke="#8b5cf6" stroke-width="2.5" stroke-dasharray="4 3" />
        <rect x="${cx - 17}" y="${cy - 16}" width="34" height="23" rx="4" fill="#1d1445" stroke="#8b5cf6" stroke-width="1.9" />
        <rect x="${cx - 12}" y="${cy - 11}" width="24" height="13" rx="2" fill="#2e1e6b" />
        <path d="M${cx - 7} ${cy + 13} L${cx + 7} ${cy + 13} M${cx} ${cy + 7} L${cx} ${cy + 13}" stroke="#c4b5fd" stroke-width="2" stroke-linecap="round" />
      `;
    }

    const labelWidth = Math.max(52, name.length * 7.4 + 14);
    const labelX = cx - labelWidth / 2;

    return `
      <g class="topo-node ${isSelected ? "selected" : ""}" data-node-id="${escapeHtml(id)}">
        ${glyph}
        <rect x="${labelX}" y="${cy + 23}" width="${labelWidth}" height="18" rx="5" fill="#03040a" fill-opacity="0.9" stroke="rgba(148,163,184,0.22)" stroke-width="1" />
        <text x="${cx}" y="${cy + 35}" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700" font-family="Consolas, monospace">${escapeHtml(name)}</text>
      </g>
    `;
  }

  function renderTopologySvg(lab, interactive) {
    const vb = lab.viewBox;
    const nodeMap = new Map(lab.nodes.map((n) => [n.id, n]));

    const zonesMarkup = (lab.zones || [])
      .map((z) => {
        const fill = z.fill || "#22d3ee";
        if (z.kind === "ellipse") {
          const rx = z.width / 2;
          const ry = z.height / 2;
          return `<ellipse cx="${z.x + rx}" cy="${z.y + ry}" rx="${rx}" ry="${ry}" fill="${escapeHtml(fill)}" fill-opacity="0.13" stroke="${escapeHtml(fill)}" stroke-opacity="0.52" stroke-width="2" stroke-dasharray="6 4" />`;
        }
        return `<rect x="${z.x}" y="${z.y}" width="${z.width}" height="${z.height}" rx="14" fill="${escapeHtml(fill)}" fill-opacity="0.11" stroke="${escapeHtml(fill)}" stroke-opacity="0.5" stroke-width="2" />`;
      })
      .join("\n");

    const pairGroups = new Map();
    (lab.links || []).forEach((link) => {
      const key = [link.sourceId, link.targetId].sort().join("::");
      if (!pairGroups.has(key)) pairGroups.set(key, []);
      pairGroups.get(key).push(link);
    });

    const renderedBundles = new Set();
    const linksMarkup = (lab.links || [])
      .map((link) => {
        const a = nodeMap.get(link.sourceId);
        const b = nodeMap.get(link.targetId);
        if (!a || !b) return "";

        const key = [link.sourceId, link.targetId].sort().join("::");
        const group = pairGroups.get(key) || [link];
        const count = group.length;
        const idxInGroup = group.indexOf(link);

        const isHighlighted =
          interactive && selectedNodeId && (link.sourceId === selectedNodeId || link.targetId === selectedNodeId);
        const isDimmed = interactive && selectedNodeId && !isHighlighted;
        const isTrunk = a.nodeType === "multilayer_switch" && b.nodeType === "multilayer_switch";
        const isBundle = count > 1;

        if (count === 1) {
          const dx = b.cx - a.cx;
          const dy = b.cy - a.cy;
          const p1x = a.cx + dx * 0.27;
          const p1y = a.cy + dy * 0.27;
          const p2x = b.cx - dx * 0.27;
          const p2y = b.cy - dy * 0.27;

          const p1w = link.sourcePort ? Math.max(32, link.sourcePort.length * 6.1 + 10) : 32;
          const p2w = link.targetPort ? Math.max(32, link.targetPort.length * 6.1 + 10) : 32;

          const portLabels = interactive
            ? `
              ${link.sourcePort ? `<g pointer-events="none"><rect x="${p1x - p1w / 2}" y="${p1y - 9}" width="${p1w}" height="16" rx="4" fill="#060914" stroke="rgba(34,211,238,0.45)" stroke-width="1"/><text x="${p1x}" y="${p1y + 2}" text-anchor="middle" fill="#a5f3fc" font-size="9" font-family="Consolas, monospace">${escapeHtml(link.sourcePort)}</text></g>` : ""}
              ${link.targetPort ? `<g pointer-events="none"><rect x="${p2x - p2w / 2}" y="${p2y - 9}" width="${p2w}" height="16" rx="4" fill="#060914" stroke="rgba(34,211,238,0.45)" stroke-width="1"/><text x="${p2x}" y="${p2y + 2}" text-anchor="middle" fill="#a5f3fc" font-size="9" font-family="Consolas, monospace">${escapeHtml(link.targetPort)}</text></g>` : ""}
            `
            : "";

          return `
            <line
              class="topo-link ${isHighlighted ? "highlighted" : ""} ${isDimmed ? "dimmed" : ""}"
              x1="${a.cx}" y1="${a.cy}" x2="${b.cx}" y2="${b.cy}"
              stroke="${isTrunk ? "#38bdf8" : "#64748b"}" stroke-width="2.2" stroke-linecap="round"
              ${isTrunk ? 'stroke-dasharray="6 4"' : ""}
            />
            ${portLabels}
          `;
        }

        // Parallel links (e.g. EtherChannel bundles): fan out with symmetric quadratic curves
        const canonA = a.id <= b.id ? a : b;
        const canonB = a.id <= b.id ? b : a;
        const cdx = canonB.cx - canonA.cx;
        const cdy = canonB.cy - canonA.cy;
        const dist = Math.hypot(cdx, cdy) || 1;
        const nx = -cdy / dist;
        const ny = cdx / dist;
        const step = count > 4 ? 11 : 16;
        const offset = (idxInGroup - (count - 1) / 2) * step;
        const midX = (a.cx + b.cx) / 2;
        const midY = (a.cy + b.cy) / 2;
        const ctrlX = midX + nx * offset * 2;
        const ctrlY = midY + ny * offset * 2;

        let bundleLabel = "";
        if (interactive && !renderedBundles.has(key)) {
          renderedBundles.add(key);
          const tag = `${count}x EtherChannel`;
          const tagW = tag.length * 6.2 + 14;
          bundleLabel = `<g pointer-events="none"><rect x="${midX - tagW / 2}" y="${midY - 9}" width="${tagW}" height="17" rx="5" fill="#060914" stroke="rgba(52,211,153,0.55)" stroke-width="1"/><text x="${midX}" y="${midY + 3}" text-anchor="middle" fill="#6ee7b7" font-size="9.5" font-weight="700" font-family="Consolas, monospace">${escapeHtml(tag)}</text></g>`;
        }

        return `
          <path
            class="topo-link ${isHighlighted ? "highlighted" : ""} ${isDimmed ? "dimmed" : ""}"
            d="M ${a.cx} ${a.cy} Q ${ctrlX} ${ctrlY} ${b.cx} ${b.cy}"
            fill="none" stroke="${isTrunk || isBundle ? "#38bdf8" : "#64748b"}" stroke-width="2" stroke-linecap="round"
          />
          ${bundleLabel}
        `;
      })
      .join("\n");

    const labelsMarkup = (lab.labels || [])
      .map((lb) => {
        const lineHeight = 14;
        const boxHeight = Math.max(22, lb.lines.length * lineHeight + 8);
        const maxLen = Math.max(...lb.lines.map((l) => l.length), 4);
        const boxWidth = Math.max(lb.width || 0, maxLen * 7.1 + 16);
        const textLines = lb.lines
          .map(
            (line, i) =>
              `<tspan x="${lb.x + 8}" dy="${i === 0 ? 0 : lineHeight}">${escapeHtml(line)}</tspan>`
          )
          .join("");
        return `
          <g pointer-events="none">
            <rect x="${lb.x}" y="${lb.y}" width="${boxWidth}" height="${boxHeight}" rx="6" fill="#03040a" fill-opacity="0.86" stroke="rgba(148,163,184,0.28)" stroke-width="1" />
            <text x="${lb.x + 8}" y="${lb.y + 15}" fill="#fde68a" font-size="11" font-weight="700" font-family="Consolas, monospace">${textLines}</text>
          </g>
        `;
      })
      .join("\n");

    const nodesMarkup = (lab.nodes || []).map(renderNodeIcon).join("\n");
    const transformAttr = interactive
      ? `transform="translate(${viewTransform.tx} ${viewTransform.ty}) scale(${viewTransform.scale})"`
      : "";

    return `
      <svg viewBox="${vb.x} ${vb.y} ${vb.width} ${vb.height}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${escapeHtml(lab.title)} topology diagram">
        <g ${transformAttr}>
          ${zonesMarkup}
          ${linksMarkup}
          ${nodesMarkup}
          ${labelsMarkup}
        </g>
      </svg>
    `;
  }

  function renderConceptHud(lab) {
    const slug = lab.slug || "";
    let motif = "";

    if (slug.includes("ipsec")) {
      // Encrypted tunnel + security shield + key exchange ring
      motif = `
        <circle cx="200" cy="120" r="68" fill="none" stroke="rgba(34,211,238,0.28)" stroke-width="1.2" stroke-dasharray="5 6" class="hud-spin" />
        <circle cx="200" cy="120" r="46" fill="none" stroke="rgba(139,92,246,0.35)" stroke-width="1.2" />
        <path d="M200 78 L230 92 V120 C230 142 216 156 200 163 C184 156 170 142 170 120 V92 Z" fill="rgba(34,211,238,0.08)" stroke="#22d3ee" stroke-width="1.5" />
        <rect x="191" y="114" width="18" height="15" rx="3" fill="none" stroke="#34d399" stroke-width="1.5" />
        <path d="M195 114 V109 A5 5 0 0 1 205 109 V114" fill="none" stroke="#34d399" stroke-width="1.5" />
        <line x1="70" y1="120" x2="164" y2="120" stroke="rgba(34,211,238,0.45)" stroke-width="1.4" stroke-dasharray="4 4" class="hud-flow" />
        <line x1="236" y1="120" x2="330" y2="120" stroke="rgba(139,92,246,0.45)" stroke-width="1.4" stroke-dasharray="4 4" class="hud-flow" />
      `;
    } else if (slug.includes("nat")) {
      // Address translation matrix (Private -> Public NAT/PAT)
      motif = `
        <circle cx="200" cy="120" r="66" fill="none" stroke="rgba(34,211,238,0.22)" stroke-width="1" stroke-dasharray="4 6" class="hud-spin" />
        <rect x="88" y="88" width="66" height="24" rx="5" fill="rgba(34,211,238,0.08)" stroke="rgba(34,211,238,0.45)" stroke-width="1.2" />
        <rect x="88" y="128" width="66" height="24" rx="5" fill="rgba(34,211,238,0.08)" stroke="rgba(34,211,238,0.45)" stroke-width="1.2" />
        <rect x="246" y="108" width="66" height="24" rx="5" fill="rgba(139,92,246,0.12)" stroke="rgba(139,92,246,0.55)" stroke-width="1.2" />
        <path d="M154 100 C190 100, 200 120, 246 120" fill="none" stroke="#22d3ee" stroke-width="1.5" stroke-dasharray="5 4" class="hud-flow" />
        <path d="M154 140 C190 140, 200 120, 246 120" fill="none" stroke="#34d399" stroke-width="1.5" stroke-dasharray="5 4" class="hud-flow" />
        <circle cx="200" cy="120" r="14" fill="rgba(15,23,42,0.85)" stroke="#34d399" stroke-width="1.5" />
      `;
    } else if (slug.includes("hsrp") || slug.includes("vrrp")) {
      // Active / Standby Gateway Failover & Heartbeat
      motif = `
        <circle cx="200" cy="120" r="68" fill="none" stroke="rgba(52,211,153,0.28)" stroke-width="1.2" stroke-dasharray="6 6" class="hud-spin" />
        <circle cx="152" cy="100" r="18" fill="rgba(34,211,238,0.1)" stroke="#22d3ee" stroke-width="1.5" />
        <circle cx="248" cy="100" r="18" fill="rgba(139,92,246,0.1)" stroke="#8b5cf6" stroke-width="1.5" />
        <circle cx="200" cy="156" r="16" fill="rgba(52,211,153,0.12)" stroke="#34d399" stroke-width="1.5" />
        <path d="M170 100 L230 100" stroke="#34d399" stroke-width="1.6" stroke-dasharray="4 4" class="hud-flow" />
        <path d="M158 117 L190 143 M242 117 L210 143" stroke="rgba(34,211,238,0.5)" stroke-width="1.3" />
      `;
    } else if (slug.includes("sbi") || slug.includes("acl")) {
      // Isolated Dual-Domain + Firewall ACL Inspection Grid
      motif = `
        <circle cx="200" cy="120" r="70" fill="none" stroke="rgba(34,211,238,0.24)" stroke-width="1.2" stroke-dasharray="5 6" class="hud-spin" />
        <line x1="200" y1="54" x2="200" y2="186" stroke="rgba(244,63,94,0.42)" stroke-width="1.6" stroke-dasharray="4 4" />
        <rect x="110" y="88" width="60" height="64" rx="10" fill="rgba(34,211,238,0.06)" stroke="rgba(34,211,238,0.42)" stroke-width="1.2" />
        <rect x="230" y="88" width="60" height="64" rx="10" fill="rgba(139,92,246,0.08)" stroke="rgba(139,92,246,0.45)" stroke-width="1.2" />
        <circle cx="140" cy="120" r="8" fill="#22d3ee" fill-opacity="0.55" />
        <circle cx="260" cy="120" r="8" fill="#a855f7" fill-opacity="0.55" />
      `;
    } else if (slug.toLowerCase().includes("vtp") || slug.toLowerCase().includes("etherchannel")) {
      // VTP Domain Sync + Multi-Link LACP / PAgP EtherChannel Bundle
      motif = `
        <circle cx="200" cy="120" r="68" fill="none" stroke="rgba(34,211,238,0.28)" stroke-width="1.2" stroke-dasharray="5 6" class="hud-spin" />
        <circle cx="200" cy="120" r="46" fill="none" stroke="rgba(139,92,246,0.32)" stroke-width="1.1" stroke-dasharray="3 5" class="hud-spin-rev" />
        <rect x="92" y="98" width="44" height="44" rx="8" fill="rgba(52,211,153,0.1)" stroke="#34d399" stroke-width="1.5" />
        <rect x="264" y="98" width="44" height="44" rx="8" fill="rgba(34,211,238,0.1)" stroke="#22d3ee" stroke-width="1.5" />
        <path d="M136 108 Q200 84 264 108" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="5 4" class="hud-flow" />
        <line x1="136" y1="120" x2="264" y2="120" stroke="#34d399" stroke-width="1.6" stroke-dasharray="5 4" class="hud-flow" />
        <path d="M136 132 Q200 156 264 132" fill="none" stroke="#a855f7" stroke-width="1.4" stroke-dasharray="5 4" class="hud-flow" />
        <ellipse cx="200" cy="120" rx="22" ry="34" fill="none" stroke="rgba(52,211,153,0.5)" stroke-width="1.4" stroke-dasharray="4 4" />
      `;
    } else if (slug.toLowerCase().includes("bms") || slug.includes("vlan") || slug.includes("svi")) {
      // Core Multilayer Switch -> 802.1Q Trunks -> Departmental & CCTV VLANs
      motif = `
        <circle cx="200" cy="80" r="24" fill="rgba(34,211,238,0.1)" stroke="#22d3ee" stroke-width="1.5" />
        <rect x="184" y="70" width="32" height="20" rx="5" fill="#0c2538" stroke="#34d399" stroke-width="1.4" />
        <line x1="200" y1="90" x2="112" y2="152" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="5 4" class="hud-flow" />
        <line x1="200" y1="90" x2="170" y2="152" stroke="#34d399" stroke-width="1.4" stroke-dasharray="5 4" class="hud-flow" />
        <line x1="200" y1="90" x2="230" y2="152" stroke="#a855f7" stroke-width="1.4" stroke-dasharray="5 4" class="hud-flow" />
        <line x1="200" y1="90" x2="288" y2="152" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="5 4" class="hud-flow" />
        <rect x="96" y="152" width="32" height="18" rx="4" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.3" />
        <rect x="154" y="152" width="32" height="18" rx="4" fill="rgba(52,211,153,0.14)" stroke="#34d399" stroke-width="1.3" />
        <rect x="214" y="152" width="32" height="18" rx="4" fill="rgba(168,85,247,0.14)" stroke="#a855f7" stroke-width="1.3" />
        <rect x="272" y="152" width="32" height="18" rx="4" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.3" />
      `;
    } else if (slug.includes("ssh") || slug.includes("tcp")) {
      // TCP 3-Way Handshake & SSH Encrypted Channel
      motif = `
        <circle cx="200" cy="120" r="62" fill="none" stroke="rgba(34,211,238,0.24)" stroke-width="1.2" stroke-dasharray="4 5" class="hud-spin" />
        <line x1="128" y1="74" x2="128" y2="168" stroke="rgba(34,211,238,0.5)" stroke-width="1.6" />
        <line x1="272" y1="74" x2="272" y2="168" stroke="rgba(139,92,246,0.5)" stroke-width="1.6" />
        <path d="M128 90 L272 108 L128 126 L272 146" fill="none" stroke="#34d399" stroke-width="1.6" stroke-dasharray="5 4" class="hud-flow" />
      `;
    } else {
      // OSPF / BGP / EIGRP Multi-Area Core Routing Reticle
      motif = `
        <circle cx="200" cy="120" r="74" fill="none" stroke="rgba(34,211,238,0.28)" stroke-width="1.2" stroke-dasharray="6 6" class="hud-spin" />
        <circle cx="200" cy="120" r="50" fill="none" stroke="rgba(139,92,246,0.34)" stroke-width="1.2" stroke-dasharray="3 5" class="hud-spin-rev" />
        <circle cx="200" cy="120" r="24" fill="rgba(34,211,238,0.08)" stroke="#22d3ee" stroke-width="1.4" />
        <line x1="200" y1="46" x2="200" y2="194" stroke="rgba(34,211,238,0.18)" stroke-width="1" />
        <line x1="126" y1="120" x2="274" y2="120" stroke="rgba(34,211,238,0.18)" stroke-width="1" />
        <circle cx="150" cy="95" r="4.5" fill="#22d3ee" />
        <circle cx="250" cy="95" r="4.5" fill="#a855f7" />
        <circle cx="150" cy="145" r="4.5" fill="#34d399" />
        <circle cx="250" cy="145" r="4.5" fill="#22d3ee" />
      `;
    }

    return `
      <svg class="hud-svg" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="scanGrad-${escapeHtml(slug)}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="rgba(34,211,238,0)" />
            <stop offset="50%" stop-color="rgba(34,211,238,0.85)" />
            <stop offset="100%" stop-color="rgba(139,92,246,0)" />
          </linearGradient>
        </defs>
        ${motif}
        <path d="M126 74 H140 M126 74 V88 M274 74 H260 M274 74 V88 M126 166 H140 M126 166 V152 M274 166 H260 M274 166 V152" fill="none" stroke="#34d399" stroke-width="1.8" stroke-linecap="round" />
        <rect class="hud-scanline" x="80" y="118" width="240" height="2.2" fill="url(#scanGrad-${escapeHtml(slug)})" />
      </svg>
    `;
  }

  function renderLabsDrawer(list) {
    if (!labsDrawerList) return;
    if (labsDrawerTitle) {
      labsDrawerTitle.textContent = `More Topologies (${list.length})`;
    }
    if (labsDrawerKicker) {
      const scope = activeFilter === "all" ? "NETWORK" : activeFilter.toUpperCase();
      labsDrawerKicker.textContent = `REMAINING ${scope} LABS`;
    }

    labsDrawerList.innerHTML = list
      .map((lab, idx) => {
        const s = lab.stats;
        const numStr = String(DEFAULT_VISIBLE_LABS + idx + 1).padStart(2, "0");
        const protocolsHtml = (lab.protocols || [])
          .map((p) => `<span class="protocol-tag">${escapeHtml(p)}</span>`)
          .join("");
        const delayMs = Math.min(idx, 8) * 55;

        return `
          <article class="drawer-lab-card" style="--drawer-delay: ${delayMs}ms;" data-slug="${escapeHtml(lab.slug)}" data-open-lab="${escapeHtml(lab.slug)}" tabindex="0" role="button" aria-label="Inspect ${escapeHtml(lab.title)} topology">
            <div class="lab-hover-bg" aria-hidden="true">
              <div class="lab-topo-ghost">${renderTopologySvg(lab, false)}</div>
              ${renderConceptHud(lab)}
            </div>

            <span class="lab-watermark" aria-hidden="true">${numStr}</span>

            <div class="drawer-card-content">
              <div class="lab-top-meta">
                <span class="lab-index">${numStr}</span>
                <span class="lab-meta-badge">${escapeHtml(lab.category.toUpperCase())} &middot; ${s.totalNodes} NODES</span>
              </div>
              <h3>${escapeHtml(lab.title)}</h3>
              <p class="lab-subtitle">${escapeHtml(lab.subtitle)}</p>
              <p class="lab-summary">${escapeHtml(lab.summary)}</p>
              <div class="protocol-list">${protocolsHtml}</div>
              <div class="lab-footer drawer-card-foot">
                <span class="lab-status">
                  <span class="pulse-dot" aria-hidden="true"></span>
                  <span>VERIFIED &middot; ${s.links} LINKS</span>
                </span>
                <span class="lab-open-arrow" aria-hidden="true">Inspect &#8599;</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderLabs() {
    const filtered = labs.filter((lab) => {
      if (activeFilter === "all") return true;
      const needle = activeFilter.toLowerCase();
      return (lab.protocols || []).some((p) => p.toLowerCase().includes(needle));
    });

    const visibleLabs = filtered.slice(0, DEFAULT_VISIBLE_LABS);
    remainingLabs = filtered.slice(DEFAULT_VISIBLE_LABS);
    const hasRemaining = remainingLabs.length > 0;

    if (toggleLabsBtn) {
      toggleLabsBtn.hidden = !hasRemaining;
      toggleLabsBtn.setAttribute("aria-expanded", "false");
      if (hasRemaining) {
        toggleLabsBtn.textContent = `More Topologies (+${remainingLabs.length}) \u2192`;
      }
    }

    renderLabsDrawer(remainingLabs);

    labsGrid.innerHTML = visibleLabs
      .map((lab, idx) => {
        const s = lab.stats;
        const numStr = String(idx + 1).padStart(2, "0");
        const protocolsHtml = (lab.protocols || [])
          .map((p) => `<span class="protocol-tag">${escapeHtml(p)}</span>`)
          .join("");

        return `
          <article class="lab-card" data-slug="${escapeHtml(lab.slug)}" data-open-lab="${escapeHtml(lab.slug)}" tabindex="0" role="button" aria-label="Inspect ${escapeHtml(lab.title)} topology">
            <div class="lab-hover-bg" aria-hidden="true">
              <div class="lab-topo-ghost">${renderTopologySvg(lab, false)}</div>
              ${renderConceptHud(lab)}
            </div>

            <span class="lab-watermark" aria-hidden="true">${numStr}</span>

            <div class="lab-content">
              <div class="lab-top-meta">
                <span class="lab-index">${numStr}</span>
                <span class="lab-meta-badge">${escapeHtml(lab.category.toUpperCase())} &middot; ${s.totalNodes} NODES</span>
              </div>

              <h3>${escapeHtml(lab.title)}</h3>
              <p class="lab-subtitle">${escapeHtml(lab.subtitle)}</p>
              <p class="lab-summary">${escapeHtml(lab.summary)}</p>

              <div class="protocol-list">${protocolsHtml}</div>

              <div class="lab-footer">
                <span class="lab-status">
                  <span class="pulse-dot" aria-hidden="true"></span>
                  <span>VERIFIED &middot; ${s.links} LINKS</span>
                </span>
                <span class="lab-open-arrow" aria-hidden="true">Inspect &#8599;</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderNodeInspector(lab, nodeId) {
    const box = document.getElementById("node-inspector-box");
    const node = lab.nodes.find((n) => n.id === nodeId);
    if (!node) {
      box.innerHTML = `
        <h4>Device Inspector</h4>
        <p class="muted">Select any router, switch, or PC in the topology diagram to inspect its platform and interface connections.</p>
      `;
      return;
    }

    const connected = lab.links.filter((l) => l.sourceId === node.id || l.targetId === node.id);
    const linksHtml = connected
      .map((l) => {
        const isSource = l.sourceId === node.id;
        const localPort = isSource ? l.sourcePort : l.targetPort;
        const remoteName = isSource ? l.target : l.source;
        const remotePort = isSource ? l.targetPort : l.sourcePort;
        return `
          <div class="link-row">
            <span><strong>${escapeHtml(localPort || "port")}</strong></span>
            <span>&harr; ${escapeHtml(remoteName)} (${escapeHtml(remotePort || "port")})</span>
          </div>
        `;
      })
      .join("");

    box.innerHTML = `
      <h4>${escapeHtml(node.name)} <span class="muted">(${escapeHtml(node.role.toUpperCase())} &middot; ${escapeHtml(node.platform)})</span></h4>
      <div class="links-table">${linksHtml || '<p class="muted">No links connected.</p>'}</div>
    `;
  }

  function renderModalStage() {
    if (!currentLab) return;
    modalStage.innerHTML = renderTopologySvg(currentLab, true);
    modalStage.querySelectorAll(".topo-node").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = el.getAttribute("data-node-id");
        selectedNodeId = selectedNodeId === id ? null : id;
        renderModalStage();
        renderNodeInspector(currentLab, selectedNodeId);
      });
    });
  }

  function openLabModal(slug) {
    const lab = labs.find((l) => l.slug === slug);
    if (!lab) return;
    currentLab = lab;
    selectedNodeId = null;
    viewTransform = { scale: 1, tx: 0, ty: 0 };

    document.getElementById("modal-category").textContent = lab.category;
    document.getElementById("modal-title").textContent = lab.title;
    document.getElementById("modal-subtitle").textContent = lab.subtitle;

    const dl = document.getElementById("modal-download");
    dl.href = `labs/${encodeURIComponent(lab.fileName)}`;
    dl.setAttribute("download", lab.fileName);
    dl.textContent = lab.fileName.endsWith(".pkt") ? "Download .pkt" : "Download .gns3";

    document.getElementById("modal-highlights").innerHTML = (lab.highlights || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    document.getElementById("modal-links-list").innerHTML = (lab.links || [])
      .map(
        (l) => `
        <div class="link-row">
          <span>${escapeHtml(l.source)} (${escapeHtml(l.sourcePort)})</span>
          <span>&harr; ${escapeHtml(l.target)} (${escapeHtml(l.targetPort)})</span>
        </div>`
      )
      .join("");

    document.getElementById("modal-verification").innerHTML = (lab.verification || [])
      .map((cmd) => `<div class="cli-cmd"># ${escapeHtml(cmd)}</div>`)
      .join("");

    const notesWrapper = document.getElementById("modal-notes-wrapper");
    const notesContainer = document.getElementById("modal-notes");
    notesWrapper.hidden = false;
    if (lab.notes && lab.notes.length > 0) {
      notesContainer.innerHTML = lab.notes
        .map(
          (note) => `
          <div class="config-block">
            <div class="config-block-title">${escapeHtml(note.label)}</div>
            <pre><code>${escapeHtml(note.text)}</code></pre>
          </div>`
        )
        .join("");
    } else {
      notesContainer.innerHTML = `<p class="muted">Topology parsed from <code>${escapeHtml(lab.fileName)}</code>. Add startup-config exports or canvas notes in GNS3 and re-run <code>scripts/parse_gns3.py</code> to display full IOS configs here.</p>`;
    }

    renderNodeInspector(lab, null);
    renderModalStage();

    openModalBackdrop(modal);
  }

  function openModalBackdrop(backdrop) {
    if (!backdrop) return;
    if (backdrop._closeTimer) {
      clearTimeout(backdrop._closeTimer);
      backdrop._closeTimer = null;
    }
    backdrop.hidden = false;
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        backdrop.classList.add("is-open");
      });
    });
  }

  function closeModalBackdrop(backdrop, onDone) {
    if (!backdrop) return;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      backdrop.hidden = true;
      if (onDone) onDone();
      return;
    }
    backdrop._closeTimer = setTimeout(() => {
      backdrop.hidden = true;
      backdrop._closeTimer = null;
      if (onDone) onDone();
    }, 240);
  }

  function closeModal() {
    closeModalBackdrop(modal, () => {
      currentLab = null;
    });
  }

  function openResumeModal() {
    openModalBackdrop(resumeModal);
  }

  function closeResumeModal() {
    closeModalBackdrop(resumeModal);
  }

  function openLabsDrawer() {
    if (!labsDrawer || !remainingLabs.length) return;
    if (toggleLabsBtn) toggleLabsBtn.setAttribute("aria-expanded", "true");
    openModalBackdrop(labsDrawer);
  }

  function closeLabsDrawer(keepBodyLock) {
    if (!labsDrawer) return;
    if (toggleLabsBtn) toggleLabsBtn.setAttribute("aria-expanded", "false");
    closeModalBackdrop(labsDrawer, () => {
      if (keepBodyLock) document.body.style.overflow = "hidden";
    });
    if (keepBodyLock) document.body.style.overflow = "hidden";
  }

  // Filter buttons & Remaining Labs Drawer trigger
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter") || "all";
      renderLabs();
      observeReveals(labsGrid);
    });
  });

  if (toggleLabsBtn) {
    toggleLabsBtn.addEventListener("click", openLabsDrawer);
  }
  if (labsDrawerClose) {
    labsDrawerClose.addEventListener("click", () => closeLabsDrawer(false));
  }
  if (labsDrawer) {
    labsDrawer.addEventListener("click", (e) => {
      if (e.target === labsDrawer) closeLabsDrawer(false);
    });
  }
  if (labsDrawerList) {
    labsDrawerList.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-lab]");
      if (trigger) {
        const slug = trigger.getAttribute("data-open-lab");
        closeLabsDrawer(true);
        openLabModal(slug);
      }
    });
    labsDrawerList.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest("[data-open-lab]");
        if (card) {
          e.preventDefault();
          const slug = card.getAttribute("data-open-lab");
          closeLabsDrawer(true);
          openLabModal(slug);
        }
      }
    });
  }

  // Open topology modal via click or keyboard Enter/Space on card
  labsGrid.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-lab]");
    if (trigger) {
      openLabModal(trigger.getAttribute("data-open-lab"));
    }
  });
  labsGrid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest("[data-open-lab]");
      if (card) {
        e.preventDefault();
        openLabModal(card.getAttribute("data-open-lab"));
      }
    }
  });

  // Topology modal close & tabs
  document.getElementById("modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // Resume modal events
  const openResumeBtn = document.getElementById("open-resume-btn");
  if (openResumeBtn) openResumeBtn.addEventListener("click", openResumeModal);
  const closeResumeBtn = document.getElementById("resume-close");
  if (closeResumeBtn) closeResumeBtn.addEventListener("click", closeResumeModal);
  if (resumeModal) {
    resumeModal.addEventListener("click", (e) => {
      if (e.target === resumeModal) closeResumeModal();
    });
  }
  const printResumeBtn = document.getElementById("print-resume-btn");
  if (printResumeBtn) {
    printResumeBtn.addEventListener("click", () => window.print());
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!modal.hidden) closeModal();
      if (resumeModal && !resumeModal.hidden) closeResumeModal();
      if (labsDrawer && !labsDrawer.hidden) closeLabsDrawer(false);
    }
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${target}`).classList.add("active");
    });
  });

  // Zoom & Pan controls (mouse, wheel, touch drag & pinch-to-zoom)
  function applyStageTransform() {
    const g = modalStage.querySelector("svg > g");
    if (g) {
      g.setAttribute("transform", `translate(${viewTransform.tx} ${viewTransform.ty}) scale(${viewTransform.scale})`);
    }
  }

  function clampScale(nextScale) {
    return Math.min(2.6, Math.max(0.6, +nextScale.toFixed(2)));
  }

  function getSvgPanFactor() {
    if (!currentLab || !currentLab.viewBox) return 1;
    const w = modalStage.clientWidth || 1;
    const h = modalStage.clientHeight || 1;
    return Math.max(currentLab.viewBox.width / w, currentLab.viewBox.height / h);
  }

  document.getElementById("zoom-in").addEventListener("click", () => {
    viewTransform.scale = clampScale(viewTransform.scale + 0.25);
    applyStageTransform();
  });
  document.getElementById("zoom-out").addEventListener("click", () => {
    viewTransform.scale = clampScale(viewTransform.scale - 0.25);
    applyStageTransform();
  });
  document.getElementById("zoom-reset").addEventListener("click", () => {
    viewTransform = { scale: 1, tx: 0, ty: 0 };
    applyStageTransform();
  });

  modalStage.addEventListener(
    "wheel",
    (e) => {
      if (!currentLab) return;
      e.preventDefault();
      const step = e.deltaY < 0 ? 0.14 : -0.14;
      viewTransform.scale = clampScale(viewTransform.scale + step);
      applyStageTransform();
    },
    { passive: false }
  );

  let dragging = false;
  let dragStart = { x: 0, y: 0 };
  modalStage.addEventListener("mousedown", (e) => {
    if (e.target.closest(".topo-node")) return;
    dragging = true;
    dragStart = { x: e.clientX, y: e.clientY };
  });
  window.addEventListener("mousemove", (e) => {
    if (!dragging || !currentLab) return;
    const factor = getSvgPanFactor();
    const dx = (e.clientX - dragStart.x) * factor;
    const dy = (e.clientY - dragStart.y) * factor;
    dragStart = { x: e.clientX, y: e.clientY };
    viewTransform.tx += dx;
    viewTransform.ty += dy;
    applyStageTransform();
  });
  window.addEventListener("mouseup", () => {
    dragging = false;
  });

  // Touch pan & two-finger pinch zoom for mobile/tablets
  let touchMode = null;
  let touchPanStart = { x: 0, y: 0 };
  let touchMoved = false;
  let pinchStartDist = 0;
  let pinchStartScale = 1;
  let pinchMid = { x: 0, y: 0 };

  function getTouchDist(t1, t2) {
    return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
  }

  modalStage.addEventListener(
    "touchstart",
    (e) => {
      if (!currentLab) return;
      if (e.touches.length === 1) {
        touchMode = "pan";
        touchMoved = false;
        touchPanStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      } else if (e.touches.length === 2) {
        touchMode = "pinch";
        touchMoved = true;
        pinchStartDist = getTouchDist(e.touches[0], e.touches[1]);
        pinchStartScale = viewTransform.scale;
        pinchMid = {
          x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
          y: (e.touches[0].clientY + e.touches[1].clientY) / 2,
        };
      }
    },
    { passive: true }
  );

  modalStage.addEventListener(
    "touchmove",
    (e) => {
      if (!currentLab || !touchMode) return;
      if (touchMode === "pan" && e.touches.length === 1) {
        const rawDx = e.touches[0].clientX - touchPanStart.x;
        const rawDy = e.touches[0].clientY - touchPanStart.y;
        if (!touchMoved && Math.hypot(rawDx, rawDy) < 6) return;
        touchMoved = true;
        e.preventDefault();
        const factor = getSvgPanFactor();
        viewTransform.tx += rawDx * factor;
        viewTransform.ty += rawDy * factor;
        touchPanStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        applyStageTransform();
      } else if (touchMode === "pinch" && e.touches.length === 2) {
        e.preventDefault();
        const dist = getTouchDist(e.touches[0], e.touches[1]);
        if (pinchStartDist > 0) {
          viewTransform.scale = clampScale(pinchStartScale * (dist / pinchStartDist));
        }
        const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        const factor = getSvgPanFactor();
        viewTransform.tx += (midX - pinchMid.x) * factor;
        viewTransform.ty += (midY - pinchMid.y) * factor;
        pinchMid = { x: midX, y: midY };
        applyStageTransform();
      }
    },
    { passive: false }
  );

  modalStage.addEventListener("touchend", (e) => {
    if (e.touches.length === 0) {
      touchMode = null;
      touchMoved = false;
    } else if (e.touches.length === 1) {
      touchMode = "pan";
      touchPanStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  });

  // Mobile navigation menu drawer
  function initMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(!nav.classList.contains("open"));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("click", (e) => {
      if (nav.classList.contains("open") && !e.target.closest(".nav-inner")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        setOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768 && nav.classList.contains("open")) {
        setOpen(false);
      }
    });
  }

  // Silent portfolio visit email notification via FormSubmit.co
  function detectDeviceProfile() {
    const ua = navigator.userAgent || "";
    const width = window.innerWidth || screen.width || 0;
    const touchPoints = navigator.maxTouchPoints || 0;

    let deviceType = "Laptop / Desktop";
    if (/Mobi|Android|iPhone|iPod/i.test(ua) || (width <= 768 && touchPoints > 0)) {
      deviceType = "Mobile";
    } else if (/iPad|Tablet/i.test(ua) || (width > 768 && width <= 1024 && touchPoints > 1)) {
      deviceType = "Tablet";
    }

    let browser = "Unknown Browser";
    if (/Edg\//i.test(ua)) browser = "Microsoft Edge";
    else if (/OPR\/|Opera/i.test(ua)) browser = "Opera";
    else if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) browser = "Google Chrome";
    else if (/Firefox\//i.test(ua)) browser = "Mozilla Firefox";
    else if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) browser = "Safari";

    let os = "Unknown OS";
    if (/Windows NT/i.test(ua)) os = "Windows";
    else if (/Android/i.test(ua)) os = "Android";
    else if (/iPhone|iPad|iPod/i.test(ua)) os = "iOS";
    else if (/Mac OS X/i.test(ua)) os = "macOS";
    else if (/Linux/i.test(ua)) os = "Linux";

    return { deviceType, browser, os, ua };
  }

  function initVisitNotification() {
    const NOTIFY_ENDPOINT = "https://formsubmit.co/ajax/manojchowdary.gorla@gmail.com";
    const SESSION_KEY = "mg_visit_notified";
    const COOLDOWN_KEY = "mg_visit_notified_at";
    const COOLDOWN_MS = 30 * 60 * 1000;

    // Skip embedded previews (e.g. preview.html iframes) and automated crawlers
    if (window.self !== window.top) return;
    const ua = navigator.userAgent || "";
    if (navigator.webdriver || /bot|crawl|spider|slurp|lighthouse|headless/i.test(ua)) {
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const forceTest = params.get("test_notify") === "1";
    const host = window.location.hostname || "";
    const isLocalEnv =
      window.location.protocol === "file:" ||
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "";

    if (isLocalEnv && !forceTest) return;

    if (!forceTest) {
      try {
        if (sessionStorage.getItem(SESSION_KEY) === "1") return;
        const lastSent = Number(localStorage.getItem(COOLDOWN_KEY) || "0");
        if (lastSent && Date.now() - lastSent < COOLDOWN_MS) return;
      } catch {
        /* ignore storage restrictions */
      }
    }

    const profile = detectDeviceProfile();
    let timezone = "Unknown";
    try {
      timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Unknown";
    } catch {
      timezone = "Unknown";
    }

    const now = new Date();
    const payload = {
      _subject: `Portfolio Visit (${profile.deviceType}) — manojgorla.github.io`,
      _template: "table",
      _captcha: "false",
      Device: `${profile.deviceType} (${screen.width}x${screen.height}, viewport ${window.innerWidth}x${window.innerHeight})`,
      Browser_OS: `${profile.browser} on ${profile.os}`,
      Referrer: document.referrer || "Direct / Bookmark",
      Page_URL: window.location.href,
      Timezone: timezone,
      Language: navigator.language || "Unknown",
      Visited_At: `${now.toLocaleString()} (${now.toISOString()})`,
      User_Agent: profile.ua,
    };

    setTimeout(() => {
      fetch(NOTIFY_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
        keepalive: true,
      })
        .then((res) => {
          if (!res.ok) return;
          try {
            sessionStorage.setItem(SESSION_KEY, "1");
            localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
          } catch {
            /* ignore storage restrictions */
          }
        })
        .catch(() => {
          /* fail silently so visitor experience is unaffected */
        });
    }, 1200);
  }

  // Copy email helper
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const val = copyBtn.getAttribute("data-copy") || "";
      const label = document.getElementById("copy-email-label");
      try {
        await navigator.clipboard.writeText(val);
        label.textContent = "Copied to clipboard!";
      } catch {
        label.textContent = val;
      }
      setTimeout(() => {
        label.textContent = "Copy Email Address";
      }, 2200);
    });
  }

  function initTemplateSwitcher() {
    const buttons = document.querySelectorAll(".tpl-btn");
    if (!buttons.length) return;

    function applyTemplate(name) {
      const valid = TEMPLATE_PALETTES[name] ? name : "obsidian";
      document.body.setAttribute("data-template", valid);
      buttons.forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-tpl") === valid);
      });
      try {
        localStorage.setItem("mg_portfolio_template", valid);
      } catch {
        /* ignore storage restrictions */
      }
    }

    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("template");
    let saved = null;
    try {
      saved = localStorage.getItem("mg_portfolio_template");
    } catch {
      saved = null;
    }
    applyTemplate(fromUrl || saved || "obsidian");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTemplate(btn.getAttribute("data-tpl") || "obsidian");
      });
    });
  }

  // Scroll progress bar, header scroll state, active route-hop spy & reveal observer
  let revealObserver = null;

  function scrambleText(el) {
    if (!el || el.dataset.scrambleDone === "1") return;
    el.dataset.scrambleDone = "1";
    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finalText = (el.dataset.finalText || el.textContent || "").trim();
    el.dataset.finalText = finalText;
    if (prefersReduced || !finalText) return;

    const glyphs = "01ABCDEF:./>-#*+[]";
    const duration = 560;
    const start = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const locked = Math.floor(progress * finalText.length);
      let out = "";
      for (let i = 0; i < finalText.length; i++) {
        const ch = finalText[i];
        if (i < locked || ch === " " || ch === "·" || ch === "/") {
          out += ch;
        } else {
          out += glyphs[(Math.random() * glyphs.length) | 0];
        }
      }
      el.textContent = out;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = finalText;
      }
    }

    requestAnimationFrame(step);
  }

  function initScrambleHeaders() {
    const heroKicker = document.querySelector('.hero-kicker[data-scramble="true"]');
    if (heroKicker) scrambleText(heroKicker);

    const kickers = document.querySelectorAll('.section-kicker[data-scramble="true"]');
    if (!kickers.length || typeof IntersectionObserver !== "function") return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            scrambleText(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    kickers.forEach((el) => obs.observe(el));
  }

  function initNocCounters() {
    const bento = document.querySelector(".noc-bento");
    if (!bento) return;
    const values = bento.querySelectorAll(".noc-stat-val[data-count]");
    if (!values.length) return;

    function runCounters() {
      const prefersReduced =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      values.forEach((el) => {
        const target = parseFloat(el.getAttribute("data-count") || "0");
        const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
        if (prefersReduced || Number.isNaN(target)) {
          el.textContent = decimals > 0 ? target.toFixed(decimals) : String(target);
          return;
        }
        const duration = 700;
        const start = performance.now();
        function tick(now) {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const val = target * eased;
          el.textContent = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }

    if (typeof IntersectionObserver !== "function") {
      runCounters();
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounters();
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    obs.observe(bento);
  }

  function initScrollEffects() {
    const progressBar = document.getElementById("scroll-progress");
    const header = document.querySelector(".site-header");
    const navLinks = Array.from(document.querySelectorAll('#primary-nav a[href^="#"]'));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);
    let ticking = false;

    function updateScrollUI() {
      ticking = false;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar) {
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
        progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      if (header) {
        header.classList.toggle("scrolled", scrollTop > 24);
      }

      if (sections.length) {
        const probe = scrollTop + window.innerHeight * 0.32;
        let activeId = "";
        for (const sec of sections) {
          if (sec.offsetTop <= probe) {
            activeId = sec.id;
          }
        }
        navLinks.forEach((link) => {
          const match = link.getAttribute("href") === `#${activeId}`;
          link.classList.toggle("active-hop", match);
        });
      }
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateScrollUI);
        }
      },
      { passive: true }
    );
    updateScrollUI();
  }

  function observeReveals(scopeRoot) {
    const root = scopeRoot || document;
    const targets = root.querySelectorAll(
      ".section-header, .noc-bento, .timeline-card, .skill-card, .lab-card, .automation-card, .contact-card, .contact-item"
    );
    if (!targets.length) return;

    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver !== "function") {
      targets.forEach((el) => {
        el.classList.remove("reveal");
        el.classList.add("is-visible");
      });
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
    }

    targets.forEach((el, idx) => {
      if (el.classList.contains("is-visible")) return;
      el.classList.add("reveal");
      const delay = (idx % 6) * 55;
      el.style.setProperty("--reveal-delay", `${delay}ms`);
      revealObserver.observe(el);
    });
  }

  initMobileNav();
  initTemplateSwitcher();
  initNetworkMesh();
  updateSummaryStats();
  renderLabs();
  initScrambleHeaders();
  initNocCounters();
  initScrollEffects();
  observeReveals();
  initVisitNotification();
})();
