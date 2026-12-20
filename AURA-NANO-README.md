# AURA-NANO

AURA-NANO (Advanced Unified Responsive Assembly — Nano) is a static, single-page virtual production lab. It includes a real-time Three.js particle visualization, assembly controls, adjustable simulation parameters, and a local mock IoT gateway interaction.

## Run locally

Open `index.html` in a modern browser, or serve this directory with any static file server:

```sh
npx serve .
```

Three.js and the optional Manrope / DM Mono fonts are loaded from public CDNs. When the Three.js CDN is unavailable, an interactive Canvas 2D preview keeps the controls usable; on normal deployments the 3D view uses Three.js.

## Deploy

- **Vercel:** import this directory as a project and use the “Other” framework preset. No build command or output directory is required.
- **GitHub Pages:** publish the repository root (or `/root` directory in Pages settings). `index.html` is the entry point.

The app is static-hosting friendly and requires no environment variables. The `POST /api/v1/assembly` gateway shown in the UI is simulated in the browser; it does not connect to physical equipment or send telemetry to a server.

## Controls

- Drag the canvas to orbit and scroll to zoom.
- Assemble or disperse the particles.
- Change the target structure, temperature, and bond strength.
- Use **Sync to gateway** to simulate an IoT request and acknowledgement.
