# 🌐 Computer Network Cram Station

<p align="center">
  <img src="https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=for-the-badge&logo=tailwindcss" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-6-646cff?style=for-the-badge&logo=vite" alt="Vite" />
  <img src="https://img.shields.io/badge/GitHub_Pages-Ready-brightgreen?style=for-the-badge&logo=github" alt="GitHub Pages" />
</p>

### 🚀 Conquer Computer Networks in 6 Hours with an Interactive Web App & Exam Vault

Gearing up for your Computer Networks final exam? Struggling with subnets, TCP congestion control, sliding windows, or CRC check calculations? **Computer Network Cram Station** is your ultimate high-yield study suite, combining a beautiful React single-page app, an interactive exam-style quiz bank, and structured textbook wiki summaries to guarantee a fast and confident exam pass.

> [!IMPORTANT]
> ⚡ **Designed for Speed:** Focuses purely on high-frequency exam questions and core concepts across the entire OSI/TCP-IP reference stack. Turn days of confusing lectures into a structured, highly visual 6-stage master plan.

---

## ✨ Key Features

- 📚 **OSI & TCP/IP 6-Stage Master Roadmap:** Structured timeline from Network Architectures, Physical Signal encoding, Link sliding windows, LAN MAC protocols, to IP Subnetting and TCP Congestion control.
- 📝 **Interactive Exam Quiz Hub:** Practice mixed-choice and short-answer questions compiled from real past papers with immediate feedback, detailed explanations, and math typesetting.
- 🧠 **Detailed Protocol Wiki:** Highly optimized summaries of complex network protocols (DHCP, ARP, RIP, OSPF, BGP, TCP, UDP, etc.) with state machine diagrams and formula references.
- 🖥️ **Modern Web App UI:** Fully decoupled React SPA powered by Vite and Tailwind CSS. Responsive, fast, and gorgeous.
- ⚡ **Zero-Config Deployment:** Ready to build and serve statically on any free hosting platform (Cloudflare Pages, Vercel, or GitHub Pages).

---

## 📅 The 6-Stage Master Roadmap

| Stage | Focus Layer | Key Protocols & Algorithms Covered | Associated Wiki |
| :--- | :--- | :--- | :--- |
| **Stage 1** | 计算机网络概述 | OSI 7-layer vs TCP/IP 4-layer model, packet switching delay, service primitives | `ch1_overview_architecture.md` |
| **Stage 2** | 物理层 | Shannon capacity, Nyquist theorem, encoding (Manchester, NRZ), multiplexing (FDM, TDM, WDM) | `ch2_physical_layer.md` |
| **Stage 3** | 数据链路层 | Framing (byte/bit stuffing), sliding windows (GBN, SR), error detection (CRC, parity) | `ch3_data_link_layer.md` |
| **Stage 4** | 介质访问控制子层 | CSMA/CD, CSMA/CA, Ethernet frames, VLANs, Wi-Fi architectures, Bridges & Switches | `ch4_mac_lan.md` |
| **Stage 5** | 网络层 | IPv4/v6 header, NAT, CIDR subnetting, ARP, DHCP, ICMP, Routing (Link State vs Distance Vector) | `ch5_network_layer.md` |
| **Stage 6** | 传输层 | Port numbers, UDP checksum, TCP 3-way handshake & 4-way wave, sliding window, Congestion control | `ch6_transport_layer.md` |

---

## 🛠️ Project Directory Layout

```bash
computerNetwork/
├── study-site/             # 💻 Decoupled React+Vite web application
│   ├── src/                #   └─ Interactive quiz & dashboard frontend code
│   └── public/             #   └─ Static public assets
├── references/             # 📚 Study Raw Source Materials
│   ├── wiki/               #   └─ High-yield chapter-by-chapter Markdown reference summaries
│   └── quiz_bank.json      #   └─ Curated exam-style question bank
├── scratch/                # 🛠️ Data ingestion, formatting & text extraction scripts
├── study_plan.md           # 📅 Integrated exam study roadmap
├── study_progress.md       # ✍️ Custom notes, error diary, and review progress logs
└── *.pptx / *.ppt / *.docx # 📂 Original classroom lecture slides & exam question documents
```

---

## ⚡ Quick Start

### 1. Run the Web Application Locally

Get the quiz app running on your localhost in 3 simple steps:

```bash
# Enter the web app directory
cd study-site

# Install Node modules
npm install

# Run the developer hot-reload server
npm run dev
```

### 2. Build for Production

Compile the production-ready static site:

```bash
npm run build
```
The optimized web application files will be written to `dist/`, ready to upload to Cloudflare Pages, Vercel, Netlify, or self-host.

---

## 🚀 Deployed in Minutes

You can host this site free forever! Since it's a static single-page app, simply import the repository into Vercel or Cloudflare Pages, select `Vite` as the framework preset, and point the build directory to `study-site`.
- **Build Command:** `npm run build` (make sure workdir is `study-site`)
- **Output Directory:** `study-site/dist`
