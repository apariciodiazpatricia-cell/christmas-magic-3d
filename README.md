<div align="center">

<img src="assets/readme/banner.svg" alt="Christmas Magic - Bola de nieve interactiva 3D" width="100%" />

<br />

# Christmas Magic

**Una bola de nieve navideña interactiva en 3D, creada para regalar calma, luz y un momento de magia.**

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

*Cuando la tecnología se encuentra con la Navidad, una pequeña bola de cristal puede convertirse en un recuerdo.*

</div>

---

## ✨ Presentación

**Christmas Magic** es una felicitación navideña interactiva en 3D construida con React, Three.js y React Three Fiber. La experiencia invita a entrar en una escena invernal dentro de una bola de cristal: un árbol de Navidad iluminado, regalos, un trineo con Papá Noel, nieve en movimiento y una estrella fugaz orbitando alrededor del globo.

Más allá del efecto visual, el proyecto busca transmitir una sensación cercana y humana: una pantalla de bienvenida con un mensaje cálido, música navideña sintetizada, mensajes aleatorios de felicitación y un pequeño guía llamado **Rodolfo**, un reno chatbot que explica cómo usar la aplicación.

> Una experiencia web navideña donde el detalle visual, la interacción y la calidez del mensaje van de la mano.

---

## 📸 Capturas reales

Capturas tomadas desde la aplicación ejecutándose en local (`npm run dev`).

<div align="center">

### Pantalla de bienvenida
<img src="assets/readme/screenshots/intro-overlay.png" alt="Pantalla de bienvenida con felicitación navideña" width="100%" />
<sub>Mensaje principal, crédito de autoría y aviso de sonido antes de entrar a la experiencia.</sub>

<br /><br />

### Escena principal
<img src="assets/readme/screenshots/main-scene.png" alt="Bola de nieve 3D con árbol de Navidad, regalos y trineo" width="100%" />
<sub>Bola de cristal 3D con escena navideña interior, nieve, iluminación cálida y estrella fugaz.</sub>

<br /><br />

### Mensaje navideño
<img src="assets/readme/screenshots/message-view.png" alt="Mensaje navideño aleatorio mostrado en la interfaz" width="100%" />
<sub>Mensaje navideño aleatorio mostrado en la interfaz, con controles de interacción.</sub>

<br /><br />

### Luces apagadas
<img src="assets/readme/screenshots/lights-off.png" alt="Escena con iluminación apagada" width="100%" />
<sub>Estado real de la escena al apagar las luces desde el control de la interfaz.</sub>

<br /><br />

### Rodolfo, el reno guía
<img src="assets/readme/screenshots/chat-rodolfo.png" alt="Chat de ayuda con Rodolfo" width="100%" />
<sub>Chat de ayuda integrado para resolver dudas sobre el funcionamiento de la felicitación.</sub>

</div>

---

## 🎄 Funcionalidades

| Función | Detalle |
|---|---|
| **Bola de nieve 3D** | Escena renderizada en tiempo real con Three.js / R3F, cristal con transmisión, entorno procedural, niebla y postprocesado. |
| **Escena navideña interior** | Árbol de Navidad con estrella, regalos y trineo de Papá Noel dentro de la bola. |
| **Nieve interior** | Partículas de nieve dentro del globo que reaccionan al movimiento/agitación. |
| **Agitar la bola** | Botón “Agitar la bola” y soporte de `DeviceMotionEvent` en móviles (permiso solo tras gesto del usuario, con alternativa por botón). |
| **Estrella fugaz** | Estrella fugaz orbitando alrededor de la bola de cristal. |
| **Luces encendidas/apagadas** | Control real que modifica la iluminación de la escena. |
| **Música navideña** | Reproducción/pausa de melodía sintetizada con Web Audio API (sin autoplay y sin archivos de audio externos). |
| **Mensajes navideños** | 55 mensajes en español, selección aleatoria sin repetición inmediata (ciclo completo antes de repetir). |
| **Pantalla de bienvenida** | Mensaje cálido, crédito “Creada por Patricia Aparicio” y aviso para activar el sonido. |
| **Volver al inicio** | Botón para regresar a la felicitación principal. |
| **Chatbot “Rodolfo”** | Reno guía con preguntas rápidas y respuestas mediante Gemini (`/api/chat`). |
| **Responsive** | Interfaz adaptada a escritorio y móvil. |
| **Rendimiento/accesibilidad** | Ajuste por nivel de dispositivo (`useDeviceTier`), respeto a `prefers-reduced-motion`, controles con etiquetas/estado ARIA. |

---

## 🧰 Stack tecnológico y herramientas

### Frontend
- **React 19.3.1** — estructura de la interfaz y composición de componentes.
- **JavaScript (ESM)** — lenguaje principal del proyecto.
- **Vite 8.4.4** — entorno de desarrollo y build.
- **CSS** — estilos, layout responsive y diseño visual de la interfaz.

### Experiencia 3D
- **Three.js 0.187.0** — motor de renderizado 3D.
- **@react-three/fiber 9.8.2** — integración de Three.js en React.
- **@react-three/drei 10.7.9** — utilidades 3D (cámara, entorno, materiales/utilidades de escena).
- **@react-three/postprocessing 3.2.2** — efectos visuales (Bloom, Vignette, Noise, Tone Mapping).
- **Geometría/materiales procedurales** — escena construida por código (sin modelos GLTF externos).

