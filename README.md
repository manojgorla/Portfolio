# Manoj Kumar Gorla — Network Engineering & Python Portfolio

An interactive portfolio showcasing GNS3 enterprise networking labs, Cisco IOS configurations, and a Python `.gns3` topology parser that renders live vector network diagrams directly in the browser.

## Features
- **Interactive GNS3 Topology Viewer:** Renders exact node coordinates, colored area/AS zones, interface labels (`g1/0`, `g2/0`, `f0/0`, `e0`), and router/switch/PC icons straight from `.gns3` project files.
- **Node & Link Inspector:** Click any device in a lab to inspect its platform and connected peers, plus zoom/pan controls.
- **Verification & IOS Config Drawer:** Displays key Cisco `show` verification commands and extracted GNS3 canvas config notes (such as IKE Phase 1 & Phase 2 IPsec commands).
- **Python Topology Parser (`scripts/parse_gns3.py`):** Automatically converts `.gns3` project files in `labs/` into `data/labs.json` and `data/labs.js`.

## Included Network Labs (12 Labs · 112 Virtual Devices · 108 Links)
1. **`ospf-stub-bgp-dhcp.gns3`** — Multi-Area OSPF (Area 0, Area 10, Area 20 with Stub & Totally Stubby areas), BGP AS 101 ↔ AS 102 peering, and DHCP client LANs (`192.168.1.0`, `192.168.2.0`).
2. **`sbi-kotak-eigrp-bgp-acl.gns3`** — Multi-bank enterprise isolation (SBI Bank `EIGRP 100`, Kotak Bank `EIGRP 200`) converging at `BGP 300` to ISP `BGP 100` with ACL policy filtering.
3. **`ipsec-site-to-site-vpn.gns3`** — Site-to-Site IPsec VPN (IKEv1 ISAKMP Phase 1 + ESP Phase 2 `crypto map CMAP`) between `192.168.1.0/24` and `192.168.2.0/24`.
4. **`Real_time_BMS_project.pkt`** *(Cisco Packet Tracer)* — 10-node Catalyst 3650-24PS BMS campus network (`MAIN_SWITCH`, `BRANCH_1`–`BRANCH_4`) with 9 VLANs (`SALES`, `HR`, `MANOJ`, `KUMAR`, `CCTV_1`–`CCTV_4`, `SERVER` VLAN 100), 802.1Q trunk uplinks, and Layer 3 SVI routing.
5. **`VTP_Etherchannel.pkt`** *(Cisco Packet Tracer)* — 17-node VTPv2 (`Server`, `Client`, `Transparent` in domain `manoj`) and dual-protocol EtherChannel lab (3-link LACP `Port-channel3` + 8-link PAgP `Port-channel6`) with Cisco 1941 routers.
6. **`nat-static-dynamic-pat.gns3`** — 26-node enterprise NAT suite covering Static NAT, Dynamic NAT pool, and PAT (Overload).
7. **`eigrp-hsrp-vrrp-ha.gns3`** — EIGRP combined with HSRP and VRRP first-hop redundancy gateway failover.
8. **`bgp-ospf-next-hop-ebgp-ibgp.gns3`** — 6-router BGP + OSPF lab examining NEXT_HOP behavior across eBGP and iBGP boundaries (`BGP 100 / 200 / 300`).
9. **`bgp-four-as-peering.gns3`** — 4-router multi-AS BGP peering (`AS 80 / 90 / 100 / 110`) with OSPF Area 0 / Area 10 underlay.
10. **`bgp-ospf-eigrp-redistribution.gns3`** — 3-router interoperability & route redistribution across BGP, OSPF, and EIGRP.
11. **`eigrp-same-as-topology.gns3`** — 4-router single-AS EIGRP convergence and DUAL topology lab.
12. **`tcp-ssh-telnet-lab.gns3`** — Management plane security lab comparing plaintext Telnet vs encrypted SSH over TCP.

## How to Add More Labs
1. Drop your `.gns3` or `.pkt` file into the `labs/` directory.
2. *(Optional)* Add a matching entry (using the filename without `.gns3`) in `data/lab_metadata.json` for a custom title, summary, protocol tags, and verification commands.
3. Run the Python parser:
   ```bash
   python scripts/parse_gns3.py
   ```
4. Refresh `index.html`—your new lab topology appears automatically.

## Preview Locally
Run a local static server from the project root:
```bash
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser (or open `index.html` directly).

## Deploy for Free on GitHub Pages (`https://manojgorla.github.io/Portfolio/`)
1. Create a public GitHub repository named **`Portfolio`** under your GitHub account `manojgorla` (`https://github.com/manojgorla/Portfolio`).
2. Push all files from this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial network engineering portfolio"
   git branch -M main
   git remote add origin https://github.com/manojgorla/Portfolio.git
   git push -u origin main
   ```
3. In GitHub: **Settings → Pages → Source → Deploy from a branch (`main`, `/ (root)`)**.
4. Within 1–2 minutes, your portfolio will be live at **`https://manojgorla.github.io/Portfolio/`**!
