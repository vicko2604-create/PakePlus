window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});/* ==========================================================================
   MODO APP NATIVA PARA STREAMING (Pluto TV, Crunchyroll, Max, etc.)
   ========================================================================== */

/* 1. OCULTAR BARRAS DE DESPLAZAMIENTO (Mantiene el scroll funcional) */
* {
  scrollbar-width: none !important; /* Firefox */
  -ms-overflow-style: none !important; /* IE y Edge antiguo */
}

*::-webkit-scrollbar {
  display: none !important; /* Chrome, Safari, Brave, Edge */
  width: 0 !important;
  height: 0 !important;
}

/* 2. SUAVIZADO GLOBAL Y PREVENCIÓN DE SELECCIÓN DE TEXTO */
html {
  scroll-behavior: smooth !important;
  background-color: #090a0f !important; /* Fondo oscuro profundo tipo TV */
}

body {
  user-select: none !important; /* Evita subrayar texto por accidente */
  -webkit-font-smoothing: antialiased !important;
  overflow-x: hidden !important;
}

/* 3. RESALTADO DE ELEMENTOS SELECCIONADOS (Estilo Consola / Smart TV) */
/* Aplica a enlaces, botones, tarjetas de video y elementos navegables */
a:hover, a:focus-visible,
button:hover, button:focus-visible,
[role="button"]:hover, [role="button"]:focus-visible,
[tabindex]:hover, [tabindex]:focus-visible,
article:hover, article:focus-within {
  outline: 3px solid rgba(255, 255, 255, 0.9) !important;
  outline-offset: 4px !important;
  border-radius: 8px !important;
  transform: scale(1.04) !important;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.8), 0 0 18px rgba(255, 255, 255, 0.35) !important;
  transition: transform 0.22s cubic-bezier(0.25, 0.8, 0.25, 1), 
              box-shadow 0.22s ease, 
              outline 0.15s ease !important;
  z-index: 999 !important;
  position: relative !important;
}

/* 4. EFECTO CINEMATOGRÁFICO EN IMÁGENES Y MINIATURAS */
img {
  border-radius: 6px !important;
  transition: filter 0.25s ease !important;
}

a:hover img, a:focus-visible img {
  filter: brightness(1.12) contrast(1.05) !important;
}

/* 5. OCULTAR CURSOR SI NO SE MUEVE (Opcional - Descomenta si usas control) */
/*
body {
  cursor: none !important;
}
*/



https://ported2browser.com/?lang=fr



Windows
minWidth
400
minHeight
300
maxWidth
1920
maxHeight
1080
dragDropEnabled
center
closable
resizable
fullscreen
focus
transparent
maximized
visible
decorations
alwaysOnTop
alwaysOnBottom
contentProtected
skipTaskbar
shadow
maximizable
minimizable
acceptFirstMouse
hiddenTitle
TauriApi
zoomHotkeysEnabled
backgroundThrottling
javascriptDisabled
incognito
theme:
titleBarStyle:
proxyUrl
proxyUrl
userAgent
userAgent
tabbingIdentifier
tabbingIdentifier
additionalBrowserArgs

Settings
Disable right click
Allow CORS
Auto Start
Author
pakeplus
StartMethod
Theme
Style
Title Text
Placeholder
Default Password
123456
Button
Tip
Error