### Animaciones e interactividad
- **React hooks + estado local** — control de UI y estados de interacción.
- **DeviceMotionEvent** — detección de agitación en dispositivos compatibles.
- **`prefers-reduced-motion`** — reducción de animación cuando el usuario lo solicita.
- **sceneBus / hooks propios** — coordinación de shake, luces y comportamiento de escena.

### Audio
- **Web Audio API** — síntesis y control de la melodía navideña (play/pausa) sin archivos externos.

### IA / chatbot
- **@google/genai 3.12.0** — cliente para generar respuestas del reno Rodolfo.
- **Endpoint serverless `api/chat.js`** — proxy de chat para Vercel (la clave se lee desde variable de entorno).
- **Middleware local de Vite** — soporte de `/api/chat` en desarrollo local.

### Herramientas de desarrollo
- **ESLint 9.39.5** — linting (`eslint.config.js`).
- **Prettier 3.9.10** — formateo (`.prettierrc.json`).
- **@vitejs/plugin-react 6.3.1** — integración React en Vite.
- **npm** — gestión de dependencias y scripts.

### Control de versiones
- No se detectó repositorio Git inicializado en esta carpeta (`.git` no presente).

### Publicación
- Preparado para despliegue estático/frontend; incluye endpoint `api/chat.js` compatible con funciones serverless de Vercel.
- No se incluye configuración de despliegue automática en el repositorio.

---

## 🗂️ Estructura del proyecto

```text
christmas-nativity-magic/
├── api/
│   └── chat.js                         # Endpoint serverless para el chat (Gemini)
├── assets/
│   └── readme/
│       ├── banner.svg                  # Banner animado del README
│       ├── christmas-ending.svg        # Cierre navideño animado
│       └── screenshots/                # Capturas reales de la app
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── styles/
│   │   └── index.css
│   ├── hooks/
│   │   ├── useDeviceTier.js
│   │   └── useShake.js
│   ├── utils/
│   │   └── math.js
│   └── features/
│       ├── audio/
│       │   └── christmasMusic.js       # Música sintetizada (Web Audio API)
│       ├── christmas-scene/
│       │   └── components/             # Árbol, estrella, regalos, trineo
│       ├── messages/
│       │   ├── data/                   # 55 mensajes navideños
│       │   └── utils/                  # Selección sin repetición inmediata
│       ├── nativity/                   # Código legado del belén (no montado en la app)
│       ├── snow-globe/
│       │   ├── components/             # Globo, cristal, nieve, estrella fugaz
│       │   ├── scene/                  # Cámara, luces, entorno, postprocesado
│       │   └── state/                  # sceneBus
│       └── ui/
│           └── components/             # Intro, controles, chat Rodolfo
├── .env.example
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

> Nota: la carpeta `src/features/nativity/` se conserva en el proyecto, pero la escena montada actualmente en la aplicación es la escena navideña (`ChristmasScene`).

---

## 🚀 Instalación y ejecución

### Requisitos previos
- **Node.js** (recomendado: versión LTS reciente).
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
Crea un archivo `.env` en la raíz (puedes partir de `.env.example`):

```env
GEMINI_API_KEY=tu_clave_de_gemini
GEMINI_MODEL=gemini-3.5-flash-lite
```

> La clave de Gemini se obtiene en [Google AI Studio](https://aistudio.google.com/apikey). No la publiques ni la subas al repositorio.

### 4. Ejecutar en desarrollo
```bash
npm run dev
```

La app estará disponible en la URL que muestre Vite (por defecto `http://localhost:5173`).

> En desarrollo local, `vite.config.js` incluye un middleware para `/api/chat`, por lo que el chatbot puede probarse con `npm run dev` si la `GEMINI_API_KEY` está configurada.

### 5. Build de producción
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
- `npm run dev` — servidor de desarrollo.
- `npm run build` — build de producción.
- `npm run preview` — previsualización del build.
- `npm run lint` — lint con ESLint.
- `npm run format` — formatea `src/**/*.{js,jsx,css}` con Prettier.
- `npm run format:check` — comprueba formato sin escribir.

---

## 📄 Licencia

**No se encontró un archivo `LICENSE` en el repositorio.**

Por transparencia, este README no asigna una licencia ni declara el proyecto como open source. Antes de añadir una licencia, elige y confirma cuál quieres usar (por ejemplo MIT, Apache-2.0, GPL-3.0 o una licencia propietaria).

---

## 🎨 Experiencia y dirección artística

Christmas Magic está planteado como una pequeña pieza de experiencia digital navideña. La dirección visual combina una atmósfera nocturna azul, reflejos de cristal, luz cálida dorada y nieve en suspensión para recrear la sensación de una bola de nieve premium.

La parte técnica acompaña esa intención: render 3D en tiempo real, materiales y entorno procedurales, postprocesado suave, interacción física simulada, música sintetizada y microinteracciones de interfaz. El resultado busca equilibrio entre ingeniería web y emoción: una felicitación que no solo se ve, sino que se toca, se escucha y se siente.

---

## 🙌 Créditos y agradecimientos

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Three.js](https://threejs.org/)
- [React Three Fiber](https://r3f.docs.pmnd.rs/)
- [Drei](https://github.com/pmndrs/drei)
- [React Three Postprocessing](https://github.com/pmndrs/react-postprocessing)
- [Google Gemini / Google GenAI](https://ai.google.dev/)

Creado con cariño por **Patricia Aparicio**.

---

<div align="center">

<img src="assets/readme/christmas-ending.svg" alt="Feliz Navidad - Cierre animado" width="100%" />

<br />

**Christmas Magic** · una pequeña escena para recordar que siempre hay luz.

</div>