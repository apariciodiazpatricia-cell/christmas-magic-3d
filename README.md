<div align="center">

<img src="assets/readme/banner.svg" alt="Christmas Magic - Bola de nieve interactiva 3D" width="100%" />

<br />

# Christmas Magic

**Una bola de nieve navideÃ±a interactiva en 3D, creada para regalar calma, luz y un momento de magia.**

<br />

[![React](https://img.shields.io/badge/React-19.3.1-0d1730?style=for-the-badge&logo=react&logoColor=61DAFB&labelColor=050a18)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.4.4-0d1730?style=for-the-badge&logo=vite&logoColor=ffd98a&labelColor=050a18)](https://vite.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-0.187.0-0d1730?style=for-the-badge&logo=threedotjs&logoColor=f7fbff&labelColor=050a18)](https://threejs.org/)
[![R3F](https://img.shields.io/badge/React_Three_Fiber-9.8.2-0d1730?style=for-the-badge&logo=react&logoColor=61DAFB&labelColor=050a18)](https://r3f.docs.pmnd.rs/)
[![Drei](https://img.shields.io/badge/Drei-10.7.9-0d1730?style=for-the-badge&labelColor=050a18)](https://github.com/pmndrs/drei)
[![Gemini](https://img.shields.io/badge/Google_GenAI-3.12.0-0d1730?style=for-the-badge&logo=googlegemini&logoColor=8ab4f8&labelColor=050a18)](https://ai.google.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ESM-0d1730?style=for-the-badge&logo=javascript&logoColor=F7DF1E&labelColor=050a18)](https://developer.mozilla.org/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/Licencia-Sin_definir-3a2618?style=for-the-badge&labelColor=050a18)](#-licencia)

<br />

*Cuando la tecnologÃ­a se encuentra con la Navidad, una pequeÃ±a bola de cristal puede convertirse en un recuerdo.*

</div>

---

## âœ¨ PresentaciÃ³n

**Christmas Magic** es una felicitaciÃ³n navideÃ±a interactiva en 3D construida con React, Three.js y React Three Fiber. La experiencia invita a entrar en una escena invernal dentro de una bola de cristal: un Ã¡rbol de Navidad iluminado, regalos, un trineo con PapÃ¡ Noel, nieve en movimiento y una estrella fugaz orbitando alrededor del globo.

MÃ¡s allÃ¡ del efecto visual, el proyecto busca transmitir una sensaciÃ³n cercana y humana: una pantalla de bienvenida con un mensaje cÃ¡lido, mÃºsica navideÃ±a sintetizada, mensajes aleatorios de felicitaciÃ³n y un pequeÃ±o guÃ­a llamado **Rodolfo**, un reno chatbot que explica cÃ³mo usar la aplicaciÃ³n.

> Una experiencia web navideÃ±a donde el detalle visual, la interacciÃ³n y la calidez del mensaje van de la mano.

---

## ðŸ“¸ Capturas reales

Capturas tomadas desde la aplicaciÃ³n ejecutÃ¡ndose en local (`npm run dev`).

<div align="center">

### Pantalla de bienvenida
<img src="assets/readme/screenshots/intro-overlay.png" alt="Pantalla de bienvenida con felicitaciÃ³n navideÃ±a" width="100%" />
<sub>Mensaje principal, crÃ©dito de autorÃ­a y aviso de sonido antes de entrar a la experiencia.</sub>

<br /><br />

### Escena principal
<img src="assets/readme/screenshots/main-scene.png" alt="Bola de nieve 3D con Ã¡rbol de Navidad, regalos y trineo" width="100%" />
<sub>Bola de cristal 3D con escena navideÃ±a interior, nieve, iluminaciÃ³n cÃ¡lida y estrella fugaz.</sub>

<br /><br />

### Mensaje navideÃ±o
<img src="assets/readme/screenshots/message-view.png" alt="Mensaje navideÃ±o aleatorio mostrado en la interfaz" width="100%" />
<sub>Mensaje navideÃ±o aleatorio mostrado en la interfaz, con controles de interacciÃ³n.</sub>

<br /><br />

### Luces apagadas
<img src="assets/readme/screenshots/lights-off.png" alt="Escena con iluminaciÃ³n apagada" width="100%" />
<sub>Estado real de la escena al apagar las luces desde el control de la interfaz.</sub>

<br /><br />

### Rodolfo, el reno guÃ­a
<img src="assets/readme/screenshots/chat-rodolfo.png" alt="Chat de ayuda con Rodolfo" width="100%" />
<sub>Chat de ayuda integrado para resolver dudas sobre el funcionamiento de la felicitaciÃ³n.</sub>

</div>

---

## ðŸŽ„ Funcionalidades

| FunciÃ³n | Detalle |
|---|---|
| **Bola de nieve 3D** | Escena renderizada en tiempo real con Three.js / R3F, cristal con transmisiÃ³n, entorno procedural, niebla y postprocesado. |
| **Escena navideÃ±a interior** | Ãrbol de Navidad con estrella, regalos y trineo de PapÃ¡ Noel dentro de la bola. |
| **Nieve interior** | PartÃ­culas de nieve dentro del globo que reaccionan al movimiento/agitaciÃ³n. |
| **Agitar la bola** | BotÃ³n â€œAgitar la bolaâ€ y soporte de `DeviceMotionEvent` en mÃ³viles (permiso solo tras gesto del usuario, con alternativa por botÃ³n). |
| **Estrella fugaz** | Estrella fugaz orbitando alrededor de la bola de cristal. |
| **Luces encendidas/apagadas** | Control real que modifica la iluminaciÃ³n de la escena. |
| **MÃºsica navideÃ±a** | ReproducciÃ³n/pausa de melodÃ­a sintetizada con Web Audio API (sin autoplay y sin archivos de audio externos). |
| **Mensajes navideÃ±os** | 55 mensajes en espaÃ±ol, selecciÃ³n aleatoria sin repeticiÃ³n inmediata (ciclo completo antes de repetir). |
| **Pantalla de bienvenida** | Mensaje cÃ¡lido, crÃ©dito â€œCreada por Patricia Aparicioâ€ y aviso para activar el sonido. |
| **Volver al inicio** | BotÃ³n para regresar a la felicitaciÃ³n principal. |
| **Chatbot â€œRodolfoâ€** | Reno guÃ­a con preguntas rÃ¡pidas y respuestas mediante Gemini (`/api/chat`). |
| **Responsive** | Interfaz adaptada a escritorio y mÃ³vil. |
| **Rendimiento/accesibilidad** | Ajuste por nivel de dispositivo (`useDeviceTier`), respeto a `prefers-reduced-motion`, controles con etiquetas/estado ARIA. |

---

## ðŸ§° Stack tecnolÃ³gico y herramientas

### Frontend
- **React 19.3.1** â€” estructura de la interfaz y composiciÃ³n de componentes.
- **JavaScript (ESM)** â€” lenguaje principal del proyecto.
- **Vite 8.4.4** â€” entorno de desarrollo y build.
- **CSS** â€” estilos, layout responsive y diseÃ±o visual de la interfaz.

### Experiencia 3D
- **Three.js 0.187.0** â€” motor de renderizado 3D.
- **@react-three/fiber 9.8.2** â€” integraciÃ³n de Three.js en React.
- **@react-three/drei 10.7.9** â€” utilidades 3D (cÃ¡mara, entorno, materiales/utilidades de escena).
- **@react-three/postprocessing 3.2.2** â€” efectos visuales (Bloom, Vignette, Noise, Tone Mapping).
- **GeometrÃ­a/materiales procedurales** â€” escena construida por cÃ³digo (sin modelos GLTF externos).

### Animaciones e interactividad
- **React hooks + estado local** â€” control de UI y estados de interacciÃ³n.
- **DeviceMotionEvent** â€” detecciÃ³n de agitaciÃ³n en dispositivos compatibles.
- **`prefers-reduced-motion`** â€” reducciÃ³n de animaciÃ³n cuando el usuario lo solicita.
- **sceneBus / hooks propios** â€” coordinaciÃ³n de shake, luces y comportamiento de escena.

### Audio
- **Web Audio API** â€” sÃ­ntesis y control de la melodÃ­a navideÃ±a (play/pausa) sin archivos externos.

### IA / chatbot
- **@google/genai 3.12.0** â€” cliente para generar respuestas del reno Rodolfo.
- **Endpoint serverless `api/chat.js`** â€” proxy de chat para Vercel (la clave se lee desde variable de entorno).
- **Middleware local de Vite** â€” soporte de `/api/chat` en desarrollo local.

### Herramientas de desarrollo
- **ESLint 9.39.5** â€” linting (`eslint.config.js`).
- **Prettier 3.9.10** â€” formateo (`.prettierrc.json`).
- **@vitejs/plugin-react 6.3.1** â€” integraciÃ³n React en Vite.
- **npm** â€” gestiÃ³n de dependencias y scripts.

### Control de versiones
- No se detectÃ³ repositorio Git inicializado en esta carpeta (`.git` no presente).

### PublicaciÃ³n
- Preparado para despliegue estÃ¡tico/frontend; incluye endpoint `api/chat.js` compatible con funciones serverless de Vercel.
- No se incluye configuraciÃ³n de despliegue automÃ¡tica en el repositorio.

---

## ðŸ—‚ï¸ Estructura del proyecto

```text
christmas-nativity-magic/
â”œâ”€â”€ api/
â”‚   â””â”€â”€ chat.js                         # Endpoint serverless para el chat (Gemini)
â”œâ”€â”€ assets/
â”‚   â””â”€â”€ readme/
â”‚       â”œâ”€â”€ banner.svg                  # Banner animado del README
â”‚       â”œâ”€â”€ christmas-ending.svg        # Cierre navideÃ±o animado
â”‚       â””â”€â”€ screenshots/                # Capturas reales de la app
â”œâ”€â”€ public/
â”‚   â””â”€â”€ favicon.svg
â”œâ”€â”€ src/
â”‚   â”œâ”€â”€ App.jsx
â”‚   â”œâ”€â”€ main.jsx
â”‚   â”œâ”€â”€ styles/
â”‚   â”‚   â””â”€â”€ index.css
â”‚   â”œâ”€â”€ hooks/
â”‚   â”‚   â”œâ”€â”€ useDeviceTier.js
â”‚   â”‚   â””â”€â”€ useShake.js
â”‚   â”œâ”€â”€ utils/
â”‚   â”‚   â””â”€â”€ math.js
â”‚   â””â”€â”€ features/
â”‚       â”œâ”€â”€ audio/
â”‚       â”‚   â””â”€â”€ christmasMusic.js       # MÃºsica sintetizada (Web Audio API)
â”‚       â”œâ”€â”€ christmas-scene/
â”‚       â”‚   â””â”€â”€ components/             # Ãrbol, estrella, regalos, trineo
â”‚       â”œâ”€â”€ messages/
â”‚       â”‚   â”œâ”€â”€ data/                   # 55 mensajes navideÃ±os
â”‚       â”‚   â””â”€â”€ utils/                  # SelecciÃ³n sin repeticiÃ³n inmediata
â”‚       â”œâ”€â”€ nativity/                   # CÃ³digo legado del belÃ©n (no montado en la app)
â”‚       â”œâ”€â”€ snow-globe/
â”‚       â”‚   â”œâ”€â”€ components/             # Globo, cristal, nieve, estrella fugaz
â”‚       â”‚   â”œâ”€â”€ scene/                  # CÃ¡mara, luces, entorno, postprocesado
â”‚       â”‚   â””â”€â”€ state/                  # sceneBus
â”‚       â””â”€â”€ ui/
â”‚           â””â”€â”€ components/             # Intro, controles, chat Rodolfo
â”œâ”€â”€ .env.example
â”œâ”€â”€ eslint.config.js
â”œâ”€â”€ index.html
â”œâ”€â”€ package.json
â””â”€â”€ vite.config.js
```

> Nota: la carpeta `src/features/nativity/` se conserva en el proyecto, pero la escena montada actualmente en la aplicaciÃ³n es la escena navideÃ±a (`ChristmasScene`).

---

## ðŸš€ InstalaciÃ³n y ejecuciÃ³n

### Requisitos previos
- **Node.js** (recomendado: versiÃ³n LTS reciente).
- **npm** (incluido con Node.js).

### 1. Clonar el repositorio
```bash
git clone <URL_DEL_REPOSITORIO>
cd christmas-nativity-magic
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno (para el chatbot)
Crea un archivo `.env` en la raÃ­z (puedes partir de `.env.example`):

```env
GEMINI_API_KEY=tu_clave_de_gemini
GEMINI_MODEL=gemini-3.5-flash-lite
```

> La clave de Gemini se obtiene en [Google AI Studio](https://aistudio.google.com/apikey). No la publiques ni la subas al repositorio.

### 4. Ejecutar en desarrollo
```bash
npm run dev
```

La app estarÃ¡ disponible en la URL que muestre Vite (por defecto `http://localhost:5173`).

> En desarrollo local, `vite.config.js` incluye un middleware para `/api/chat`, por lo que el chatbot puede probarse con `npm run dev` si la `GEMINI_API_KEY` estÃ¡ configurada.

### 5. Build de producciÃ³n
```bash
npm run build
```

### 6. Vista previa del build
```bash
npm run preview
```

### 7. Lint y formato
```bash
npm run lint
npm run format:check
npm run format
```

### Scripts disponibles
- `npm run dev` â€” servidor de desarrollo.
- `npm run build` â€” build de producciÃ³n.
- `npm run preview` â€” previsualizaciÃ³n del build.
- `npm run lint` â€” lint con ESLint.
- `npm run format` â€” formatea `src/**/*.{js,jsx,css}` con Prettier.
- `npm run format:check` â€” comprueba formato sin escribir.

---

---

## ðŸŽ¨ Experiencia y direcciÃ³n artÃ­stica

Christmas Magic estÃ¡ planteado como una pequeÃ±a pieza de experiencia digital navideÃ±a. La direcciÃ³n visual combina una atmÃ³sfera nocturna azul, reflejos de cristal, luz cÃ¡lida dorada y nieve en suspensiÃ³n para recrear la sensaciÃ³n de una bola de nieve premium.

La parte tÃ©cnica acompaÃ±a esa intenciÃ³n: render 3D en tiempo real, materiales y entorno procedurales, postprocesado suave, interacciÃ³n fÃ­sica simulada, mÃºsica sintetizada y microinteracciones de interfaz. El resultado busca equilibrio entre ingenierÃ­a web y emociÃ³n: una felicitaciÃ³n que no solo se ve, sino que se toca, se escucha y se siente.

---

## ðŸ™Œ CrÃ©ditos y agradecimientos

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Three.js](https://threejs.org/)
- [React Three Fiber](https://r3f.docs.pmnd.rs/)
- [Drei](https://github.com/pmndrs/drei)
- [React Three Postprocessing](https://github.com/pmndrs/react-postprocessing)
- [Google Gemini / Google GenAI](https://ai.google.dev/)

Creado con cariÃ±o por **Patricia Aparicio**.

---

<div align="center">

<img src="assets/readme/christmas-ending.svg" alt="Feliz Navidad - Cierre animado" width="100%" />

<br />

**Christmas Magic** Â· una pequeÃ±a escena para recordar que siempre hay luz.

</div>
