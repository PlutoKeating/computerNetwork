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

## ☁️ Cloudflare Pages Deployment Guide

This decoupled web application (`study-site/`) is perfectly engineered for seamless hosting on **Cloudflare Pages** with automated CI/CD.

### Step-by-Step Deployment Configuration

1. **Log in to Cloudflare Dashboard:** Go to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and navigate to **Workers & Pages** > **Pages** > **Connect to Git**.
2. **Select Repository:** Connect your GitHub account and select your `computerNetwork` repository.
3. **Configure Build Settings:** Enter the following exact settings in the deployment configuration page:

| Configuration Field | Target Setting / Value | Explanation |
| :--- | :--- | :--- |
| **Project Name** | `computer-network-study-site` | Your public subdomain (e.g., `computer-network-study-site.pages.dev`) |
| **Production Branch** | `main` | The default branch to trigger live production deployments |
| **Framework Preset** | **Vite** | Auto-configures standard Vite single-page application presets |
| **Root Directory** | `study-site` | **[CRITICAL]** Points Cloudflare to the sub-folder containing the frontend project |
| **Build Command** | `npm run build` | Compiles the React + TS + Vite project |
| **Build Output Directory** | `dist` | The folder containing production-ready compiled static HTML/JS/CSS |

4. **Environment Variables (Optional):** If your app uses custom APIs, configure them under the **Environment variables** section.
5. **Click "Save and Deploy":** Cloudflare will instantly pull your code, install dependencies, run the Vite build, and deploy your site live!

> [!IMPORTANT]
> Because we have set the **Root Directory** to `study-site`, Cloudflare Pages will run all installation and build commands relative to that subdirectory. Do not set the build command to `cd study-site && npm run build` unless Root Directory is left blank.

> [!NOTE]
> Every commit pushed to your GitHub `main` branch will trigger an automated build and deploy. Preview deployments are also automatically generated for non-main branches!
