window.PORTFOLIO_LABS = [
  {
    "slug": "ospf-stub-bgp-dhcp",
    "fileName": "ospf-stub-bgp-dhcp.gns3",
    "gns3Name": "prac(DHCP,OSPF,STUB,TOTAL-STUB,BGP)",
    "title": "Enterprise Multi-Area OSPF, Stub/Totally Stubby & BGP Lab",
    "subtitle": "Multi-Area OSPF (Area 0 / 10 / 20) + BGP AS 101\u2013102 + DHCP LANs",
    "category": "Routing & Core",
    "featured": true,
    "protocols": [
      "OSPF",
      "Stub / Totally Stubby",
      "BGP",
      "DHCP",
      "IPv4"
    ],
    "summary": "Designed a 16-node multi-router enterprise topology simulating core Area 0, branch Area 10 and Area 20 with Stub and Totally Stubby OSPF optimizations, external BGP peering (AS 101 \u2194 AS 102), and automated DHCP IP assignment across two client LANs.",
    "highlights": [
      "Segmented OSPF Process 100 across Backbone Area 0 (R1), Area 10 (R3\u2013R5), and Area 20 (R6\u2013R8) to reduce LSA flooding and routing table size using Stub and Totally Stubby area configurations.",
      "Configured eBGP peering between AS 101 (R1) and AS 102 (R2) with route exchange across the enterprise core.",
      "Deployed DHCP pools on edge routers R5 (192.168.1.0) and R8 (192.168.2.0) serving six end hosts (PC1\u2013PC6) across Switch1 and Switch2."
    ],
    "verification": [
      "show ip ospf neighbor",
      "show ip ospf database",
      "show ip bgp summary",
      "show ip dhcp binding",
      "show ip route"
    ],
    "stats": {
      "totalNodes": 16,
      "routers": 8,
      "switches": 2,
      "pcs": 6,
      "links": 15
    },
    "viewBox": {
      "x": -990.0,
      "y": -515.0,
      "width": 1963.0,
      "height": 1003.0
    },
    "nodes": [
      {
        "id": "adf3d765-6350-41a5-8514-20083885de5f",
        "name": "R1",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -48.0,
        "y": -267.0,
        "cx": -15.0,
        "cy": -244.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "5c9c3fa1-5ddf-4045-9412-2ed7a8fb69df",
        "name": "PC1",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": -925.0,
        "y": 289.0,
        "cx": -892.5,
        "cy": 318.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "0d10edcf-509c-4206-8ef6-7ab7c78ce86f",
        "name": "Switch1",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "ETHERNET_SWITCH",
        "x": -658.0,
        "y": 109.0,
        "cx": -622.0,
        "cy": 125.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "52fc6c80-259e-4a78-b6fe-533a6c51aa3b",
        "name": "PC2",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": -779.0,
        "y": 290.0,
        "cx": -746.5,
        "cy": 319.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "eecd96d8-51cc-4cc5-8bcb-edef2182ce27",
        "name": "R2",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -53.0,
        "y": -435.0,
        "cx": -20.0,
        "cy": -412.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "31163864-5e72-45ac-958c-0f0fcc880df7",
        "name": "R3",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -196.0,
        "y": -181.0,
        "cx": -163.0,
        "cy": -158.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "e73e2f87-642b-4097-8df1-3769fc5e0d19",
        "name": "R4",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -320.0,
        "y": -108.0,
        "cx": -287.0,
        "cy": -85.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "7663553d-a52b-40ef-bc12-0ac3c34301ca",
        "name": "R5",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -443.0,
        "y": -38.0,
        "cx": -410.0,
        "cy": -15.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "cd267e90-b223-4ac1-bbd1-eedfebf99a5d",
        "name": "R6",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": 100.0,
        "y": -185.0,
        "cx": 133.0,
        "cy": -162.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "d09fa5a7-f1fd-451f-8510-c5c4c4066a6a",
        "name": "R7",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": 252.0,
        "y": -112.0,
        "cx": 285.0,
        "cy": -89.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "e703fa9e-0f61-4761-9a09-fb13ec7294a9",
        "name": "PC3",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": -651.0,
        "y": 289.0,
        "cx": -618.5,
        "cy": 318.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "3945beb2-d7ad-4bc0-a8ac-bf1926b29bd6",
        "name": "PC4",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": 595.0,
        "y": 349.0,
        "cx": 627.5,
        "cy": 378.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "eada165d-8460-4393-8633-4b9e9650c218",
        "name": "Switch2",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "ETHERNET_SWITCH",
        "x": 634.0,
        "y": 141.0,
        "cx": 670.0,
        "cy": 157.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "6c04d541-3355-412d-82d9-aaa74fe15083",
        "name": "PC5",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": 707.0,
        "y": 345.0,
        "cx": 739.5,
        "cy": 374.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "d7d9f252-79a2-4ffa-a76b-a9b0138f3cfd",
        "name": "PC6",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": 827.0,
        "y": 342.0,
        "cx": 859.5,
        "cy": 371.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "babfe777-7f4e-4ab5-8d2c-9a834feaf76c",
        "name": "R8",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": 414.0,
        "y": -36.0,
        "cx": 447.0,
        "cy": -13.5,
        "width": 66.0,
        "height": 45.0
      }
    ],
    "links": [
      {
        "id": "5206f8a0-e766-4181-b9bb-6f3a096639bf",
        "source": "R5",
        "sourceId": "7663553d-a52b-40ef-bc12-0ac3c34301ca",
        "sourcePort": "g2/0",
        "target": "R4",
        "targetId": "e73e2f87-642b-4097-8df1-3769fc5e0d19",
        "targetPort": "g1/0"
      },
      {
        "id": "ce911248-79ce-424d-8fd7-9d322d991438",
        "source": "R4",
        "sourceId": "e73e2f87-642b-4097-8df1-3769fc5e0d19",
        "sourcePort": "g2/0",
        "target": "R3",
        "targetId": "31163864-5e72-45ac-958c-0f0fcc880df7",
        "targetPort": "g1/0"
      },
      {
        "id": "08374771-5b20-4a8a-be85-b986508fe9e5",
        "source": "R3",
        "sourceId": "31163864-5e72-45ac-958c-0f0fcc880df7",
        "sourcePort": "g2/0",
        "target": "R1",
        "targetId": "adf3d765-6350-41a5-8514-20083885de5f",
        "targetPort": "g3/0"
      },
      {
        "id": "3c0f18eb-d61d-488d-8331-9ded590dc496",
        "source": "R8",
        "sourceId": "babfe777-7f4e-4ab5-8d2c-9a834feaf76c",
        "sourcePort": "g1/0",
        "target": "R7",
        "targetId": "d09fa5a7-f1fd-451f-8510-c5c4c4066a6a",
        "targetPort": "g2/0"
      },
      {
        "id": "18326a92-ebfc-4bbd-8c55-8e7385a043e8",
        "source": "R7",
        "sourceId": "d09fa5a7-f1fd-451f-8510-c5c4c4066a6a",
        "sourcePort": "g1/0",
        "target": "R6",
        "targetId": "cd267e90-b223-4ac1-bbd1-eedfebf99a5d",
        "targetPort": "g2/0"
      },
      {
        "id": "d36a0fb8-cf68-49a8-8845-2fd89d0fcbfb",
        "source": "R6",
        "sourceId": "cd267e90-b223-4ac1-bbd1-eedfebf99a5d",
        "sourcePort": "g1/0",
        "target": "R1",
        "targetId": "adf3d765-6350-41a5-8514-20083885de5f",
        "targetPort": "g2/0"
      },
      {
        "id": "27a4c896-1958-4fa2-b824-f2acd56460a6",
        "source": "R8",
        "sourceId": "babfe777-7f4e-4ab5-8d2c-9a834feaf76c",
        "sourcePort": "g2/0",
        "target": "Switch2",
        "targetId": "eada165d-8460-4393-8633-4b9e9650c218",
        "targetPort": "e0"
      },
      {
        "id": "358b45b0-6c41-44ee-ab6f-3d638b656179",
        "source": "Switch1",
        "sourceId": "0d10edcf-509c-4206-8ef6-7ab7c78ce86f",
        "sourcePort": "e0",
        "target": "R5",
        "targetId": "7663553d-a52b-40ef-bc12-0ac3c34301ca",
        "targetPort": "g1/0"
      },
      {
        "id": "e02b887f-75b6-4580-9151-c7567fa60e80",
        "source": "R1",
        "sourceId": "adf3d765-6350-41a5-8514-20083885de5f",
        "sourcePort": "g4/0",
        "target": "R2",
        "targetId": "eecd96d8-51cc-4cc5-8bcb-edef2182ce27",
        "targetPort": "g1/0"
      },
      {
        "id": "2115c2e0-62a0-42dd-b812-3d22a1aa8321",
        "source": "PC1",
        "sourceId": "5c9c3fa1-5ddf-4045-9412-2ed7a8fb69df",
        "sourcePort": "e0",
        "target": "Switch1",
        "targetId": "0d10edcf-509c-4206-8ef6-7ab7c78ce86f",
        "targetPort": "e1"
      },
      {
        "id": "7f944715-2f06-4050-a954-881542013909",
        "source": "Switch2",
        "sourceId": "eada165d-8460-4393-8633-4b9e9650c218",
        "sourcePort": "e1",
        "target": "PC4",
        "targetId": "3945beb2-d7ad-4bc0-a8ac-bf1926b29bd6",
        "targetPort": "e0"
      },
      {
        "id": "2c09658a-2aaf-4114-8978-9af2809ea9c3",
        "source": "PC2",
        "sourceId": "52fc6c80-259e-4a78-b6fe-533a6c51aa3b",
        "sourcePort": "e0",
        "target": "Switch1",
        "targetId": "0d10edcf-509c-4206-8ef6-7ab7c78ce86f",
        "targetPort": "e2"
      },
      {
        "id": "1afb14fd-418a-4856-ae7e-7ddc564640cb",
        "source": "PC3",
        "sourceId": "e703fa9e-0f61-4761-9a09-fb13ec7294a9",
        "sourcePort": "e0",
        "target": "Switch1",
        "targetId": "0d10edcf-509c-4206-8ef6-7ab7c78ce86f",
        "targetPort": "e4"
      },
      {
        "id": "b3354b76-9ff4-48b3-b1cd-e405d63f5b44",
        "source": "PC5",
        "sourceId": "6c04d541-3355-412d-82d9-aaa74fe15083",
        "sourcePort": "e0",
        "target": "Switch2",
        "targetId": "eada165d-8460-4393-8633-4b9e9650c218",
        "targetPort": "e2"
      },
      {
        "id": "9eb1d52e-9a1f-4f02-bc6d-14b31006c75a",
        "source": "PC6",
        "sourceId": "d7d9f252-79a2-4ffa-a76b-a9b0138f3cfd",
        "sourcePort": "e0",
        "target": "Switch2",
        "targetId": "eada165d-8460-4393-8633-4b9e9650c218",
        "targetPort": "e3"
      }
    ],
    "zones": [
      {
        "kind": "rect",
        "x": -949.0,
        "y": 70.0,
        "z": 0,
        "width": 442.0,
        "height": 331.0,
        "fill": "#ffaa00"
      },
      {
        "kind": "rect",
        "x": 550.0,
        "y": 102.0,
        "z": 0,
        "width": 388.0,
        "height": 320.0,
        "fill": "#ffaa00"
      },
      {
        "kind": "rect",
        "x": -472.0,
        "y": -341.0,
        "z": 0,
        "width": 1000.0,
        "height": 430.0,
        "fill": "#55ffff"
      },
      {
        "kind": "ellipse",
        "x": 142.0,
        "y": -187.0,
        "z": 0,
        "width": 300.0,
        "height": 200.0,
        "fill": "#ff98e4"
      },
      {
        "kind": "ellipse",
        "x": -139.0,
        "y": -321.0,
        "z": 0,
        "width": 249.0,
        "height": 200.0,
        "fill": "#abcbff"
      },
      {
        "kind": "ellipse",
        "x": -394.0,
        "y": -186.0,
        "z": 0,
        "width": 234.0,
        "height": 200.0,
        "fill": "#d9fff2"
      },
      {
        "kind": "rect",
        "x": -149.0,
        "y": -480.0,
        "z": 0,
        "width": 314.0,
        "height": 130.0,
        "fill": "#ffaa7f"
      }
    ],
    "labels": [
      {
        "kind": "label",
        "x": 779.0,
        "y": 207.0,
        "z": 2,
        "width": 90.0,
        "height": 24.0,
        "lines": [
          "192.168.2.0"
        ]
      },
      {
        "kind": "label",
        "x": -37.0,
        "y": -185.0,
        "z": 2,
        "width": 59.0,
        "height": 24.0,
        "lines": [
          "AREA 0"
        ]
      },
      {
        "kind": "label",
        "x": -287.0,
        "y": -38.0,
        "z": 2,
        "width": 67.0,
        "height": 24.0,
        "lines": [
          "AREA 10"
        ]
      },
      {
        "kind": "label",
        "x": 205.0,
        "y": -45.0,
        "z": 2,
        "width": 67.0,
        "height": 24.0,
        "lines": [
          "AREA 20"
        ]
      },
      {
        "kind": "label",
        "x": -356.0,
        "y": -309.0,
        "z": 2,
        "width": 64.0,
        "height": 40.0,
        "lines": [
          "ospf 100",
          "bgp 101"
        ]
      },
      {
        "kind": "label",
        "x": 39.0,
        "y": -427.0,
        "z": 2,
        "width": 64.0,
        "height": 24.0,
        "lines": [
          "bgp 102"
        ]
      },
      {
        "kind": "label",
        "x": -832.0,
        "y": 122.0,
        "z": 2,
        "width": 90.0,
        "height": 24.0,
        "lines": [
          "192.168.1.0"
        ]
      }
    ],
    "notes": []
  },
  {
    "slug": "sbi-kotak-eigrp-bgp-acl",
    "fileName": "sbi-kotak-eigrp-bgp-acl.gns3",
    "gns3Name": "SBI and KOTAK bank using ACL'S,EIGRP,BGP",
    "title": "Multi-Bank Enterprise Isolation & Internet Edge (SBI & Kotak)",
    "subtitle": "Dual EIGRP AS (100 / 200) + BGP (AS 300 \u2194 AS 100) + ACL Policy Filtering",
    "category": "Enterprise & Security",
    "featured": true,
    "protocols": [
      "EIGRP",
      "BGP",
      "ACL",
      "DHCP",
      "IPv4"
    ],
    "summary": "Simulated two isolated banking networks\u2014SBI Bank (EIGRP 100) and Kotak Bank (EIGRP 200)\u2014converging at a shared core/edge router (BGP 300) connected to an upstream ISP (BGP 100) hosting simulated public services (Google, YouTube, Facebook) controlled via ACLs.",
    "highlights": [
      "Built separate redundant branch topologies for SBI Bank (R2, R5, R6) in EIGRP AS 100 and Kotak Bank (R3, R7, R8) in EIGRP AS 200 with DHCP-enabled user segments.",
      "Configured core router R1 (1.1.1.1) running BGP AS 300 + EIGRP 100/200 and peered with ISP router R4 (4.4.4.4) in BGP AS 100.",
      "Implemented Access Control Lists (ACLs) to enforce inter-bank isolation and selectively permit or block access to simulated external web servers (142.250.183.14, 142.250.195.14, 157.240.22.35)."
    ],
    "verification": [
      "show ip eigrp neighbors",
      "show ip bgp",
      "show access-lists",
      "ping 142.250.183.14",
      "traceroute 157.240.22.35"
    ],
    "stats": {
      "totalNodes": 14,
      "routers": 8,
      "switches": 2,
      "pcs": 4,
      "links": 15
    },
    "viewBox": {
      "x": -484.0,
      "y": -338.0,
      "width": 932.0,
      "height": 882.0
    },
    "nodes": [
      {
        "id": "756bd9f1-5dc5-4ed2-96e7-c7aa47d0932c",
        "name": "R1",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -55.0,
        "y": -107.0,
        "cx": -22.0,
        "cy": -84.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "170bbd3b-3d7e-4d1e-8ce7-1330bb4e62e4",
        "name": "R2",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -284.0,
        "y": 24.0,
        "cx": -251.0,
        "cy": 46.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "8817a037-a5f2-47fa-8471-faefcfda1823",
        "name": "R3",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": 180.0,
        "y": 14.0,
        "cx": 213.0,
        "cy": 36.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "54240072-a03e-4bb9-bd43-fdf9a59e1454",
        "name": "R4",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -56.0,
        "y": -270.0,
        "cx": -23.0,
        "cy": -247.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "e46c5009-d56c-4839-a0a2-904483068d4a",
        "name": "R5",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -400.0,
        "y": 141.0,
        "cx": -367.0,
        "cy": 163.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "d242a3b0-19bd-44b4-9039-9b28a445a992",
        "name": "R6",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -165.0,
        "y": 147.0,
        "cx": -132.0,
        "cy": 169.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "9295b03c-227a-473d-8693-ac1b5e8a57cd",
        "name": "R7",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": 34.0,
        "y": 142.0,
        "cx": 67.0,
        "cy": 164.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "130bcce7-8132-4871-9f80-75f54bcb82f7",
        "name": "R8",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": 317.0,
        "y": 146.0,
        "cx": 350.0,
        "cy": 168.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "ffc1d1ca-0e52-43a8-a328-246037218140",
        "name": "Switch1",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "ETHERNET_SWITCH",
        "x": -297.0,
        "y": 303.0,
        "cx": -261.0,
        "cy": 319.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "c3fa0b0c-aa4e-4594-bd52-5df6e7bd18ad",
        "name": "Switch2",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "ETHERNET_SWITCH",
        "x": 175.0,
        "y": 307.0,
        "cx": 211.0,
        "cy": 323.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "da9ef31a-5144-4607-b880-09b93ae8d216",
        "name": "PC1",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": -396.0,
        "y": 400.0,
        "cx": -363.5,
        "cy": 429.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "ac298c49-b631-4a03-9671-65d46039c72b",
        "name": "PC2",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": -229.0,
        "y": 405.0,
        "cx": -196.5,
        "cy": 434.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "25f431d4-8717-46eb-bae8-6e0a15ce50cd",
        "name": "PC3",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": 125.0,
        "y": 398.0,
        "cx": 157.5,
        "cy": 427.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "c9d2afd4-d387-494c-98ed-b0b9684f44b2",
        "name": "PC4",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": 252.0,
        "y": 401.0,
        "cx": 284.5,
        "cy": 430.5,
        "width": 65.0,
        "height": 59.0
      }
    ],
    "links": [
      {
        "id": "567fa309-00c8-4356-86ff-630f5b6f9cee",
        "source": "R4",
        "sourceId": "54240072-a03e-4bb9-bd43-fdf9a59e1454",
        "sourcePort": "g1/0",
        "target": "R1",
        "targetId": "756bd9f1-5dc5-4ed2-96e7-c7aa47d0932c",
        "targetPort": "g1/0"
      },
      {
        "id": "8530855a-ad5d-4751-a6db-1390f94fc93f",
        "source": "R1",
        "sourceId": "756bd9f1-5dc5-4ed2-96e7-c7aa47d0932c",
        "sourcePort": "g2/0",
        "target": "R2",
        "targetId": "170bbd3b-3d7e-4d1e-8ce7-1330bb4e62e4",
        "targetPort": "g1/0"
      },
      {
        "id": "4a3bd776-a6bd-4a8e-8b00-126e7997bc5a",
        "source": "R1",
        "sourceId": "756bd9f1-5dc5-4ed2-96e7-c7aa47d0932c",
        "sourcePort": "g3/0",
        "target": "R3",
        "targetId": "8817a037-a5f2-47fa-8471-faefcfda1823",
        "targetPort": "g1/0"
      },
      {
        "id": "1b6d149b-4cd7-41cb-a0be-874dea944298",
        "source": "R2",
        "sourceId": "170bbd3b-3d7e-4d1e-8ce7-1330bb4e62e4",
        "sourcePort": "g2/0",
        "target": "R5",
        "targetId": "e46c5009-d56c-4839-a0a2-904483068d4a",
        "targetPort": "g1/0"
      },
      {
        "id": "c16f7e42-8151-4f26-aa47-df5a42bdc2fa",
        "source": "R2",
        "sourceId": "170bbd3b-3d7e-4d1e-8ce7-1330bb4e62e4",
        "sourcePort": "g3/0",
        "target": "R6",
        "targetId": "d242a3b0-19bd-44b4-9039-9b28a445a992",
        "targetPort": "g1/0"
      },
      {
        "id": "38e82eea-c2d3-45f5-9556-6da052498b6a",
        "source": "R3",
        "sourceId": "8817a037-a5f2-47fa-8471-faefcfda1823",
        "sourcePort": "g2/0",
        "target": "R7",
        "targetId": "9295b03c-227a-473d-8693-ac1b5e8a57cd",
        "targetPort": "g1/0"
      },
      {
        "id": "5b3915b3-05e3-47fb-843d-09424c1ca732",
        "source": "R3",
        "sourceId": "8817a037-a5f2-47fa-8471-faefcfda1823",
        "sourcePort": "g3/0",
        "target": "R8",
        "targetId": "130bcce7-8132-4871-9f80-75f54bcb82f7",
        "targetPort": "g1/0"
      },
      {
        "id": "0f595668-bb56-4d5d-9638-9ec792596aad",
        "source": "R5",
        "sourceId": "e46c5009-d56c-4839-a0a2-904483068d4a",
        "sourcePort": "g2/0",
        "target": "Switch1",
        "targetId": "ffc1d1ca-0e52-43a8-a328-246037218140",
        "targetPort": "e0"
      },
      {
        "id": "84e2e9be-bac3-46e7-8928-86bf7be75201",
        "source": "Switch1",
        "sourceId": "ffc1d1ca-0e52-43a8-a328-246037218140",
        "sourcePort": "e1",
        "target": "R6",
        "targetId": "d242a3b0-19bd-44b4-9039-9b28a445a992",
        "targetPort": "g2/0"
      },
      {
        "id": "fc789724-b01e-4e2b-a3d4-6b2ec07a66b9",
        "source": "Switch2",
        "sourceId": "c3fa0b0c-aa4e-4594-bd52-5df6e7bd18ad",
        "sourcePort": "e0",
        "target": "R7",
        "targetId": "9295b03c-227a-473d-8693-ac1b5e8a57cd",
        "targetPort": "g2/0"
      },
      {
        "id": "964cc6ac-9573-4594-a263-c960fed78fd5",
        "source": "Switch2",
        "sourceId": "c3fa0b0c-aa4e-4594-bd52-5df6e7bd18ad",
        "sourcePort": "e1",
        "target": "R8",
        "targetId": "130bcce7-8132-4871-9f80-75f54bcb82f7",
        "targetPort": "g2/0"
      },
      {
        "id": "5f33a0c9-4a3d-4e8a-ba62-ef8632c5d8f9",
        "source": "PC1",
        "sourceId": "da9ef31a-5144-4607-b880-09b93ae8d216",
        "sourcePort": "e0",
        "target": "Switch1",
        "targetId": "ffc1d1ca-0e52-43a8-a328-246037218140",
        "targetPort": "e2"
      },
      {
        "id": "60d71ba2-b935-49bb-a032-49a8efc80f79",
        "source": "PC2",
        "sourceId": "ac298c49-b631-4a03-9671-65d46039c72b",
        "sourcePort": "e0",
        "target": "Switch1",
        "targetId": "ffc1d1ca-0e52-43a8-a328-246037218140",
        "targetPort": "e3"
      },
      {
        "id": "6ab40d60-4423-4d87-bcd3-4ec41afc27f2",
        "source": "PC3",
        "sourceId": "25f431d4-8717-46eb-bae8-6e0a15ce50cd",
        "sourcePort": "e0",
        "target": "Switch2",
        "targetId": "c3fa0b0c-aa4e-4594-bd52-5df6e7bd18ad",
        "targetPort": "e2"
      },
      {
        "id": "d6afff14-c8bd-45af-a63f-044c178c0e26",
        "source": "PC4",
        "sourceId": "c9d2afd4-d387-494c-98ed-b0b9684f44b2",
        "sourcePort": "e0",
        "target": "Switch2",
        "targetId": "c3fa0b0c-aa4e-4594-bd52-5df6e7bd18ad",
        "targetPort": "e3"
      }
    ],
    "zones": [
      {
        "kind": "rect",
        "x": -449.0,
        "y": -29.0,
        "z": 0,
        "width": 378.0,
        "height": 523.0,
        "fill": "#b69dff"
      },
      {
        "kind": "rect",
        "x": 9.0,
        "y": -27.0,
        "z": 0,
        "width": 404.0,
        "height": 520.0,
        "fill": "#ffc97e"
      },
      {
        "kind": "rect",
        "x": -214.0,
        "y": -303.0,
        "z": 0,
        "width": 478.0,
        "height": 100.0,
        "fill": "#ffdecb"
      },
      {
        "kind": "rect",
        "x": -274.0,
        "y": -143.0,
        "z": 0,
        "width": 535.0,
        "height": 100.0,
        "fill": "#7f727a"
      }
    ],
    "labels": [
      {
        "kind": "label",
        "x": -430.0,
        "y": -17.0,
        "z": 2,
        "width": 91.0,
        "height": 56.0,
        "lines": [
          "SBI BANK",
          "EIGRP - 100",
          "DHCP"
        ]
      },
      {
        "kind": "label",
        "x": 21.0,
        "y": -7.0,
        "z": 2,
        "width": 93.0,
        "height": 56.0,
        "lines": [
          "KOTAK BANK",
          "EIGRP - 200",
          "DHCP"
        ]
      },
      {
        "kind": "label",
        "x": -184.0,
        "y": -299.0,
        "z": 2,
        "width": 67.0,
        "height": 24.0,
        "lines": [
          "BGP 100"
        ]
      },
      {
        "kind": "label",
        "x": -265.0,
        "y": -133.0,
        "z": 2,
        "width": 82.0,
        "height": 56.0,
        "lines": [
          "BGP 300",
          "EIGRP 100",
          "EIGRP 200"
        ]
      },
      {
        "kind": "label",
        "x": -52.0,
        "y": -90.0,
        "z": 2,
        "width": 57.0,
        "height": 24.0,
        "lines": [
          "1.1.1.1"
        ]
      },
      {
        "kind": "label",
        "x": -50.0,
        "y": -252.0,
        "z": 2,
        "width": 57.0,
        "height": 24.0,
        "lines": [
          "4.4.4.4"
        ]
      },
      {
        "kind": "label",
        "x": -281.0,
        "y": 44.0,
        "z": 2,
        "width": 57.0,
        "height": 24.0,
        "lines": [
          "2.2.2.2"
        ]
      },
      {
        "kind": "label",
        "x": 183.0,
        "y": 31.0,
        "z": 2,
        "width": 57.0,
        "height": 24.0,
        "lines": [
          "3.3.3.3"
        ]
      },
      {
        "kind": "label",
        "x": 12.0,
        "y": -295.0,
        "z": 2,
        "width": 251.0,
        "height": 93.0,
        "lines": [
          "WEBSITE IP ADDRESS",
          "GOOGLE    -  142.250.183.14",
          "YOUTUBE   -  142.250.195.14",
          "FACEBOOK  - 157.240.22.35"
        ]
      }
    ],
    "notes": []
  },
  {
    "slug": "ipsec-site-to-site-vpn",
    "fileName": "ipsec-site-to-site-vpn.gns3",
    "gns3Name": "IP-SEC",
    "title": "Site-to-Site IPsec VPN Tunnel (IKE Phase 1 & Phase 2)",
    "subtitle": "Encrypted HQ-to-Branch Tunneling over Untrusted Transit Link",
    "category": "Network Security",
    "featured": true,
    "protocols": [
      "IPsec",
      "IKEv1 / ISAKMP",
      "ACL",
      "Cisco IOS"
    ],
    "summary": "Configured a Site-to-Site IPsec VPN tunnel between two Cisco c7200 edge routers (R1: 192.168.12.1 \u2194 R2: 192.168.12.2) to securely encrypt traffic between LAN 192.168.1.0/24 and LAN 192.168.2.0/24.",
    "highlights": [
      "Configured ISAKMP Phase 1 policy (3DES encryption, MD5 hash, pre-shared key authentication, Diffie-Hellman Group 2) and peer key bindings.",
      "Defined extended ACL 'IPSEC' matching interesting site-to-site traffic (192.168.1.0/24 \u2194 192.168.2.0/24) and bound transform-set 'TS' (esp-3des esp-md5-hmac) via crypto map 'CMAP' on GigabitEthernet2/0.",
      "Verified end-to-end encrypted communication between PC1 (192.168.1.2) and PC2 (192.168.2.2) and inspected Phase 1/Phase 2 security associations."
    ],
    "verification": [
      "show crypto isakmp sa",
      "show crypto ipsec sa",
      "show crypto map",
      "ping 192.168.2.2"
    ],
    "stats": {
      "totalNodes": 4,
      "routers": 2,
      "switches": 0,
      "pcs": 2,
      "links": 3
    },
    "viewBox": {
      "x": -356.0,
      "y": -432.0,
      "width": 738.0,
      "height": 472.0
    },
    "nodes": [
      {
        "id": "05c9520b-2d4c-4177-8189-8eb78bd12268",
        "name": "PC1",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": -209.0,
        "y": -99.0,
        "cx": -176.5,
        "cy": -69.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "1648fc68-5ef1-4531-b455-e87ffc0df9b0",
        "name": "PC2",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": 173.0,
        "y": -102.0,
        "cx": 205.5,
        "cy": -72.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "670c7e91-e4c1-4022-9d23-45c79a6b74d5",
        "name": "R1",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -206.0,
        "y": -342.0,
        "cx": -173.0,
        "cy": -319.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "1c756b89-5185-4fc4-9903-fb09f8e36ecb",
        "name": "R2",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": 165.0,
        "y": -342.0,
        "cx": 198.0,
        "cy": -319.5,
        "width": 66.0,
        "height": 45.0
      }
    ],
    "links": [
      {
        "id": "4d4eae2a-81e7-4fdc-8a5b-152b94ec2645",
        "source": "R1",
        "sourceId": "670c7e91-e4c1-4022-9d23-45c79a6b74d5",
        "sourcePort": "g2/0",
        "target": "R2",
        "targetId": "1c756b89-5185-4fc4-9903-fb09f8e36ecb",
        "targetPort": "g2/0"
      },
      {
        "id": "0e860e88-631d-4e20-ba96-0cdd75956725",
        "source": "R1",
        "sourceId": "670c7e91-e4c1-4022-9d23-45c79a6b74d5",
        "sourcePort": "g1/0",
        "target": "PC1",
        "targetId": "05c9520b-2d4c-4177-8189-8eb78bd12268",
        "targetPort": "e0"
      },
      {
        "id": "e63b37d5-a16f-47dc-a493-ec693122cd2d",
        "source": "R2",
        "sourceId": "1c756b89-5185-4fc4-9903-fb09f8e36ecb",
        "sourcePort": "g1/0",
        "target": "PC2",
        "targetId": "1648fc68-5ef1-4531-b455-e87ffc0df9b0",
        "targetPort": "e0"
      }
    ],
    "zones": [],
    "labels": [
      {
        "kind": "label",
        "x": 159.0,
        "y": -397.0,
        "z": 2,
        "width": 98.0,
        "height": 24.0,
        "lines": [
          "192.168.12.2"
        ]
      },
      {
        "kind": "label",
        "x": -247.0,
        "y": -388.0,
        "z": 2,
        "width": 98.0,
        "height": 24.0,
        "lines": [
          "192.168.12.1"
        ]
      },
      {
        "kind": "label",
        "x": 248.0,
        "y": -257.0,
        "z": 2,
        "width": 90.0,
        "height": 24.0,
        "lines": [
          "192.168.2.1"
        ]
      },
      {
        "kind": "label",
        "x": -293.0,
        "y": -271.0,
        "z": 2,
        "width": 90.0,
        "height": 24.0,
        "lines": [
          "192.168.1.1"
        ]
      },
      {
        "kind": "label",
        "x": 257.0,
        "y": -91.0,
        "z": 2,
        "width": 90.0,
        "height": 24.0,
        "lines": [
          "192.168.2.2"
        ]
      },
      {
        "kind": "label",
        "x": -321.0,
        "y": -109.0,
        "z": 2,
        "width": 90.0,
        "height": 24.0,
        "lines": [
          "192.168.1.2"
        ]
      }
    ],
    "notes": [
      {
        "label": "IOS Config Note #1",
        "text": "FOR PHASE-1\n\ncrypto isakmp policy 1\n encr 3des\n hash md5\n authentication pre-share\n group 2\n\ncrypto isakmp key RTL address 192.168.12.2\nip access-list extended IPSEC\npermit ip 192.168.1.0 0.0.0.255 192.168.2.0 0.0.0.255\nexit\n\nFOR PHASE-2\n\ncrypto ipsec transform-set TS esp-3des esp-md5-hmac\ncrypto map CMAP 10 ipsec-isakmp\n set peer 192.168.12.2\n set transform-set TS\n match address IPSEC\nexit\n\n\ninterface GigabitEthernet2/0\n crypto map CMAP\nexit"
      },
      {
        "label": "IOS Config Note #2",
        "text": "FOR PHASE-1\n\ncrypto isakmp policy 1\n encr 3des\n hash md5\n authentication pre-share\n group 2\n\ncrypto isakmp key RTL address 192.168.12.1\nip access-list extended IPSEC\npermit ip 192.168.2.0 0.0.0.255 192.168.1.0 0.0.0.255\nexit\n\nFOR PHASE-2\n\ncrypto ipsec transform-set TS esp-3des esp-md5-hmac\ncrypto map CMAP 10 ipsec-isakmp\n set peer 192.168.12.1\n set transform-set TS\n match address IPSEC\nexit\n\n\ninterface GigabitEthernet2/0\n crypto map CMAP\nexit"
      }
    ]
  },
  {
    "slug": "Real_time_BMS_project",
    "fileName": "Real_time_BMS_project.pkt",
    "gns3Name": "Real time BMS project",
    "title": "Real-Time BMS Campus Network: Multi-VLAN & SVI Routing",
    "subtitle": "Cisco 3650-24PS Core-to-Branch Switching \u00b7 9 VLANs (Departments, CCTV & Server) + L3 SVIs",
    "category": "Switching & VLANs",
    "featured": true,
    "protocols": [
      "VLAN",
      "SVI / Inter-VLAN",
      "802.1Q Trunk",
      "PVST+",
      "Packet Tracer"
    ],
    "summary": "Designed a Building Management System (BMS) campus network in Cisco Packet Tracer using five Catalyst 3650-24PS multilayer switches\u2014connecting MAIN_SWITCH to four branch switches (BRANCH_1\u2013BRANCH_4) via 802.1Q trunks with Layer 3 SVI routing across departmental LANs, CCTV subnets, and SERVER VLAN 100.",
    "highlights": [
      "Configured MAIN_SWITCH with `ip routing`, PVST+, and 9 Switched Virtual Interfaces (SVIs): VLAN 3 SALES (192.168.3.100), VLAN 4 CCTV_1 (192.168.4.100), VLAN 5 HR (192.168.5.100), VLAN 6 CCTV_2 (192.168.6.100), VLAN 7 MANOJ (192.168.7.100), VLAN 8 CCTV_3 (192.168.8.100), VLAN 9 KUMAR (192.168.9.100), VLAN 10 CCTV_4 (192.168.10.100), and VLAN 100 SERVER (192.168.100.100).",
      "Segmented each branch 3650-24PS switch (BRANCH_1\u2013BRANCH_4) with Gig1/0/1 802.1Q trunk uplinks, Gig1/0/2\u201310 assigned to departmental user VLANs, and Gig1/0/11\u201320 dedicated to isolated CCTV surveillance VLANs.",
      "Connected department endpoints (PC0 192.168.3.1, PC1 192.168.5.1, PC2 192.168.7.1, PC3 192.168.9.1) through core SVIs to the central SERVER host PC4 (192.168.100.1) on MAIN_SWITCH Gig1/0/5."
    ],
    "verification": [
      "show vlan brief",
      "show interfaces trunk",
      "show ip interface brief",
      "show ip route",
      "show spanning-tree"
    ],
    "stats": {
      "totalNodes": 10,
      "routers": 0,
      "switches": 5,
      "pcs": 5,
      "links": 9
    },
    "viewBox": {
      "x": 11.0,
      "y": -20.0,
      "width": 1324.5,
      "height": 745.0
    },
    "nodes": [
      {
        "id": "save-ref-id:11327357684303789730",
        "name": "MAIN_SWITCH",
        "role": "switch",
        "nodeType": "multilayer_switch",
        "platform": "Cisco 3650-24PS",
        "x": 795.0,
        "y": 106.0,
        "cx": 831.0,
        "cy": 122.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "save-ref-id:2832719944842941817",
        "name": "BRANCH_1",
        "role": "switch",
        "nodeType": "multilayer_switch",
        "platform": "Cisco 3650-24PS",
        "x": 498.0,
        "y": 303.0,
        "cx": 534.0,
        "cy": 319.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "save-ref-id:2295458366396673874",
        "name": "BRANCH_2",
        "role": "switch",
        "nodeType": "multilayer_switch",
        "platform": "Cisco 3650-24PS",
        "x": 668.0,
        "y": 412.0,
        "cx": 704.0,
        "cy": 428.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "save-ref-id:18019411079550062952",
        "name": "BRANCH_3",
        "role": "switch",
        "nodeType": "multilayer_switch",
        "platform": "Cisco 3650-24PS",
        "x": 903.0,
        "y": 419.0,
        "cx": 939.0,
        "cy": 435.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "save-ref-id:8240193444026245300",
        "name": "BRANCH_4",
        "role": "switch",
        "nodeType": "multilayer_switch",
        "platform": "Cisco 3650-24PS",
        "x": 1088.0,
        "y": 289.0,
        "cx": 1124.0,
        "cy": 305.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "save-ref-id:16661761694395833456",
        "name": "PC0",
        "role": "pc",
        "nodeType": "pc_pt",
        "platform": "PC-PT",
        "x": 497.5,
        "y": 578.0,
        "cx": 530.0,
        "cy": 607.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "save-ref-id:2193204819585736865",
        "name": "PC1",
        "role": "pc",
        "nodeType": "pc_pt",
        "platform": "PC-PT",
        "x": 659.5,
        "y": 581.0,
        "cx": 692.0,
        "cy": 610.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "save-ref-id:5876699219045530577",
        "name": "PC2",
        "role": "pc",
        "nodeType": "pc_pt",
        "platform": "PC-PT",
        "x": 908.5,
        "y": 586.0,
        "cx": 941.0,
        "cy": 615.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "save-ref-id:15622109114023469278",
        "name": "PC3",
        "role": "pc",
        "nodeType": "pc_pt",
        "platform": "PC-PT",
        "x": 1097.5,
        "y": 580.0,
        "cx": 1130.0,
        "cy": 609.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "save-ref-id:7206732833446271680",
        "name": "PC4",
        "role": "pc",
        "nodeType": "pc_pt",
        "platform": "PC-PT",
        "x": 1205.5,
        "y": 104.0,
        "cx": 1238.0,
        "cy": 133.5,
        "width": 65.0,
        "height": 59.0
      }
    ],
    "links": [
      {
        "id": "pkt-link-1",
        "source": "BRANCH_1",
        "sourceId": "save-ref-id:2832719944842941817",
        "sourcePort": "Gig1/0/1",
        "target": "MAIN_SWITCH",
        "targetId": "save-ref-id:11327357684303789730",
        "targetPort": "Gig1/0/1"
      },
      {
        "id": "pkt-link-2",
        "source": "MAIN_SWITCH",
        "sourceId": "save-ref-id:11327357684303789730",
        "sourcePort": "Gig1/0/2",
        "target": "BRANCH_4",
        "targetId": "save-ref-id:8240193444026245300",
        "targetPort": "Gig1/0/1"
      },
      {
        "id": "pkt-link-3",
        "source": "MAIN_SWITCH",
        "sourceId": "save-ref-id:11327357684303789730",
        "sourcePort": "Gig1/0/3",
        "target": "BRANCH_2",
        "targetId": "save-ref-id:2295458366396673874",
        "targetPort": "Gig1/0/1"
      },
      {
        "id": "pkt-link-4",
        "source": "MAIN_SWITCH",
        "sourceId": "save-ref-id:11327357684303789730",
        "sourcePort": "Gig1/0/4",
        "target": "BRANCH_3",
        "targetId": "save-ref-id:18019411079550062952",
        "targetPort": "Gig1/0/1"
      },
      {
        "id": "pkt-link-5",
        "source": "BRANCH_1",
        "sourceId": "save-ref-id:2832719944842941817",
        "sourcePort": "Gig1/0/2",
        "target": "PC0",
        "targetId": "save-ref-id:16661761694395833456",
        "targetPort": "Fa0"
      },
      {
        "id": "pkt-link-6",
        "source": "BRANCH_2",
        "sourceId": "save-ref-id:2295458366396673874",
        "sourcePort": "Gig1/0/2",
        "target": "PC1",
        "targetId": "save-ref-id:2193204819585736865",
        "targetPort": "Fa0"
      },
      {
        "id": "pkt-link-7",
        "source": "BRANCH_3",
        "sourceId": "save-ref-id:18019411079550062952",
        "sourcePort": "Gig1/0/2",
        "target": "PC2",
        "targetId": "save-ref-id:5876699219045530577",
        "targetPort": "Fa0"
      },
      {
        "id": "pkt-link-8",
        "source": "BRANCH_4",
        "sourceId": "save-ref-id:8240193444026245300",
        "sourcePort": "Gig1/0/2",
        "target": "PC3",
        "targetId": "save-ref-id:15622109114023469278",
        "targetPort": "Fa0"
      },
      {
        "id": "pkt-link-9",
        "source": "MAIN_SWITCH",
        "sourceId": "save-ref-id:11327357684303789730",
        "sourcePort": "Gig1/0/5",
        "target": "PC4",
        "targetId": "save-ref-id:7206732833446271680",
        "targetPort": "Fa0"
      }
    ],
    "zones": [],
    "labels": [
      {
        "kind": "label",
        "x": 375.0,
        "y": 290.0,
        "z": 40002,
        "width": 94.1,
        "height": 64,
        "lines": [
          "VLAN 3",
          "name SALES",
          "VLAN 4",
          "name CCTV_1"
        ]
      },
      {
        "kind": "label",
        "x": 552.0,
        "y": 343.0,
        "z": 40003,
        "width": 94.1,
        "height": 64,
        "lines": [
          "VLAN 5",
          "name HR",
          "VLAN 6",
          "name CCTV_2"
        ]
      },
      {
        "kind": "label",
        "x": 779.0,
        "y": 360.0,
        "z": 40004,
        "width": 94.1,
        "height": 64,
        "lines": [
          "VLAN 7",
          "name MANOJ",
          "VLAN 8",
          "name CCTV_3"
        ]
      },
      {
        "kind": "label",
        "x": 1155.0,
        "y": 269.0,
        "z": 40005,
        "width": 94.1,
        "height": 64,
        "lines": [
          "VLAN 9",
          "name KUMAR",
          "VLAN 10",
          "name CCTV_4"
        ]
      },
      {
        "kind": "label",
        "x": 46.0,
        "y": 15.0,
        "z": 40014,
        "width": 243.2,
        "height": 232,
        "lines": [
          "VLAN 3  ip add: 192.168.3.100",
          "name SALES",
          "VLAN 4  ip add 192.168.4.100",
          "name CCTV_1",
          "VLAN 5  ip add: 192.168.5.100",
          "name HR",
          "VLAN 6  ip add: 192.168.6.100",
          "name CCTV_2",
          "VLAN 7  ip add: 192.168.7.100",
          "name MANOJ",
          "VLAN 8  ip add: 192.168.8.100",
          "name CCTV_3",
          "VLAN 9  ip add: 192.168.9.100",
          "name KUMAR",
          "VLAN 10  ip add : 192.168.10.100",
          "name CCTV_4"
        ]
      },
      {
        "kind": "label",
        "x": 450.0,
        "y": 477.0,
        "z": 40015,
        "width": 94.1,
        "height": 22,
        "lines": [
          "192.168.3.1"
        ]
      },
      {
        "kind": "label",
        "x": 621.0,
        "y": 509.0,
        "z": 40016,
        "width": 94.1,
        "height": 22,
        "lines": [
          "192.168.5.1"
        ]
      },
      {
        "kind": "label",
        "x": 866.0,
        "y": 502.0,
        "z": 40017,
        "width": 94.1,
        "height": 22,
        "lines": [
          "192.168.7.1"
        ]
      },
      {
        "kind": "label",
        "x": 1053.0,
        "y": 486.0,
        "z": 40018,
        "width": 94.1,
        "height": 22,
        "lines": [
          "192.168.9.1"
        ]
      },
      {
        "kind": "label",
        "x": 696.0,
        "y": 30.0,
        "z": 40019,
        "width": 193.5,
        "height": 36,
        "lines": [
          "VLAN 100  192.168.100.100",
          "name SERVER"
        ]
      },
      {
        "kind": "label",
        "x": 1018.0,
        "y": 87.0,
        "z": 40020,
        "width": 108.3,
        "height": 22,
        "lines": [
          "192.168.100.1"
        ]
      }
    ],
    "notes": [
      {
        "label": "MAIN_SWITCH (Running Config)",
        "text": "hostname MAIN_SWITCH\n!\nspanning-tree mode pvst\n!\ninterface GigabitEthernet1/0/1\n switchport mode trunk\n!\ninterface GigabitEthernet1/0/2\n switchport mode trunk\n!\ninterface GigabitEthernet1/0/3\n switchport mode trunk\n!\ninterface GigabitEthernet1/0/4\n switchport mode trunk\n!\ninterface GigabitEthernet1/0/5\n switchport access vlan 100\n switchport mode access\n!\ninterface Vlan1\n no ip address\n shutdown\n!\ninterface Vlan3\n mac-address 000a.f394.8501\n ip address 192.168.3.100 255.255.255.0\n!\ninterface Vlan4\n mac-address 000a.f394.8502\n ip address 192.168.4.100 255.255.255.0\n!\ninterface Vlan5\n mac-address 000a.f394.8503\n ip address 192.168.5.100 255.255.255.0\n!\ninterface Vlan6\n mac-address 000a.f394.8504\n ip address 192.168.6.100 255.255.255.0\n!\ninterface Vlan7\n mac-address 000a.f394.8505\n ip address 192.168.7.100 255.255.255.0\n!\ninterface Vlan8\n mac-address 000a.f394.8506\n ip address 192.168.8.100 255.255.255.0\n!\ninterface Vlan9\n mac-address 000a.f394.8507\n ip address 192.168.9.100 255.255.255.0\n!\ninterface Vlan10\n mac-address 000a.f394.8508\n ip address 192.168.10.100 255.255.255.0\n!\ninterface Vlan100\n mac-address 000a.f394.8509\n ip address 192.168.100.100 255.255.255.0\n!\nend"
      },
      {
        "label": "BRANCH_1 (Running Config)",
        "text": "hostname BRANCH_1\n!\nspanning-tree mode pvst\n!\ninterface GigabitEthernet1/0/1\n switchport mode trunk\n!\ninterface GigabitEthernet1/0/2\n switchport access vlan 3\n switchport mode access\n!\ninterface GigabitEthernet1/0/3\n switchport access vlan 3\n switchport mode access\n!\ninterface GigabitEthernet1/0/4\n switchport access vlan 3\n switchport mode access\n!\ninterface GigabitEthernet1/0/5\n switchport access vlan 3\n switchport mode access\n!\ninterface GigabitEthernet1/0/6\n switchport access vlan 3\n switchport mode access\n!\ninterface GigabitEthernet1/0/7\n switchport access vlan 3\n switchport mode access\n!\ninterface GigabitEthernet1/0/8\n switchport access vlan 3\n switchport mode access\n!\ninterface GigabitEthernet1/0/9\n switchport access vlan 3\n switchport mode access\n!\ninterface GigabitEthernet1/0/10\n switchport access vlan 3\n switchport mode access\n!\ninterface GigabitEthernet1/0/11\n switchport access vlan 4\n switchport mode access\n!\ninterface GigabitEthernet1/0/12\n switchport access vlan 4\n switchport mode access\n!\ninterface GigabitEthernet1/0/13\n switchport access vlan 4\n switchport mode access\n!\ninterface GigabitEthernet1/0/14\n switchport access vlan 4\n switchport mode access\n!\ninterface GigabitEthernet1/0/15\n switchport access vlan 4\n switchport mode access\n!\ninterface GigabitEthernet1/0/16\n switchport access vlan 4\n switchport mode access\n!\ninterface GigabitEthernet1/0/17\n switchport access vlan 4\n switchport mode access\n!\ninterface GigabitEthernet1/0/18\n switchport access vlan 4\n switchport mode access\n!\ninterface GigabitEthernet1/0/19\n switchport access vlan 4\n switchport mode access\n!\ninterface GigabitEthernet1/0/20\n switchport access vlan 4\n switchport mode access\n!\ninterface Vlan1\n no ip address\n shutdown\n!\nend"
      },
      {
        "label": "BRANCH_2 (Running Config)",
        "text": "hostname BRANCH_2\n!\nspanning-tree mode pvst\n!\ninterface GigabitEthernet1/0/1\n switchport mode trunk\n!\ninterface GigabitEthernet1/0/2\n switchport access vlan 5\n switchport mode access\n!\ninterface GigabitEthernet1/0/3\n switchport access vlan 5\n switchport mode access\n!\ninterface GigabitEthernet1/0/4\n switchport access vlan 5\n switchport mode access\n!\ninterface GigabitEthernet1/0/5\n switchport access vlan 5\n switchport mode access\n!\ninterface GigabitEthernet1/0/6\n switchport access vlan 5\n switchport mode access\n!\ninterface GigabitEthernet1/0/7\n switchport access vlan 5\n switchport mode access\n!\ninterface GigabitEthernet1/0/8\n switchport access vlan 5\n switchport mode access\n!\ninterface GigabitEthernet1/0/9\n switchport access vlan 5\n switchport mode access\n!\ninterface GigabitEthernet1/0/10\n switchport access vlan 5\n switchport mode access\n!\ninterface GigabitEthernet1/0/11\n switchport access vlan 6\n switchport mode access\n!\ninterface GigabitEthernet1/0/12\n switchport access vlan 6\n switchport mode access\n!\ninterface GigabitEthernet1/0/13\n switchport access vlan 6\n switchport mode access\n!\ninterface GigabitEthernet1/0/14\n switchport access vlan 6\n switchport mode access\n!\ninterface GigabitEthernet1/0/15\n switchport access vlan 6\n switchport mode access\n!\ninterface GigabitEthernet1/0/16\n switchport access vlan 6\n switchport mode access\n!\ninterface GigabitEthernet1/0/17\n switchport access vlan 6\n switchport mode access\n!\ninterface GigabitEthernet1/0/18\n switchport access vlan 6\n switchport mode access\n!\ninterface GigabitEthernet1/0/19\n switchport access vlan 6\n switchport mode access\n!\ninterface GigabitEthernet1/0/20\n switchport access vlan 6\n switchport mode access\n!\ninterface Vlan1\n no ip address\n shutdown\n!\nend"
      },
      {
        "label": "BRANCH_3 (Running Config)",
        "text": "hostname BRANCH_3\n!\nspanning-tree mode pvst\n!\ninterface GigabitEthernet1/0/1\n switchport mode trunk\n!\ninterface GigabitEthernet1/0/2\n switchport access vlan 7\n switchport mode access\n!\ninterface GigabitEthernet1/0/3\n switchport access vlan 7\n switchport mode access\n!\ninterface GigabitEthernet1/0/4\n switchport access vlan 7\n switchport mode access\n!\ninterface GigabitEthernet1/0/5\n switchport access vlan 7\n switchport mode access\n!\ninterface GigabitEthernet1/0/6\n switchport access vlan 7\n switchport mode access\n!\ninterface GigabitEthernet1/0/7\n switchport access vlan 7\n switchport mode access\n!\ninterface GigabitEthernet1/0/8\n switchport access vlan 7\n switchport mode access\n!\ninterface GigabitEthernet1/0/9\n switchport access vlan 7\n switchport mode access\n!\ninterface GigabitEthernet1/0/10\n switchport access vlan 7\n switchport mode access\n!\ninterface GigabitEthernet1/0/11\n switchport access vlan 8\n switchport mode access\n!\ninterface GigabitEthernet1/0/12\n switchport access vlan 8\n switchport mode access\n!\ninterface GigabitEthernet1/0/13\n switchport access vlan 8\n switchport mode access\n!\ninterface GigabitEthernet1/0/14\n switchport access vlan 8\n switchport mode access\n!\ninterface GigabitEthernet1/0/15\n switchport access vlan 8\n switchport mode access\n!\ninterface GigabitEthernet1/0/16\n switchport access vlan 8\n switchport mode access\n!\ninterface GigabitEthernet1/0/17\n switchport access vlan 8\n switchport mode access\n!\ninterface GigabitEthernet1/0/18\n switchport access vlan 8\n switchport mode access\n!\ninterface GigabitEthernet1/0/19\n switchport access vlan 8\n switchport mode access\n!\ninterface GigabitEthernet1/0/20\n switchport access vlan 8\n switchport mode access\n!\ninterface Vlan1\n no ip address\n shutdown\n!\nend"
      },
      {
        "label": "BRANCH_4 (Running Config)",
        "text": "hostname BRANCH_4\n!\nspanning-tree mode pvst\n!\ninterface GigabitEthernet1/0/1\n switchport mode trunk\n!\ninterface GigabitEthernet1/0/2\n switchport access vlan 9\n switchport mode access\n!\ninterface GigabitEthernet1/0/3\n switchport access vlan 9\n switchport mode access\n!\ninterface GigabitEthernet1/0/4\n switchport access vlan 9\n switchport mode access\n!\ninterface GigabitEthernet1/0/5\n switchport access vlan 9\n switchport mode access\n!\ninterface GigabitEthernet1/0/6\n switchport access vlan 9\n switchport mode access\n!\ninterface GigabitEthernet1/0/7\n switchport access vlan 9\n switchport mode access\n!\ninterface GigabitEthernet1/0/8\n switchport access vlan 9\n switchport mode access\n!\ninterface GigabitEthernet1/0/9\n switchport access vlan 9\n switchport mode access\n!\ninterface GigabitEthernet1/0/10\n switchport access vlan 9\n switchport mode access\n!\ninterface GigabitEthernet1/0/11\n switchport access vlan 10\n switchport mode access\n!\ninterface GigabitEthernet1/0/12\n switchport access vlan 10\n switchport mode access\n!\ninterface GigabitEthernet1/0/13\n switchport access vlan 10\n switchport mode access\n!\ninterface GigabitEthernet1/0/14\n switchport access vlan 10\n switchport mode access\n!\ninterface GigabitEthernet1/0/15\n switchport access vlan 10\n switchport mode access\n!\ninterface GigabitEthernet1/0/16\n switchport access vlan 10\n switchport mode access\n!\ninterface GigabitEthernet1/0/17\n switchport access vlan 10\n switchport mode access\n!\ninterface GigabitEthernet1/0/18\n switchport access vlan 10\n switchport mode access\n!\ninterface GigabitEthernet1/0/19\n switchport access vlan 10\n switchport mode access\n!\ninterface GigabitEthernet1/0/20\n switchport access vlan 10\n switchport mode access\n!\ninterface Vlan1\n no ip address\n shutdown\n!\nend"
      }
    ]
  },
  {
    "slug": "VTP_Etherchannel",
    "fileName": "VTP_Etherchannel.pkt",
    "gns3Name": "VTP Etherchannel",
    "title": "VTP Domain Propagation & LACP / PAgP EtherChannel Lab",
    "subtitle": "VTPv2 (Server / Client / Transparent) + 3-Link LACP & 8-Link PAgP Port-Channels",
    "category": "Switching & VLANs",
    "featured": true,
    "protocols": [
      "VTP",
      "EtherChannel",
      "LACP / PAgP",
      "VLAN",
      "802.1Q Trunk",
      "Packet Tracer"
    ],
    "summary": "Built a multi-switch Cisco Packet Tracer campus lab demonstrating VTPv2 VLAN propagation (domain 'manoj', revision 6 across Server, Client, and Transparent switches), dual-protocol link aggregation using LACP (3-link Port-channel3) and PAgP (8-link Port-channel6), and inter-switch trunking.",
    "highlights": [
      "Configured VTPv2 domain 'manoj' with password authentication: Switch1 as VTP Server propagating VLAN 5 (mgmt), VLAN 6 (hr), and VLAN 10 (sales) to VTP Clients (Switch0, Switch2, Switch5), while Switch3 and Switch6 operate in VTP Transparent mode.",
      "Bundled an LACP 802.1Q trunk EtherChannel (Port-channel3) across 3 FastEthernet links between Switch0 (channel-group 3 mode active) and Switch5 (mode passive) connecting endpoints PC0 (192.168.1.1) and PC1 (192.168.1.2).",
      "Aggregated an 8-link PAgP EtherChannel (Port-channel6) between Switch6 (mode desirable) and Switch0 (mode auto), alongside LLDP-enabled Cisco 1941 routers (Router0 192.168.1.100 \u2194 Router1 192.168.2.100) and a secondary VLAN trunking cluster (Switch4, Switch7, Router2)."
    ],
    "verification": [
      "show vtp status",
      "show etherchannel summary",
      "show interfaces trunk",
      "show vlan brief",
      "show spanning-tree"
    ],
    "stats": {
      "totalNodes": 17,
      "routers": 3,
      "switches": 8,
      "pcs": 6,
      "links": 23
    },
    "viewBox": {
      "x": 348.0,
      "y": -4.0,
      "width": 2634.5,
      "height": 616.0
    },
    "nodes": [
      {
        "id": "save-ref-id:15243394637458166397",
        "name": "Switch0",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "Cisco Switch",
        "x": 871.0,
        "y": 278.0,
        "cx": 907.0,
        "cy": 294.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "save-ref-id:16383581664850096652",
        "name": "Switch1",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "Cisco Switch",
        "x": 722.0,
        "y": 138.0,
        "cx": 758.0,
        "cy": 154.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "save-ref-id:1784262858848050634",
        "name": "Switch2",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "Cisco Switch",
        "x": 499.0,
        "y": 145.0,
        "cx": 535.0,
        "cy": 161.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "save-ref-id:16281852880314797800",
        "name": "Switch3",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "Cisco Switch",
        "x": 1025.0,
        "y": 132.0,
        "cx": 1061.0,
        "cy": 148.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "save-ref-id:8613593095530986104",
        "name": "Switch5",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "Cisco Switch",
        "x": 1191.0,
        "y": 277.0,
        "cx": 1227.0,
        "cy": 293.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "save-ref-id:3941994086762788722",
        "name": "PC0",
        "role": "pc",
        "nodeType": "pc_pt",
        "platform": "PC-PT",
        "x": 805.5,
        "y": 465.0,
        "cx": 838.0,
        "cy": 494.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "save-ref-id:5383193652101897603",
        "name": "PC1",
        "role": "pc",
        "nodeType": "pc_pt",
        "platform": "PC-PT",
        "x": 1190.5,
        "y": 473.0,
        "cx": 1223.0,
        "cy": 502.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "save-ref-id:3348091715541996135",
        "name": "Router0",
        "role": "router",
        "nodeType": "pt_router",
        "platform": "Router",
        "x": 1571.5,
        "y": 142.0,
        "cx": 1604.5,
        "cy": 164.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "save-ref-id:5927698723708025164",
        "name": "Router1",
        "role": "router",
        "nodeType": "pt_router",
        "platform": "Router",
        "x": 1873.5,
        "y": 144.0,
        "cx": 1906.5,
        "cy": 166.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "save-ref-id:14096998896487805832",
        "name": "Switch6",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "Cisco Switch",
        "x": 520.0,
        "y": 280.0,
        "cx": 556.0,
        "cy": 296.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "save-ref-id:11931552870741167582",
        "name": "Switch4",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "Cisco Switch",
        "x": 2487.0,
        "y": 225.0,
        "cx": 2523.0,
        "cy": 241.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "save-ref-id:3485274867136125343",
        "name": "Switch7",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "Cisco Switch",
        "x": 2764.0,
        "y": 228.0,
        "cx": 2800.0,
        "cy": 244.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "save-ref-id:2126714270066740323",
        "name": "PC2",
        "role": "pc",
        "nodeType": "pc_pt",
        "platform": "PC-PT",
        "x": 2419.5,
        "y": 402.0,
        "cx": 2452.0,
        "cy": 431.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "save-ref-id:2902723388673954467",
        "name": "PC3",
        "role": "pc",
        "nodeType": "pc_pt",
        "platform": "PC-PT",
        "x": 2543.5,
        "y": 399.0,
        "cx": 2576.0,
        "cy": 428.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "save-ref-id:14959466059328367450",
        "name": "PC4",
        "role": "pc",
        "nodeType": "pc_pt",
        "platform": "PC-PT",
        "x": 2731.5,
        "y": 398.0,
        "cx": 2764.0,
        "cy": 427.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "save-ref-id:15846592701675341738",
        "name": "PC5",
        "role": "pc",
        "nodeType": "pc_pt",
        "platform": "PC-PT",
        "x": 2852.5,
        "y": 394.0,
        "cx": 2885.0,
        "cy": 423.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "save-ref-id:1556683436642941484",
        "name": "Router2",
        "role": "router",
        "nodeType": "pt_router",
        "platform": "Router",
        "x": 2771.5,
        "y": 61.0,
        "cx": 2804.5,
        "cy": 83.5,
        "width": 66.0,
        "height": 45.0
      }
    ],
    "links": [
      {
        "id": "pkt-link-1",
        "source": "Switch2",
        "sourceId": "save-ref-id:1784262858848050634",
        "sourcePort": "Fa0/1",
        "target": "Switch1",
        "targetId": "save-ref-id:16383581664850096652",
        "targetPort": "Fa0/1"
      },
      {
        "id": "pkt-link-2",
        "source": "Switch1",
        "sourceId": "save-ref-id:16383581664850096652",
        "sourcePort": "Fa0/2",
        "target": "Switch0",
        "targetId": "save-ref-id:15243394637458166397",
        "targetPort": "Fa0/1"
      },
      {
        "id": "pkt-link-3",
        "source": "Switch3",
        "sourceId": "save-ref-id:16281852880314797800",
        "sourcePort": "Fa0/1",
        "target": "Switch1",
        "targetId": "save-ref-id:16383581664850096652",
        "targetPort": "Fa0/3"
      },
      {
        "id": "pkt-link-4",
        "source": "Switch0",
        "sourceId": "save-ref-id:15243394637458166397",
        "sourcePort": "Fa0/2",
        "target": "Switch5",
        "targetId": "save-ref-id:8613593095530986104",
        "targetPort": "Fa0/1"
      },
      {
        "id": "pkt-link-5",
        "source": "Switch0",
        "sourceId": "save-ref-id:15243394637458166397",
        "sourcePort": "Fa0/3",
        "target": "Switch5",
        "targetId": "save-ref-id:8613593095530986104",
        "targetPort": "Fa0/2"
      },
      {
        "id": "pkt-link-6",
        "source": "Switch0",
        "sourceId": "save-ref-id:15243394637458166397",
        "sourcePort": "Fa0/4",
        "target": "Switch5",
        "targetId": "save-ref-id:8613593095530986104",
        "targetPort": "Fa0/3"
      },
      {
        "id": "pkt-link-7",
        "source": "PC0",
        "sourceId": "save-ref-id:3941994086762788722",
        "sourcePort": "Fa0",
        "target": "Switch0",
        "targetId": "save-ref-id:15243394637458166397",
        "targetPort": "Fa0/5"
      },
      {
        "id": "pkt-link-8",
        "source": "Switch5",
        "sourceId": "save-ref-id:8613593095530986104",
        "sourcePort": "Fa0/4",
        "target": "PC1",
        "targetId": "save-ref-id:5383193652101897603",
        "targetPort": "Fa0"
      },
      {
        "id": "pkt-link-9",
        "source": "Router0",
        "sourceId": "save-ref-id:3348091715541996135",
        "sourcePort": "Gig0/0",
        "target": "Router1",
        "targetId": "save-ref-id:5927698723708025164",
        "targetPort": "Gig0/0"
      },
      {
        "id": "pkt-link-10",
        "source": "Switch6",
        "sourceId": "save-ref-id:14096998896487805832",
        "sourcePort": "Fa0/1",
        "target": "Switch0",
        "targetId": "save-ref-id:15243394637458166397",
        "targetPort": "Fa0/6"
      },
      {
        "id": "pkt-link-11",
        "source": "Switch6",
        "sourceId": "save-ref-id:14096998896487805832",
        "sourcePort": "Fa0/2",
        "target": "Switch0",
        "targetId": "save-ref-id:15243394637458166397",
        "targetPort": "Fa0/7"
      },
      {
        "id": "pkt-link-12",
        "source": "Switch6",
        "sourceId": "save-ref-id:14096998896487805832",
        "sourcePort": "Fa0/3",
        "target": "Switch0",
        "targetId": "save-ref-id:15243394637458166397",
        "targetPort": "Fa0/8"
      },
      {
        "id": "pkt-link-13",
        "source": "Switch6",
        "sourceId": "save-ref-id:14096998896487805832",
        "sourcePort": "Fa0/4",
        "target": "Switch0",
        "targetId": "save-ref-id:15243394637458166397",
        "targetPort": "Fa0/9"
      },
      {
        "id": "pkt-link-14",
        "source": "Switch6",
        "sourceId": "save-ref-id:14096998896487805832",
        "sourcePort": "Fa0/5",
        "target": "Switch0",
        "targetId": "save-ref-id:15243394637458166397",
        "targetPort": "Fa0/10"
      },
      {
        "id": "pkt-link-15",
        "source": "Switch6",
        "sourceId": "save-ref-id:14096998896487805832",
        "sourcePort": "Fa0/6",
        "target": "Switch0",
        "targetId": "save-ref-id:15243394637458166397",
        "targetPort": "Fa0/11"
      },
      {
        "id": "pkt-link-16",
        "source": "Switch6",
        "sourceId": "save-ref-id:14096998896487805832",
        "sourcePort": "Fa0/7",
        "target": "Switch0",
        "targetId": "save-ref-id:15243394637458166397",
        "targetPort": "Fa0/12"
      },
      {
        "id": "pkt-link-17",
        "source": "Switch6",
        "sourceId": "save-ref-id:14096998896487805832",
        "sourcePort": "Fa0/8",
        "target": "Switch0",
        "targetId": "save-ref-id:15243394637458166397",
        "targetPort": "Fa0/13"
      },
      {
        "id": "pkt-link-18",
        "source": "Switch4",
        "sourceId": "save-ref-id:11931552870741167582",
        "sourcePort": "Fa0/1",
        "target": "Switch7",
        "targetId": "save-ref-id:3485274867136125343",
        "targetPort": "Fa0/1"
      },
      {
        "id": "pkt-link-19",
        "source": "PC2",
        "sourceId": "save-ref-id:2126714270066740323",
        "sourcePort": "Fa0",
        "target": "Switch4",
        "targetId": "save-ref-id:11931552870741167582",
        "targetPort": "Fa0/2"
      },
      {
        "id": "pkt-link-20",
        "source": "PC3",
        "sourceId": "save-ref-id:2902723388673954467",
        "sourcePort": "Fa0",
        "target": "Switch4",
        "targetId": "save-ref-id:11931552870741167582",
        "targetPort": "Fa0/3"
      },
      {
        "id": "pkt-link-21",
        "source": "PC4",
        "sourceId": "save-ref-id:14959466059328367450",
        "sourcePort": "Fa0",
        "target": "Switch7",
        "targetId": "save-ref-id:3485274867136125343",
        "targetPort": "Fa0/2"
      },
      {
        "id": "pkt-link-22",
        "source": "Switch7",
        "sourceId": "save-ref-id:3485274867136125343",
        "sourcePort": "Fa0/3",
        "target": "PC5",
        "targetId": "save-ref-id:15846592701675341738",
        "targetPort": "Fa0"
      },
      {
        "id": "pkt-link-23",
        "source": "Router2",
        "sourceId": "save-ref-id:1556683436642941484",
        "sourcePort": "Gig0/0",
        "target": "Switch7",
        "targetId": "save-ref-id:3485274867136125343",
        "targetPort": "Fa0/4"
      }
    ],
    "zones": [],
    "labels": [
      {
        "kind": "label",
        "x": 2696.0,
        "y": 183.0,
        "z": 40005,
        "width": 37.3,
        "height": 22,
        "lines": [
          "150"
        ]
      },
      {
        "kind": "label",
        "x": 2523.0,
        "y": 298.0,
        "z": 40006,
        "width": 37.3,
        "height": 22,
        "lines": [
          "300"
        ]
      },
      {
        "kind": "label",
        "x": 2812.0,
        "y": 302.0,
        "z": 40007,
        "width": 37.3,
        "height": 22,
        "lines": [
          "300"
        ]
      },
      {
        "kind": "label",
        "x": 2382.0,
        "y": 289.0,
        "z": 40002,
        "width": 37.3,
        "height": 22,
        "lines": [
          "100"
        ]
      },
      {
        "kind": "label",
        "x": 2541.0,
        "y": 176.0,
        "z": 40004,
        "width": 37.3,
        "height": 22,
        "lines": [
          "100"
        ]
      },
      {
        "kind": "label",
        "x": 2725.0,
        "y": 307.0,
        "z": 40003,
        "width": 37.3,
        "height": 22,
        "lines": [
          "150"
        ]
      },
      {
        "kind": "label",
        "x": 1073.0,
        "y": 117.0,
        "z": 40005,
        "width": 94.1,
        "height": 22,
        "lines": [
          "TRANSPARENT"
        ]
      },
      {
        "kind": "label",
        "x": 767.0,
        "y": 332.0,
        "z": 40011,
        "width": 44.4,
        "height": 22,
        "lines": [
          "AUTO"
        ]
      },
      {
        "kind": "label",
        "x": 625.0,
        "y": 338.0,
        "z": 40016,
        "width": 44.4,
        "height": 22,
        "lines": [
          "PAGP"
        ]
      },
      {
        "kind": "label",
        "x": 997.0,
        "y": 337.0,
        "z": 40017,
        "width": 44.4,
        "height": 22,
        "lines": [
          "LACP"
        ]
      },
      {
        "kind": "label",
        "x": 455.0,
        "y": 330.0,
        "z": 40010,
        "width": 79.9,
        "height": 22,
        "lines": [
          "DESIRABLE"
        ]
      },
      {
        "kind": "label",
        "x": 786.0,
        "y": 526.0,
        "z": 40003,
        "width": 94.1,
        "height": 22,
        "lines": [
          "192.168.1.1"
        ]
      },
      {
        "kind": "label",
        "x": 1237.0,
        "y": 261.0,
        "z": 40006,
        "width": 58.6,
        "height": 22,
        "lines": [
          "CLIENT"
        ]
      },
      {
        "kind": "label",
        "x": 1109.0,
        "y": 215.0,
        "z": 40014,
        "width": 65.7,
        "height": 22,
        "lines": [
          "PASSIVE"
        ]
      },
      {
        "kind": "label",
        "x": 795.0,
        "y": 260.0,
        "z": 40002,
        "width": 58.6,
        "height": 22,
        "lines": [
          "CLIENT"
        ]
      },
      {
        "kind": "label",
        "x": 1163.0,
        "y": 528.0,
        "z": 40004,
        "width": 94.1,
        "height": 22,
        "lines": [
          "192.168.1.2"
        ]
      },
      {
        "kind": "label",
        "x": 677.0,
        "y": 96.0,
        "z": 40000,
        "width": 58.6,
        "height": 22,
        "lines": [
          "SERVER"
        ]
      },
      {
        "kind": "label",
        "x": 383.0,
        "y": 266.0,
        "z": 40018,
        "width": 94.1,
        "height": 22,
        "lines": [
          "TRANSPARENT"
        ]
      },
      {
        "kind": "label",
        "x": 403.0,
        "y": 139.0,
        "z": 40001,
        "width": 58.6,
        "height": 22,
        "lines": [
          "CLIENT"
        ]
      },
      {
        "kind": "label",
        "x": 911.0,
        "y": 223.0,
        "z": 40013,
        "width": 58.6,
        "height": 22,
        "lines": [
          "ACTIVE"
        ]
      }
    ],
    "notes": [
      {
        "label": "Switch0 (Running Config)",
        "text": "hostname Switch\n!\nspanning-tree mode pvst\nspanning-tree extend system-id\n!\ninterface Port-channel3\n switchport mode trunk\n!\ninterface FastEthernet0/2\n switchport mode trunk\n channel-group 3 mode active\n!\ninterface FastEthernet0/3\n switchport mode trunk\n channel-group 3 mode active\n!\ninterface FastEthernet0/4\n switchport mode trunk\n channel-group 3 mode active\n!\ninterface FastEthernet0/6\n channel-group 6 mode auto\n!\ninterface FastEthernet0/7\n channel-group 6 mode auto\n!\ninterface FastEthernet0/8\n channel-group 6 mode auto\n!\ninterface FastEthernet0/9\n channel-group 6 mode auto\n!\ninterface FastEthernet0/10\n channel-group 6 mode auto\n!\ninterface FastEthernet0/11\n channel-group 6 mode auto\n!\ninterface FastEthernet0/12\n channel-group 6 mode auto\n!\ninterface FastEthernet0/13\n channel-group 6 mode auto\n!\ninterface Vlan1\n no ip address\n shutdown\n!\nend"
      },
      {
        "label": "Switch1 (Running Config)",
        "text": "hostname Switch\n!\nspanning-tree mode pvst\nspanning-tree extend system-id\n!\ninterface FastEthernet0/1\n switchport mode trunk\n!\ninterface FastEthernet0/2\n switchport mode trunk\n!\ninterface Vlan1\n no ip address\n shutdown\n!\nend"
      },
      {
        "label": "Switch2 (Running Config)",
        "text": "hostname Switch\n!\nspanning-tree mode pvst\nspanning-tree extend system-id\n!\ninterface Vlan1\n no ip address\n shutdown\n!\nend"
      },
      {
        "label": "Switch3 (Running Config)",
        "text": "hostname Switch\n!\nvtp mode transparent\n!\nspanning-tree mode pvst\nspanning-tree extend system-id\n!\ninterface Vlan1\n no ip address\n shutdown\n!\nend"
      },
      {
        "label": "Switch5 (Running Config)",
        "text": "hostname Switch\n!\nspanning-tree mode pvst\nspanning-tree extend system-id\n!\ninterface Port-channel3\n switchport mode trunk\n!\ninterface FastEthernet0/1\n switchport mode trunk\n channel-group 3 mode passive\n!\ninterface FastEthernet0/2\n switchport mode trunk\n channel-group 3 mode passive\n!\ninterface FastEthernet0/3\n switchport mode trunk\n channel-group 3 mode passive\n!\ninterface Vlan1\n no ip address\n shutdown\n!\nend"
      },
      {
        "label": "Router0 (Running Config)",
        "text": "hostname Router\n!\nlicense udi pid CISCO1941/K9 sn FTX1524D76H-\n!\nlldp run\n!\nspanning-tree mode pvst\n!\ninterface GigabitEthernet0/0\n ip address 192.168.1.100 255.255.255.0\n duplex auto\n speed auto\n!\ninterface GigabitEthernet0/1\n no ip address\n duplex auto\n speed auto\n shutdown\n!\ninterface GigabitEthernet0/0/0\n no ip address\n shutdown\n!\ninterface Vlan1\n no ip address\n shutdown\n!\nend"
      },
      {
        "label": "Router1 (Running Config)",
        "text": "hostname Router\n!\nlicense udi pid CISCO1941/K9 sn FTX15249RYH-\n!\nlldp run\n!\nspanning-tree mode pvst\n!\ninterface GigabitEthernet0/0\n ip address 192.168.2.100 255.255.255.0\n duplex auto\n speed auto\n!\ninterface GigabitEthernet0/1\n no ip address\n duplex auto\n speed auto\n shutdown\n!\ninterface GigabitEthernet0/0/0\n no ip address\n shutdown\n!\ninterface Vlan1\n no ip address\n shutdown\n!\nend"
      },
      {
        "label": "Switch6 (Running Config)",
        "text": "hostname Switch\n!\nvtp mode transparent\n!\nspanning-tree mode pvst\nspanning-tree extend system-id\n!\ninterface FastEthernet0/1\n channel-group 6 mode desirable\n!\ninterface FastEthernet0/2\n channel-group 6 mode desirable\n!\ninterface FastEthernet0/3\n channel-group 6 mode desirable\n!\ninterface FastEthernet0/4\n channel-group 6 mode desirable\n!\ninterface FastEthernet0/5\n channel-group 6 mode desirable\n!\ninterface FastEthernet0/6\n channel-group 6 mode desirable\n!\ninterface FastEthernet0/7\n channel-group 6 mode desirable\n!\ninterface FastEthernet0/8\n channel-group 6 mode desirable\n!\ninterface Vlan1\n no ip address\n shutdown\n!\nend"
      },
      {
        "label": "Switch4 (Running Config)",
        "text": "hostname Switch\n!\nspanning-tree mode pvst\nspanning-tree extend system-id\n!\ninterface Vlan1\n no ip address\n shutdown\n!\nend"
      },
      {
        "label": "Switch7 (Running Config)",
        "text": "hostname Switch\n!\nspanning-tree mode pvst\nspanning-tree extend system-id\n!\ninterface Vlan1\n no ip address\n shutdown\n!\nend"
      },
      {
        "label": "Router2 (Running Config)",
        "text": "hostname Router\n!\nip cef\nno ipv6 cef\n!\nlicense udi pid CISCO1941/K9 sn FTX15240WV5-\n!\nspanning-tree mode pvst\n!\ninterface GigabitEthernet0/0\n no ip address\n duplex auto\n speed auto\n shutdown\n!\ninterface GigabitEthernet0/1\n no ip address\n duplex auto\n speed auto\n shutdown\n!\ninterface Vlan1\n no ip address\n shutdown\n!\nend"
      }
    ]
  },
  {
    "slug": "nat-static-dynamic-pat",
    "fileName": "nat-static-dynamic-pat.gns3",
    "gns3Name": "NAT  (STATIC,DYNAMIC,PAT)",
    "title": "Enterprise NAT Suite: Static NAT, Dynamic NAT & PAT (Overload)",
    "subtitle": "26-Node Multi-Segment Address Translation Lab (Private \u2194 Public IPv4)",
    "category": "Edge & Address Translation",
    "featured": true,
    "protocols": [
      "NAT",
      "PAT",
      "ACL",
      "IPv4",
      "Cisco IOS"
    ],
    "summary": "Built a comprehensive 26-node GNS3 topology demonstrating all three IPv4 Network Address Translation modes\u2014one-to-one Static NAT, pool-based Dynamic NAT, and port-overloaded PAT\u2014across five Cisco c7200 routers, eight switches, and thirteen VPCS hosts.",
    "highlights": [
      "Configured Static NAT mappings translating internal hosts (192.168.1.x / 192.168.3.x) to dedicated public addresses (200.14.35.x / 200.14.36.x).",
      "Implemented Dynamic NAT on R4 using ACL 6 (192.168.6.0/24) mapped to a public address pool (200.14.35.160\u2013163).",
      "Deployed PAT (NAT Overload) on R5 using ACL 3 (192.168.10.0/24) sharing the GigabitEthernet1/0 outside interface."
    ],
    "verification": [
      "show ip nat translations",
      "show ip nat statistics",
      "show access-lists",
      "debug ip nat"
    ],
    "stats": {
      "totalNodes": 26,
      "routers": 5,
      "switches": 8,
      "pcs": 13,
      "links": 22
    },
    "viewBox": {
      "x": -1017.0,
      "y": -338.0,
      "width": 2032.0,
      "height": 970.0
    },
    "nodes": [
      {
        "id": "3e3ddbe5-6a8d-4a71-80d7-240b6292a7bd",
        "name": "R1",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -485.0,
        "y": -224.0,
        "cx": -452.0,
        "cy": -201.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "c7250603-8761-402a-a0b9-529e0410a2f9",
        "name": "Switch1",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "ETHERNET_SWITCH",
        "x": -78.0,
        "y": -215.0,
        "cx": -42.0,
        "cy": -199.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "7ae72a21-6f4a-42a4-a8c3-4c3a65b8960c",
        "name": "PC1",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": -554.0,
        "y": 60.0,
        "cx": -521.5,
        "cy": 89.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "ac85566b-f141-4b53-b331-d1123bdfb58b",
        "name": "PC2",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": -72.0,
        "y": 44.0,
        "cx": -39.5,
        "cy": 73.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "311cd5ef-e308-40c2-a0e1-fd1f4a579741",
        "name": "PC3",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": -418.0,
        "y": 66.0,
        "cx": -385.5,
        "cy": 95.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "0bedda30-b278-4e7f-9192-4387001b8176",
        "name": "Switch2",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "ETHERNET_SWITCH",
        "x": -487.0,
        "y": -69.0,
        "cx": -451.0,
        "cy": -53.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "28a7f0fb-4d22-4c2c-b342-a05ef941cca5",
        "name": "R2",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": 393.0,
        "y": -236.0,
        "cx": 426.0,
        "cy": -213.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "a8b9a17c-788d-40d2-8a15-d187758741e7",
        "name": "R3",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": 782.0,
        "y": -238.0,
        "cx": 815.0,
        "cy": -215.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "cfa65b28-f8f5-4549-a229-ee743a534aca",
        "name": "PC4",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": 321.0,
        "y": 91.0,
        "cx": 353.5,
        "cy": 120.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "77f249c7-682f-48f4-bf2a-1ff62e9ea0bb",
        "name": "PC5",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": 506.0,
        "y": 97.0,
        "cx": 538.5,
        "cy": 126.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "285b685f-2c76-4fc2-91f6-28c27b255ee0",
        "name": "PC6",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": 724.0,
        "y": 87.0,
        "cx": 756.5,
        "cy": 116.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "faee2957-adfb-43a3-a521-862048353afd",
        "name": "PC7",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": 885.0,
        "y": 84.0,
        "cx": 917.5,
        "cy": 113.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "fa68cbc4-2266-4417-ace0-8f30816ca73c",
        "name": "Switch3",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "ETHERNET_SWITCH",
        "x": 389.0,
        "y": -50.0,
        "cx": 425.0,
        "cy": -34.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "1c4d42c9-3f6e-4d45-be59-524313e885b6",
        "name": "Switch4",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "ETHERNET_SWITCH",
        "x": 786.0,
        "y": -55.0,
        "cx": 822.0,
        "cy": -39.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "e1efe18b-9ea2-489a-bffa-6ff3b4a2ede8",
        "name": "R4",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -878.0,
        "y": 171.0,
        "cx": -845.0,
        "cy": 193.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "b78f0c21-016e-41c8-9014-c27a65b93517",
        "name": "Switch5",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "ETHERNET_SWITCH",
        "x": -886.0,
        "y": 317.0,
        "cx": -850.0,
        "cy": 333.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "54e6fb10-528d-4805-9dfc-4733b6b8abcb",
        "name": "PC8",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": -952.0,
        "y": 481.0,
        "cx": -919.5,
        "cy": 510.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "926fa7a1-a4b7-43bd-9554-9cab5acbf40d",
        "name": "PC9",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": -818.0,
        "y": 493.0,
        "cx": -785.5,
        "cy": 522.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "25de3f91-5895-4530-93d1-3413f244068a",
        "name": "Switch6",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "ETHERNET_SWITCH",
        "x": -594.0,
        "y": 175.0,
        "cx": -558.0,
        "cy": 191.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "f44dfb72-cb2c-4d9a-ba5e-e588da9ba3c3",
        "name": "PC10",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": -589.0,
        "y": 380.0,
        "cx": -556.5,
        "cy": 409.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "00195a63-8e7d-4c65-af20-ee24e9c27855",
        "name": "R5",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -23.0,
        "y": 192.0,
        "cx": 10.0,
        "cy": 214.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "ca1f28be-3f45-4427-a680-cbe0aaca7d17",
        "name": "Switch7",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "ETHERNET_SWITCH",
        "x": 281.0,
        "y": 198.0,
        "cx": 317.0,
        "cy": 214.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "ec99966b-8a4c-413e-aaaf-0b588c709e72",
        "name": "PC11",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": -98.0,
        "y": 418.0,
        "cx": -65.5,
        "cy": 447.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "d95c8ed9-2714-4ef1-8541-7a5004a37a7d",
        "name": "PC12",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": 47.0,
        "y": 419.0,
        "cx": 79.5,
        "cy": 448.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "0e116bfc-ca50-4494-b6c0-8cea54216c07",
        "name": "PC13",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": 289.0,
        "y": 411.0,
        "cx": 321.5,
        "cy": 440.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "0916e9ed-99e5-43a3-86dd-84d948682afd",
        "name": "Switch8",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "ETHERNET_SWITCH",
        "x": -26.0,
        "y": 318.0,
        "cx": 10.0,
        "cy": 334.0,
        "width": 72.0,
        "height": 32.0
      }
    ],
    "links": [
      {
        "id": "abb9150d-6896-4a9f-a8f7-76e30a3db912",
        "source": "R1",
        "sourceId": "3e3ddbe5-6a8d-4a71-80d7-240b6292a7bd",
        "sourcePort": "g2/0",
        "target": "Switch1",
        "targetId": "c7250603-8761-402a-a0b9-529e0410a2f9",
        "targetPort": "e0"
      },
      {
        "id": "b33ebb5d-0f26-4fc2-8d1b-4668f03f4920",
        "source": "Switch1",
        "sourceId": "c7250603-8761-402a-a0b9-529e0410a2f9",
        "sourcePort": "e1",
        "target": "PC2",
        "targetId": "ac85566b-f141-4b53-b331-d1123bdfb58b",
        "targetPort": "e0"
      },
      {
        "id": "64efca04-57b5-40dd-b070-28dea62e6348",
        "source": "PC1",
        "sourceId": "7ae72a21-6f4a-42a4-a8c3-4c3a65b8960c",
        "sourcePort": "e0",
        "target": "Switch2",
        "targetId": "0bedda30-b278-4e7f-9192-4387001b8176",
        "targetPort": "e0"
      },
      {
        "id": "df7bc4f9-4bee-46b0-952b-b70e50a06bb8",
        "source": "PC3",
        "sourceId": "311cd5ef-e308-40c2-a0e1-fd1f4a579741",
        "sourcePort": "e0",
        "target": "Switch2",
        "targetId": "0bedda30-b278-4e7f-9192-4387001b8176",
        "targetPort": "e1"
      },
      {
        "id": "8b054e42-1960-4ebd-8e8f-3ca8a27930ff",
        "source": "Switch2",
        "sourceId": "0bedda30-b278-4e7f-9192-4387001b8176",
        "sourcePort": "e2",
        "target": "R1",
        "targetId": "3e3ddbe5-6a8d-4a71-80d7-240b6292a7bd",
        "targetPort": "g1/0"
      },
      {
        "id": "aaf078f6-9b42-434e-b5eb-7599e6bb70d5",
        "source": "PC4",
        "sourceId": "cfa65b28-f8f5-4549-a229-ee743a534aca",
        "sourcePort": "e0",
        "target": "Switch3",
        "targetId": "fa68cbc4-2266-4417-ace0-8f30816ca73c",
        "targetPort": "e0"
      },
      {
        "id": "38f8e0df-2df9-481b-970b-895c3e034ba7",
        "source": "PC5",
        "sourceId": "77f249c7-682f-48f4-bf2a-1ff62e9ea0bb",
        "sourcePort": "e0",
        "target": "Switch3",
        "targetId": "fa68cbc4-2266-4417-ace0-8f30816ca73c",
        "targetPort": "e1"
      },
      {
        "id": "8c882268-6646-4841-ae24-fa842402b2ac",
        "source": "Switch3",
        "sourceId": "fa68cbc4-2266-4417-ace0-8f30816ca73c",
        "sourcePort": "e2",
        "target": "R2",
        "targetId": "28a7f0fb-4d22-4c2c-b342-a05ef941cca5",
        "targetPort": "g1/0"
      },
      {
        "id": "4230fe2c-982c-4171-842d-59f236472f56",
        "source": "R2",
        "sourceId": "28a7f0fb-4d22-4c2c-b342-a05ef941cca5",
        "sourcePort": "g2/0",
        "target": "R3",
        "targetId": "a8b9a17c-788d-40d2-8a15-d187758741e7",
        "targetPort": "g1/0"
      },
      {
        "id": "b110f32f-c3af-4113-8bb6-abe62fe95b3d",
        "source": "R3",
        "sourceId": "a8b9a17c-788d-40d2-8a15-d187758741e7",
        "sourcePort": "g2/0",
        "target": "Switch4",
        "targetId": "1c4d42c9-3f6e-4d45-be59-524313e885b6",
        "targetPort": "e0"
      },
      {
        "id": "08a8d37e-6997-4867-83bb-477011295c3f",
        "source": "Switch4",
        "sourceId": "1c4d42c9-3f6e-4d45-be59-524313e885b6",
        "sourcePort": "e1",
        "target": "PC6",
        "targetId": "285b685f-2c76-4fc2-91f6-28c27b255ee0",
        "targetPort": "e0"
      },
      {
        "id": "aa3d1ae8-97ec-493d-8b52-17201a4197ea",
        "source": "Switch4",
        "sourceId": "1c4d42c9-3f6e-4d45-be59-524313e885b6",
        "sourcePort": "e2",
        "target": "PC7",
        "targetId": "faee2957-adfb-43a3-a521-862048353afd",
        "targetPort": "e0"
      },
      {
        "id": "b2cf36e6-ecac-413e-a700-2cadcb882232",
        "source": "PC8",
        "sourceId": "54e6fb10-528d-4805-9dfc-4733b6b8abcb",
        "sourcePort": "e0",
        "target": "Switch5",
        "targetId": "b78f0c21-016e-41c8-9014-c27a65b93517",
        "targetPort": "e0"
      },
      {
        "id": "4cb31db6-c57e-4b0f-b8aa-263322f82167",
        "source": "Switch5",
        "sourceId": "b78f0c21-016e-41c8-9014-c27a65b93517",
        "sourcePort": "e1",
        "target": "PC9",
        "targetId": "926fa7a1-a4b7-43bd-9554-9cab5acbf40d",
        "targetPort": "e0"
      },
      {
        "id": "da28d1fe-47af-462f-af47-378381249fef",
        "source": "PC10",
        "sourceId": "f44dfb72-cb2c-4d9a-ba5e-e588da9ba3c3",
        "sourcePort": "e0",
        "target": "Switch6",
        "targetId": "25de3f91-5895-4530-93d1-3413f244068a",
        "targetPort": "e0"
      },
      {
        "id": "7eac2095-1807-4e97-b158-90cf0ec77dbe",
        "source": "Switch5",
        "sourceId": "b78f0c21-016e-41c8-9014-c27a65b93517",
        "sourcePort": "e2",
        "target": "R4",
        "targetId": "e1efe18b-9ea2-489a-bffa-6ff3b4a2ede8",
        "targetPort": "g1/0"
      },
      {
        "id": "f78f4b21-febf-4f48-a702-531e31837796",
        "source": "R4",
        "sourceId": "e1efe18b-9ea2-489a-bffa-6ff3b4a2ede8",
        "sourcePort": "g2/0",
        "target": "Switch6",
        "targetId": "25de3f91-5895-4530-93d1-3413f244068a",
        "targetPort": "e1"
      },
      {
        "id": "eedff5d7-5f7e-4147-af28-a33cdf5cb3ab",
        "source": "R5",
        "sourceId": "00195a63-8e7d-4c65-af20-ee24e9c27855",
        "sourcePort": "g1/0",
        "target": "Switch7",
        "targetId": "ca1f28be-3f45-4427-a680-cbe0aaca7d17",
        "targetPort": "e0"
      },
      {
        "id": "deb89b9b-bf6f-4eb8-a468-f758f5374111",
        "source": "PC11",
        "sourceId": "ec99966b-8a4c-413e-aaaf-0b588c709e72",
        "sourcePort": "e0",
        "target": "Switch8",
        "targetId": "0916e9ed-99e5-43a3-86dd-84d948682afd",
        "targetPort": "e1"
      },
      {
        "id": "5276e02c-da3b-4541-9221-2ab2675b96cf",
        "source": "PC12",
        "sourceId": "d95c8ed9-2714-4ef1-8541-7a5004a37a7d",
        "sourcePort": "e0",
        "target": "Switch8",
        "targetId": "0916e9ed-99e5-43a3-86dd-84d948682afd",
        "targetPort": "e0"
      },
      {
        "id": "9c0952ed-f2cc-4cd0-bb74-8cabc5f509f9",
        "source": "Switch8",
        "sourceId": "0916e9ed-99e5-43a3-86dd-84d948682afd",
        "sourcePort": "e2",
        "target": "R5",
        "targetId": "00195a63-8e7d-4c65-af20-ee24e9c27855",
        "targetPort": "g2/0"
      },
      {
        "id": "88256948-cac1-4ff6-87bc-07bc8e791f8a",
        "source": "Switch7",
        "sourceId": "ca1f28be-3f45-4427-a680-cbe0aaca7d17",
        "sourcePort": "e1",
        "target": "PC13",
        "targetId": "0e116bfc-ca50-4494-b6c0-8cea54216c07",
        "targetPort": "e0"
      }
    ],
    "zones": [],
    "labels": [
      {
        "kind": "label",
        "x": -599.0,
        "y": -11.0,
        "z": 2,
        "width": 90.0,
        "height": 24.0,
        "lines": [
          "192.168.1.1"
        ]
      },
      {
        "kind": "label",
        "x": -582.0,
        "y": -172.0,
        "z": 2,
        "width": 106.0,
        "height": 24.0,
        "lines": [
          "192.168.1.100"
        ]
      },
      {
        "kind": "label",
        "x": -169.0,
        "y": 43.0,
        "z": 2,
        "width": 86.0,
        "height": 24.0,
        "lines": [
          "200.14.35.1"
        ]
      },
      {
        "kind": "label",
        "x": -426.0,
        "y": -248.0,
        "z": 2,
        "width": 102.0,
        "height": 24.0,
        "lines": [
          "200.14.35.100"
        ]
      },
      {
        "kind": "label",
        "x": -401.0,
        "y": -14.0,
        "z": 2,
        "width": 90.0,
        "height": 24.0,
        "lines": [
          "192.168.1.2"
        ]
      },
      {
        "kind": "label",
        "x": 321.0,
        "y": -143.0,
        "z": 2,
        "width": 106.0,
        "height": 24.0,
        "lines": [
          "192.168.3.100"
        ]
      },
      {
        "kind": "label",
        "x": 256.0,
        "y": 17.0,
        "z": 2,
        "width": 90.0,
        "height": 24.0,
        "lines": [
          "192.168.3.1"
        ]
      },
      {
        "kind": "label",
        "x": 495.0,
        "y": -243.0,
        "z": 2,
        "width": 106.0,
        "height": 24.0,
        "lines": [
          "200.14.35.200"
        ]
      },
      {
        "kind": "label",
        "x": 488.0,
        "y": 29.0,
        "z": 2,
        "width": 90.0,
        "height": 24.0,
        "lines": [
          "192.168.3.2"
        ]
      },
      {
        "kind": "label",
        "x": 679.0,
        "y": -250.0,
        "z": 2,
        "width": 106.0,
        "height": 24.0,
        "lines": [
          "200.14.35.201"
        ]
      },
      {
        "kind": "label",
        "x": 692.0,
        "y": -156.0,
        "z": 2,
        "width": 106.0,
        "height": 24.0,
        "lines": [
          "200.14.36.100"
        ]
      },
      {
        "kind": "label",
        "x": 662.0,
        "y": 24.0,
        "z": 2,
        "width": 90.0,
        "height": 24.0,
        "lines": [
          "200.14.36.1"
        ]
      },
      {
        "kind": "label",
        "x": 876.0,
        "y": 18.0,
        "z": 2,
        "width": 86.0,
        "height": 24.0,
        "lines": [
          "200.14.36.2"
        ]
      },
      {
        "kind": "label",
        "x": -309.0,
        "y": -291.0,
        "z": 2,
        "width": 90.0,
        "height": 24.0,
        "lines": [
          "STATIC NAT"
        ]
      },
      {
        "kind": "label",
        "x": 535.0,
        "y": -303.0,
        "z": 2,
        "width": 90.0,
        "height": 24.0,
        "lines": [
          "STATIC NAT"
        ]
      },
      {
        "kind": "label",
        "x": -810.0,
        "y": 150.0,
        "z": 2,
        "width": 106.0,
        "height": 24.0,
        "lines": [
          "200.14.35.150"
        ]
      },
      {
        "kind": "label",
        "x": -512.0,
        "y": 356.0,
        "z": 2,
        "width": 106.0,
        "height": 24.0,
        "lines": [
          "200.14.35.151"
        ]
      },
      {
        "kind": "label",
        "x": -953.0,
        "y": 237.0,
        "z": 2,
        "width": 106.0,
        "height": 24.0,
        "lines": [
          "192.168.6.100"
        ]
      },
      {
        "kind": "label",
        "x": -948.0,
        "y": 408.0,
        "z": 2,
        "width": 86.0,
        "height": 24.0,
        "lines": [
          "192.168.6.1"
        ]
      },
      {
        "kind": "label",
        "x": -833.0,
        "y": 412.0,
        "z": 2,
        "width": 86.0,
        "height": 24.0,
        "lines": [
          "192.168.6.2"
        ]
      },
      {
        "kind": "label",
        "x": -803.0,
        "y": 100.0,
        "z": 2,
        "width": 106.0,
        "height": 24.0,
        "lines": [
          "DYNAMIC NAT"
        ]
      },
      {
        "kind": "label",
        "x": 52.0,
        "y": 183.0,
        "z": 2,
        "width": 106.0,
        "height": 24.0,
        "lines": [
          "200.14.37.100"
        ]
      },
      {
        "kind": "label",
        "x": 350.0,
        "y": 399.0,
        "z": 2,
        "width": 106.0,
        "height": 24.0,
        "lines": [
          "200.14.37.101"
        ]
      },
      {
        "kind": "label",
        "x": -109.0,
        "y": 259.0,
        "z": 2,
        "width": 114.0,
        "height": 24.0,
        "lines": [
          "192.168.10.100"
        ]
      },
      {
        "kind": "label",
        "x": -125.0,
        "y": 360.0,
        "z": 2,
        "width": 98.0,
        "height": 24.0,
        "lines": [
          "192.168.10.1"
        ]
      },
      {
        "kind": "label",
        "x": 54.0,
        "y": 364.0,
        "z": 2,
        "width": 98.0,
        "height": 24.0,
        "lines": [
          "192.168.10.2"
        ]
      },
      {
        "kind": "label",
        "x": 128.0,
        "y": 144.0,
        "z": 2,
        "width": 37.0,
        "height": 24.0,
        "lines": [
          "PAT"
        ]
      }
    ],
    "notes": [
      {
        "label": "IOS Config Note #1",
        "text": "DYNAMIC NAT\n\naccess-list 6 permit 192.168.6.0 0.0.0.255\nip nat pool DYNAMIV_NAT 200.14.35.160 200.14.35.163 netmask 255.255.255.0\nip nat inside source list 6 pool DYNAMIC_NAT"
      },
      {
        "label": "IOS Config Note #2",
        "text": "PAT CONFIG\n\naccess-list 3 permit 192.168.10.0 0.0.0.255\nip nat inside source list 3 interface g1/0 overload"
      }
    ]
  },
  {
    "slug": "eigrp-hsrp-vrrp-ha",
    "fileName": "eigrp-hsrp-vrrp-ha.gns3",
    "gns3Name": "EIGRP with high availability protocols(VRRP,HSRP)",
    "title": "EIGRP First-Hop Redundancy Lab (HSRP & VRRP High Availability)",
    "subtitle": "Dual-Gateway Failover with Active/Standby Gateway Protocols",
    "category": "High Availability",
    "featured": true,
    "protocols": [
      "EIGRP",
      "HSRP",
      "VRRP",
      "FHRP"
    ],
    "summary": "Implemented First-Hop Redundancy Protocols (HSRP and VRRP) combined with EIGRP dynamic routing across three Cisco c7200 routers (R1\u2013R3), Switch1, and end hosts (PC1, PC2) to guarantee seamless default-gateway failover.",
    "highlights": [
      "Configured R2 and R3 as redundant default gateways facing Switch1 (g1/0) with virtual IP failover via HSRP and VRRP.",
      "Established EIGRP uplinks from R2 and R3 to upstream router R1 (g1/0, g2/0) for redundant WAN path selection.",
      "Tested link/router failure scenarios from PC1 and PC2 to validate sub-second/minimal packet-loss gateway convergence."
    ],
    "verification": [
      "show standby brief",
      "show vrrp brief",
      "show ip eigrp neighbors",
      "show ip route"
    ],
    "stats": {
      "totalNodes": 6,
      "routers": 3,
      "switches": 1,
      "pcs": 2,
      "links": 6
    },
    "viewBox": {
      "x": -242.0,
      "y": -320.0,
      "width": 559.0,
      "height": 746.0
    },
    "nodes": [
      {
        "id": "7cf6c65a-1e89-4c37-a795-076494f2f886",
        "name": "R1",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -8.0,
        "y": -255.0,
        "cx": 25.0,
        "cy": -232.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "4f79ffcf-3a22-4cf4-8945-fc1b6fd7776b",
        "name": "R2",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -163.0,
        "y": -92.0,
        "cx": -130.0,
        "cy": -69.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "ae56f10b-81b5-444e-83e4-1e6115d8bf1c",
        "name": "R3",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": 153.0,
        "y": -87.0,
        "cx": 186.0,
        "cy": -64.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "58ef5ada-b15b-4ae0-85c9-883471ab42a3",
        "name": "Switch1",
        "role": "switch",
        "nodeType": "ethernet_switch",
        "platform": "ETHERNET_SWITCH",
        "x": -6.0,
        "y": 98.0,
        "cx": 30.0,
        "cy": 114.0,
        "width": 72.0,
        "height": 32.0
      },
      {
        "id": "6584326e-9803-4293-9141-598b7e7c6d5e",
        "name": "PC1",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": -177.0,
        "y": 287.0,
        "cx": -144.5,
        "cy": 316.5,
        "width": 65.0,
        "height": 59.0
      },
      {
        "id": "5c5d4999-9c18-473f-9f68-f7d2057cbd7d",
        "name": "PC2",
        "role": "pc",
        "nodeType": "vpcs",
        "platform": "VPCS",
        "x": 187.0,
        "y": 283.0,
        "cx": 219.5,
        "cy": 312.5,
        "width": 65.0,
        "height": 59.0
      }
    ],
    "links": [
      {
        "id": "1949f4e8-58df-4de0-bd87-9b945f7f1299",
        "source": "R2",
        "sourceId": "4f79ffcf-3a22-4cf4-8945-fc1b6fd7776b",
        "sourcePort": "g1/0",
        "target": "Switch1",
        "targetId": "58ef5ada-b15b-4ae0-85c9-883471ab42a3",
        "targetPort": "e0"
      },
      {
        "id": "38f55a96-a0c0-40fb-8343-23954e4a3c4c",
        "source": "R3",
        "sourceId": "ae56f10b-81b5-444e-83e4-1e6115d8bf1c",
        "sourcePort": "g1/0",
        "target": "Switch1",
        "targetId": "58ef5ada-b15b-4ae0-85c9-883471ab42a3",
        "targetPort": "e1"
      },
      {
        "id": "24ae0784-bd20-4c27-869b-a5a43d684404",
        "source": "R2",
        "sourceId": "4f79ffcf-3a22-4cf4-8945-fc1b6fd7776b",
        "sourcePort": "g2/0",
        "target": "R1",
        "targetId": "7cf6c65a-1e89-4c37-a795-076494f2f886",
        "targetPort": "g1/0"
      },
      {
        "id": "f99afb92-f4a3-4c7b-a2ac-9fdde6587d97",
        "source": "R3",
        "sourceId": "ae56f10b-81b5-444e-83e4-1e6115d8bf1c",
        "sourcePort": "g2/0",
        "target": "R1",
        "targetId": "7cf6c65a-1e89-4c37-a795-076494f2f886",
        "targetPort": "g2/0"
      },
      {
        "id": "3f6e2038-9950-4123-bae7-36ecba7c126a",
        "source": "Switch1",
        "sourceId": "58ef5ada-b15b-4ae0-85c9-883471ab42a3",
        "sourcePort": "e2",
        "target": "PC1",
        "targetId": "6584326e-9803-4293-9141-598b7e7c6d5e",
        "targetPort": "e0"
      },
      {
        "id": "7580b4e4-16f0-4af0-9201-b8c69a6a8058",
        "source": "Switch1",
        "sourceId": "58ef5ada-b15b-4ae0-85c9-883471ab42a3",
        "sourcePort": "e3",
        "target": "PC2",
        "targetId": "5c5d4999-9c18-473f-9f68-f7d2057cbd7d",
        "targetPort": "e0"
      }
    ],
    "zones": [],
    "labels": [],
    "notes": []
  },
  {
    "slug": "bgp-ospf-next-hop-ebgp-ibgp",
    "fileName": "bgp-ospf-next-hop-ebgp-ibgp.gns3",
    "gns3Name": "BGP with ospf (checking (next hop's) changes for ebgp and ibgp)",
    "title": "BGP + OSPF Next-Hop Behavior Analysis (eBGP vs iBGP)",
    "subtitle": "Multi-AS Transit Routing (BGP 100 / 200 / 300) & Next-Hop-Self Lab",
    "category": "Routing & Core",
    "featured": false,
    "protocols": [
      "BGP",
      "OSPF",
      "eBGP / iBGP",
      "IPv4"
    ],
    "summary": "6-router BGP and OSPF lab built to analyze how BGP NEXT_HOP attributes behave across eBGP and iBGP boundaries (AS 100, AS 200, AS 300) and how OSPF IGP reachability and next-hop-self resolve recursive route lookups.",
    "highlights": [
      "Configured multi-AS BGP peering spanning AS 100, AS 200, and AS 300 across routers R1\u2013R6.",
      "Verified why eBGP updates rewrite the NEXT_HOP attribute while iBGP preserves external next-hop IPs by default.",
      "Used OSPF underlay reachability and next-hop-self policies to eliminate unreachable next-hop entries in the BGP RIB."
    ],
    "verification": [
      "show ip bgp",
      "show ip bgp summary",
      "show ip ospf neighbor",
      "show ip route bgp"
    ],
    "stats": {
      "totalNodes": 6,
      "routers": 6,
      "switches": 0,
      "pcs": 0,
      "links": 6
    },
    "viewBox": {
      "x": -388.0,
      "y": -334.0,
      "width": 1279.0,
      "height": 734.0
    },
    "nodes": [
      {
        "id": "4a203a9d-ea9f-4dba-9040-a56addc3f4c3",
        "name": "R1",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -323.0,
        "y": -160.0,
        "cx": -290.0,
        "cy": -137.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "022dfdbc-50ff-44e7-a3d2-ee25635509b9",
        "name": "R2",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -53.0,
        "y": -162.0,
        "cx": -20.0,
        "cy": -139.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "45e05072-06e6-45eb-a0ee-3c72b92ffe07",
        "name": "R3",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": 197.0,
        "y": -166.0,
        "cx": 230.0,
        "cy": -143.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "754ca910-2eaa-4434-bfc4-20d59535912f",
        "name": "R4",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -58.0,
        "y": -3.0,
        "cx": -25.0,
        "cy": 19.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "0996d755-243a-45f7-9323-6591e53c276d",
        "name": "R5",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": 624.0,
        "y": -162.0,
        "cx": 657.0,
        "cy": -139.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "bab20c23-40a7-47b1-8093-20a5d138fb0f",
        "name": "R6",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -54.0,
        "y": 239.0,
        "cx": -21.0,
        "cy": 261.5,
        "width": 66.0,
        "height": 45.0
      }
    ],
    "links": [
      {
        "id": "1909d7b0-6de8-4857-910d-94ae849c6e94",
        "source": "R1",
        "sourceId": "4a203a9d-ea9f-4dba-9040-a56addc3f4c3",
        "sourcePort": "g1/0",
        "target": "R2",
        "targetId": "022dfdbc-50ff-44e7-a3d2-ee25635509b9",
        "targetPort": "g1/0"
      },
      {
        "id": "b4afa850-4f28-48ee-9571-b34dc8823622",
        "source": "R2",
        "sourceId": "022dfdbc-50ff-44e7-a3d2-ee25635509b9",
        "sourcePort": "g2/0",
        "target": "R3",
        "targetId": "45e05072-06e6-45eb-a0ee-3c72b92ffe07",
        "targetPort": "g1/0"
      },
      {
        "id": "bbc625c0-3609-46f1-9203-6336e020c669",
        "source": "R1",
        "sourceId": "4a203a9d-ea9f-4dba-9040-a56addc3f4c3",
        "sourcePort": "g2/0",
        "target": "R4",
        "targetId": "754ca910-2eaa-4434-bfc4-20d59535912f",
        "targetPort": "g1/0"
      },
      {
        "id": "955eacb7-6046-4dc8-9645-c05e19fe5130",
        "source": "R4",
        "sourceId": "754ca910-2eaa-4434-bfc4-20d59535912f",
        "sourcePort": "g2/0",
        "target": "R3",
        "targetId": "45e05072-06e6-45eb-a0ee-3c72b92ffe07",
        "targetPort": "g2/0"
      },
      {
        "id": "20a2893e-0a79-46e5-aceb-4a539419ee9e",
        "source": "R3",
        "sourceId": "45e05072-06e6-45eb-a0ee-3c72b92ffe07",
        "sourcePort": "g3/0",
        "target": "R5",
        "targetId": "0996d755-243a-45f7-9323-6591e53c276d",
        "targetPort": "g1/0"
      },
      {
        "id": "db497c2e-60d5-4a46-a257-865014197670",
        "source": "R6",
        "sourceId": "bab20c23-40a7-47b1-8093-20a5d138fb0f",
        "sourcePort": "g1/0",
        "target": "R4",
        "targetId": "754ca910-2eaa-4434-bfc4-20d59535912f",
        "targetPort": "g3/0"
      }
    ],
    "zones": [
      {
        "kind": "ellipse",
        "x": -342.0,
        "y": -299.0,
        "z": 0,
        "width": 698.0,
        "height": 355.0,
        "fill": "#ff60e2"
      },
      {
        "kind": "ellipse",
        "x": 438.0,
        "y": -240.0,
        "z": 0,
        "width": 418.0,
        "height": 200.0,
        "fill": "#a4f0ff"
      },
      {
        "kind": "ellipse",
        "x": -215.0,
        "y": 165.0,
        "z": 0,
        "width": 386.0,
        "height": 200.0,
        "fill": "#ffc081"
      }
    ],
    "labels": [
      {
        "kind": "label",
        "x": -93.0,
        "y": -267.0,
        "z": 2,
        "width": 67.0,
        "height": 24.0,
        "lines": [
          "BGP 100"
        ]
      },
      {
        "kind": "label",
        "x": 582.0,
        "y": -216.0,
        "z": 2,
        "width": 67.0,
        "height": 24.0,
        "lines": [
          "BGP 200"
        ]
      },
      {
        "kind": "label",
        "x": -50.0,
        "y": 311.0,
        "z": 2,
        "width": 67.0,
        "height": 24.0,
        "lines": [
          "BGP 300"
        ]
      }
    ],
    "notes": []
  },
  {
    "slug": "bgp-four-as-peering",
    "fileName": "bgp-four-as-peering.gns3",
    "gns3Name": "BGP with four routers with different AS",
    "title": "Multi-AS BGP Peering & OSPF Area Integration (AS 80\u2013110)",
    "subtitle": "Four Autonomous Systems with Loopback Peering & OSPF Area 0 / 10",
    "category": "Routing & Core",
    "featured": false,
    "protocols": [
      "BGP",
      "OSPF",
      "IPv4"
    ],
    "summary": "Four-router multi-AS topology (R8\u2013R11 in AS 80, AS 90, AS 100, AS 110) combining OSPF Area 0 and Area 10 with loopback-based eBGP peering (8.8.8.8, 9.9.9.9, 10.10.10.10, 11.11.11.11).",
    "highlights": [
      "Configured distinct BGP Autonomous Systems (AS 80, AS 90, AS 100, AS 110) on Cisco c7200 routers R8\u2013R11.",
      "Integrated OSPF Area 0 and Area 10 underlay connectivity with dedicated /32 loopback router IDs.",
      "Verified AS_PATH propagation and inter-AS reachability across chained eBGP peers."
    ],
    "verification": [
      "show ip bgp summary",
      "show ip bgp",
      "show ip ospf interface brief",
      "traceroute 10.10.10.10"
    ],
    "stats": {
      "totalNodes": 4,
      "routers": 4,
      "switches": 0,
      "pcs": 0,
      "links": 3
    },
    "viewBox": {
      "x": -369.0,
      "y": -284.0,
      "width": 831.0,
      "height": 405.0
    },
    "nodes": [
      {
        "id": "b1e990d7-45cd-4491-ae21-2dc3c27a1f76",
        "name": "R8",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -259.0,
        "y": -149.0,
        "cx": -226.0,
        "cy": -126.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "78babe27-1a0d-4efd-9966-1a1f9b91401b",
        "name": "R9",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": 18.0,
        "y": -150.0,
        "cx": 51.0,
        "cy": -127.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "bc219d22-d165-48c3-94f5-44412f62466b",
        "name": "R10",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": 306.0,
        "y": -152.0,
        "cx": 339.0,
        "cy": -129.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "e3640c21-b8a6-4afc-81c2-1fbaa2c74efd",
        "name": "R11",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -28.0,
        "y": -4.0,
        "cx": 5.0,
        "cy": 18.5,
        "width": 66.0,
        "height": 45.0
      }
    ],
    "links": [
      {
        "id": "675a28d8-76ef-41cd-962e-5fdb6e7e8f80",
        "source": "R8",
        "sourceId": "b1e990d7-45cd-4491-ae21-2dc3c27a1f76",
        "sourcePort": "g1/0",
        "target": "R9",
        "targetId": "78babe27-1a0d-4efd-9966-1a1f9b91401b",
        "targetPort": "g1/0"
      },
      {
        "id": "84046bd4-83f4-42cd-8084-3bf317883f88",
        "source": "R9",
        "sourceId": "78babe27-1a0d-4efd-9966-1a1f9b91401b",
        "sourcePort": "g2/0",
        "target": "R10",
        "targetId": "bc219d22-d165-48c3-94f5-44412f62466b",
        "targetPort": "g1/0"
      },
      {
        "id": "4e928d28-b9d0-4e59-accc-9f1cbbb18701",
        "source": "R8",
        "sourceId": "b1e990d7-45cd-4491-ae21-2dc3c27a1f76",
        "sourcePort": "g2/0",
        "target": "R11",
        "targetId": "e3640c21-b8a6-4afc-81c2-1fbaa2c74efd",
        "targetPort": "g1/0"
      }
    ],
    "zones": [
      {
        "kind": "ellipse",
        "x": -197.0,
        "y": -200.0,
        "z": 0,
        "width": 219.0,
        "height": 222.0,
        "fill": "#f099ff"
      },
      {
        "kind": "ellipse",
        "x": 83.0,
        "y": -201.0,
        "z": 0,
        "width": 223.0,
        "height": 133.0,
        "fill": "#ff6669"
      },
      {
        "kind": "rect",
        "x": -334.0,
        "y": -249.0,
        "z": -1,
        "width": 761.0,
        "height": 335.0,
        "fill": "#ff5c90"
      }
    ],
    "labels": [
      {
        "kind": "label",
        "x": -111.0,
        "y": -109.0,
        "z": 2,
        "width": 59.0,
        "height": 24.0,
        "lines": [
          "AREA 0"
        ]
      },
      {
        "kind": "label",
        "x": 166.0,
        "y": -167.0,
        "z": 2,
        "width": 63.0,
        "height": 24.0,
        "lines": [
          "AREA 10"
        ]
      },
      {
        "kind": "label",
        "x": -256.0,
        "y": -132.0,
        "z": 2,
        "width": 57.0,
        "height": 24.0,
        "lines": [
          "8.8.8.8"
        ]
      },
      {
        "kind": "label",
        "x": 24.0,
        "y": -132.0,
        "z": 2,
        "width": 53.0,
        "height": 24.0,
        "lines": [
          "9.9.9.9"
        ]
      },
      {
        "kind": "label",
        "x": 302.0,
        "y": -132.0,
        "z": 2,
        "width": 86.0,
        "height": 24.0,
        "lines": [
          "10.10.10.10"
        ]
      },
      {
        "kind": "label",
        "x": -39.0,
        "y": 15.0,
        "z": 2,
        "width": 86.0,
        "height": 24.0,
        "lines": [
          "11.11.11.11"
        ]
      },
      {
        "kind": "label",
        "x": -259.0,
        "y": -195.0,
        "z": 2,
        "width": 49.0,
        "height": 24.0,
        "lines": [
          "AS 80"
        ]
      },
      {
        "kind": "label",
        "x": 25.0,
        "y": -196.0,
        "z": 2,
        "width": 45.0,
        "height": 24.0,
        "lines": [
          "AS 90"
        ]
      },
      {
        "kind": "label",
        "x": 318.0,
        "y": -206.0,
        "z": 2,
        "width": 53.0,
        "height": 24.0,
        "lines": [
          "AS 100"
        ]
      },
      {
        "kind": "label",
        "x": -21.0,
        "y": 53.0,
        "z": 2,
        "width": 53.0,
        "height": 24.0,
        "lines": [
          "AS 110"
        ]
      }
    ],
    "notes": []
  },
  {
    "slug": "bgp-ospf-eigrp-redistribution",
    "fileName": "bgp-ospf-eigrp-redistribution.gns3",
    "gns3Name": "bgp,ospf and eigrp",
    "title": "Multi-Protocol Routing & Redistribution (BGP, OSPF & EIGRP)",
    "subtitle": "Three-Router Protocol Interoperability Lab",
    "category": "Routing & Core",
    "featured": false,
    "protocols": [
      "BGP",
      "OSPF",
      "EIGRP"
    ],
    "summary": "Focused three-router Cisco c7200 topology (R1 \u2194 R2 \u2194 R3) demonstrating route redistribution and metric translation across EIGRP, OSPF, and BGP domains.",
    "highlights": [
      "Configured separate routing domains on edge routers R1 and R3 with R2 acting as the redistribution boundary router.",
      "Applied seed metrics and redistribution rules so prefixes flow cleanly between BGP, OSPF, and EIGRP."
    ],
    "verification": [
      "show ip route",
      "show ip protocols",
      "show ip bgp",
      "show ip ospf database"
    ],
    "stats": {
      "totalNodes": 3,
      "routers": 3,
      "switches": 0,
      "pcs": 0,
      "links": 2
    },
    "viewBox": {
      "x": -397.0,
      "y": -283.0,
      "width": 744.0,
      "height": 200.0
    },
    "nodes": [
      {
        "id": "f0dd6d42-73cb-43fb-ae46-43ce77cbbc04",
        "name": "R1",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -332.0,
        "y": -218.0,
        "cx": -299.0,
        "cy": -195.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "a74ca796-81e9-4677-b3cf-c63fe9f051c9",
        "name": "R2",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -56.0,
        "y": -212.0,
        "cx": -23.0,
        "cy": -189.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "6d5cacbb-df9d-4b3b-a158-714c070b85fc",
        "name": "R3",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": 216.0,
        "y": -208.0,
        "cx": 249.0,
        "cy": -185.5,
        "width": 66.0,
        "height": 45.0
      }
    ],
    "links": [
      {
        "id": "ecdd7cef-a251-4a43-a782-aca879013fb7",
        "source": "R1",
        "sourceId": "f0dd6d42-73cb-43fb-ae46-43ce77cbbc04",
        "sourcePort": "g1/0",
        "target": "R2",
        "targetId": "a74ca796-81e9-4677-b3cf-c63fe9f051c9",
        "targetPort": "g1/0"
      },
      {
        "id": "c84bc2a0-863c-4af1-9673-220e6fef228f",
        "source": "R2",
        "sourceId": "a74ca796-81e9-4677-b3cf-c63fe9f051c9",
        "sourcePort": "g2/0",
        "target": "R3",
        "targetId": "6d5cacbb-df9d-4b3b-a158-714c070b85fc",
        "targetPort": "g1/0"
      }
    ],
    "zones": [],
    "labels": [],
    "notes": []
  },
  {
    "slug": "eigrp-same-as-topology",
    "fileName": "eigrp-same-as-topology.gns3",
    "gns3Name": "EIGRP with same autonomus no",
    "title": "EIGRP Single Autonomous System Convergence & Metric Lab",
    "subtitle": "4-Router Linear EIGRP Topology & Feasibility Condition Study",
    "category": "Routing & Core",
    "featured": false,
    "protocols": [
      "EIGRP",
      "IPv4"
    ],
    "summary": "Four-router Cisco c7200 linear topology (R1 \u2194 R2 \u2194 R3 \u2194 R4) configured in the same EIGRP Autonomous System to inspect neighbor discovery, DUAL topology tables, and feasible distance / reported distance calculations.",
    "highlights": [
      "Verified EIGRP Hello/Hold timers, K-value matching, and adjacency formation across R1\u2013R4.",
      "Inspected EIGRP topology tables and successor/feasible-successor selection using Cisco show commands."
    ],
    "verification": [
      "show ip eigrp neighbors",
      "show ip eigrp topology",
      "show ip route eigrp"
    ],
    "stats": {
      "totalNodes": 4,
      "routers": 4,
      "switches": 0,
      "pcs": 0,
      "links": 3
    },
    "viewBox": {
      "x": -372.0,
      "y": -211.0,
      "width": 1086.0,
      "height": 213.0
    },
    "nodes": [
      {
        "id": "3d6a9974-9c4e-4134-922c-ec29dded3d23",
        "name": "R1",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -307.0,
        "y": -123.0,
        "cx": -274.0,
        "cy": -100.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "5ea5cf25-8ce1-4a59-a9fa-3052b2c27b2f",
        "name": "R2",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -15.0,
        "y": -129.0,
        "cx": 18.0,
        "cy": -106.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "9444a3c3-0f45-4cb2-ab89-2aee9f010efc",
        "name": "R3",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": 272.0,
        "y": -137.0,
        "cx": 305.0,
        "cy": -114.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "845db82e-7f24-49ff-8417-b16dc926a51f",
        "name": "R4",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": 583.0,
        "y": -146.0,
        "cx": 616.0,
        "cy": -123.5,
        "width": 66.0,
        "height": 45.0
      }
    ],
    "links": [
      {
        "id": "8709cf00-18ae-4dd3-bf73-acab3f719a9d",
        "source": "R1",
        "sourceId": "3d6a9974-9c4e-4134-922c-ec29dded3d23",
        "sourcePort": "g1/0",
        "target": "R2",
        "targetId": "5ea5cf25-8ce1-4a59-a9fa-3052b2c27b2f",
        "targetPort": "g1/0"
      },
      {
        "id": "683fe255-b122-493e-b074-0954beceaeb2",
        "source": "R2",
        "sourceId": "5ea5cf25-8ce1-4a59-a9fa-3052b2c27b2f",
        "sourcePort": "g2/0",
        "target": "R3",
        "targetId": "9444a3c3-0f45-4cb2-ab89-2aee9f010efc",
        "targetPort": "g1/0"
      },
      {
        "id": "66b3f0a0-2bfd-4f37-9eb4-fcabc78e2aa5",
        "source": "R3",
        "sourceId": "9444a3c3-0f45-4cb2-ab89-2aee9f010efc",
        "sourcePort": "g2/0",
        "target": "R4",
        "targetId": "845db82e-7f24-49ff-8417-b16dc926a51f",
        "targetPort": "g1/0"
      }
    ],
    "zones": [],
    "labels": [],
    "notes": []
  },
  {
    "slug": "tcp-ssh-telnet-lab",
    "fileName": "tcp-ssh-telnet-lab.gns3",
    "gns3Name": "TCP AND SSH,TELNET",
    "title": "Management Plane Security: TCP, SSH vs Telnet Lab",
    "subtitle": "Secure Remote Device Administration & Packet Inspection",
    "category": "Management & Diagnostics",
    "featured": false,
    "protocols": [
      "TCP",
      "SSH",
      "Telnet",
      "Wireshark"
    ],
    "summary": "Point-to-point Cisco c7200 router lab (R1 192.168.1.1 \u2194 R2 192.168.1.20 over FastEthernet0/0) comparing plaintext Telnet sessions against encrypted SSH remote management using TCP handshake and Wireshark packet inspection.",
    "highlights": [
      "Configured VTY lines, local authentication, RSA key generation, and transport protocols to enforce SSH over insecure Telnet.",
      "Analyzed TCP 3-way handshake, plaintext credential exposure in Telnet, and encrypted payload behavior in SSH captures."
    ],
    "verification": [
      "show ip ssh",
      "show ssh",
      "show users",
      "debug ip tcp transactions"
    ],
    "stats": {
      "totalNodes": 2,
      "routers": 2,
      "switches": 0,
      "pcs": 0,
      "links": 1
    },
    "viewBox": {
      "x": -318.0,
      "y": -158.0,
      "width": 683.0,
      "height": 214.0
    },
    "nodes": [
      {
        "id": "5d680724-7770-457c-9ff7-d68cd16e4359",
        "name": "R1",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": -253.0,
        "y": -93.0,
        "cx": -220.0,
        "cy": -70.5,
        "width": 66.0,
        "height": 45.0
      },
      {
        "id": "1aac0d20-0fe9-4f64-b755-f5274ece91db",
        "name": "R2",
        "role": "router",
        "nodeType": "dynamips",
        "platform": "c7200",
        "x": 207.0,
        "y": -90.0,
        "cx": 240.0,
        "cy": -67.5,
        "width": 66.0,
        "height": 45.0
      }
    ],
    "links": [
      {
        "id": "baa976f1-3b80-460b-97f2-4f7e1f001a51",
        "source": "R2",
        "sourceId": "1aac0d20-0fe9-4f64-b755-f5274ece91db",
        "sourcePort": "f0/0",
        "target": "R1",
        "targetId": "5d680724-7770-457c-9ff7-d68cd16e4359",
        "targetPort": "f0/0"
      }
    ],
    "zones": [],
    "labels": [
      {
        "kind": "label",
        "x": -256.0,
        "y": -8.0,
        "z": 2,
        "width": 90.0,
        "height": 24.0,
        "lines": [
          "192.168.1.1"
        ]
      },
      {
        "kind": "label",
        "x": 232.0,
        "y": -3.0,
        "z": 2,
        "width": 98.0,
        "height": 24.0,
        "lines": [
          "192.168.1.20"
        ]
      }
    ],
    "notes": []
  }
];
