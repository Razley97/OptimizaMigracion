# 🚀 MigraOps v4.4

**Motor de Migración de Código impulsado por IA** — SII Group Chile

MigraOps migra código entre lenguajes y versiones usando Claude AI con análisis estático, mapas de paradigma, y un pipeline multi-fase con scoring de calidad en 8 dimensiones.

---

## Lenguajes Soportados

| Lenguaje | Versiones | Dirección |
|----------|-----------|-----------|
| **JavaScript** | ES5 → ES2024 | ↔ TypeScript, Python, Java, C#, Kotlin |
| **TypeScript** | 3.0 → 5.5 | ↔ JavaScript, Python, Java, C#, Kotlin |
| **Python** | 2.7 → 3.12 | ↔ JavaScript, TypeScript, Java, C#, Kotlin |
| **Java** | 8 → 21 | ↔ JavaScript, TypeScript, Python, C#, Kotlin |
| **Kotlin** | 1.5 → 2.1 | ↔ Java (Android-optimized) |
| **C#** | 6.0 → 12.0 | ↔ JavaScript, TypeScript, Python, Java |

## Características Principales

- **10 mapas de paradigma** (~950 entradas): traducciones concretas entre lenguajes
- **Pipeline de 6 fases**: Análisis → Plan → Migración → Auditoría → Integración → QA
- **8 dimensiones de calidad**: Funcional, Sintaxis, Idiomática, Async, Seguridad, Errores, Contratos API, Documentación
- **Sistema de capacidad adaptiva**: tokens y timeouts calculados por complejidad de cada archivo
- **Reporte pre-migración Android**: análisis de APIs deprecated, arquitectura, y plan de refactoring
- **Timeout global de 8 minutos**: nunca se queda pegado
- **Multilenguaje UI**: Español, Inglés, Portugués
- **Tema claro/oscuro**: adaptable

---

## Requisitos Previos

- **Node.js** >= 18.0.0 (recomendado: 20 LTS)
- **npm** >= 9.0.0
- **API Key de Anthropic** — obtener en [console.anthropic.com](https://console.anthropic.com)

Para verificar tu versión de Node:

```bash
node --version   # debe ser >= 18.0.0
npm --version    # debe ser >= 9.0.0
```

---

## Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-org/migraops.git
cd migraops
```

### 2. Setup automático

```bash
npm run setup
```

Este comando:
- Instala dependencias del root, server, y client
- Copia `.env.example` a `.env` (si no existe)

### 3. Configurar la API Key

Editar el archivo `.env` en la raíz del proyecto:

```bash
# Abrir con tu editor preferido
nano .env
# o
code .env
```

Reemplazar la línea de API key:

```env
ANTHROPIC_API_KEY=sk-ant-api03-TU_KEY_REAL_AQUI
```

### 4. Ejecutar en modo desarrollo

```bash
npm run dev
```

Esto levanta simultáneamente:
- **Server** (Express) en `http://localhost:3001` — proxy API
- **Client** (Vite + React) en `http://localhost:5173` — interfaz web

Abrir **http://localhost:5173** en el navegador.

---

## Instalación Manual (paso a paso)

Si prefieres instalar manualmente:

```bash
# 1. Dependencias root (concurrently para desarrollo)
npm install

# 2. Dependencias del server
cd server
npm install
cd ..

# 3. Dependencias del client
cd client
npm install
cd ..

# 4. Crear archivo .env
cp .env.example .env
# Editar .env con tu API key

# 5. Ejecutar
npm run dev
```

---

## Build para Producción

```bash
# 1. Construir el frontend
npm run build

# 2. Ejecutar solo el servidor (sirve el frontend compilado)
npm start
```

El servidor Express en `http://localhost:3001` servirá tanto la API como el frontend compilado.

### Variables de entorno para producción

```env
NODE_ENV=production
PORT=3001
CORS_ORIGIN=https://tu-dominio.com
RATE_LIMIT_RPM=20
ANTHROPIC_API_KEY=sk-ant-api03-...
```

---

## Estructura del Proyecto

```
migraops/
├── .env.example          # Template de variables de entorno
├── .gitignore            # Archivos ignorados por git
├── LICENSE               # MIT License
├── package.json          # Root: scripts de desarrollo
├── README.md             # Este archivo
├── CONTRIBUTING.md       # Guía de contribución
│
├── server/               # Backend (Express)
│   ├── package.json
│   └── index.js          # Proxy API + servidor estático
│
├── client/               # Frontend (React + Vite)
│   ├── package.json
│   ├── vite.config.js    # Config Vite + proxy dev
│   ├── index.html        # Entry HTML
│   └── src/
│       ├── main.jsx      # Entry React
│       └── App.jsx       # Componente principal (4787 líneas)
│
└── docs/                 # Documentación
    └── USAGE.md          # Guía de uso detallada
```

---

## Arquitectura

```
┌─────────────────────────────────────────────────────┐
│                    BROWSER                           │
│  ┌───────────────────────────────────────────────┐  │
│  │            React App (App.jsx)                 │  │
│  │                                                │  │
│  │  Upload Files → Configure → Migrate → Results  │  │
│  │         │                      │                │  │
│  │         │              callClaude()             │  │
│  │         │                  │                    │  │
│  └─────────│──────────────────│────────────────────┘  │
│            │                  │                        │
└────────────│──────────────────│────────────────────────┘
             │          fetch("/api/claude")
             │                  │
             │                  ▼
┌────────────│──────────────────────────────────────────┐
│            │      EXPRESS SERVER (:3001)               │
│            │                                          │
│            │   POST /api/claude                       │
│            │     ├─ Rate limiting (30 req/min)        │
│            │     ├─ Add x-api-key header              │
│            │     ├─ Add anthropic-version header       │
│            │     └─ Forward to Anthropic API          │
│            │                                          │
│            │   GET /api/health — Health check          │
│            │   GET /api/stats  — Usage statistics      │
│            │   GET /*          — Serve React build     │
│            │                                          │
└────────────│──────────────────────────────────────────┘
             │                  │
             │                  ▼
             │    ┌──────────────────────────┐
             │    │   Anthropic API          │
             │    │   Claude Sonnet 4        │
             │    └──────────────────────────┘
             │
             ▼
     .env (API Key)
     NUNCA se expone al browser
```

### Pipeline de Migración

Cada migración ejecuta hasta 6 fases secuenciales con un timeout global de 8 minutos:

```
Fase A: Codebase Analysis (60s)
  → Analiza arquitectura, dependencias, contratos entre archivos

Fase B: File Migration (40-75s por archivo)
  → B1: Plan detallado (line-by-line recipe)
  → B2: Migración con paradigm maps y context de siblings

Fase B2: Consolidation (si >1 archivo) (75s)
  → B2a: Auditoría de dependencias cross-file
  → B2b: Fix de imports, signatures, módulos

Fase C+D: Integration Loop (máx 2 iteraciones)
  → C: Check 8-layer scoring (60s)
  → D: Fix issues por severidad (75s)

Score ≥ 90 → ✅ Aprobado
Score 70-89 → ⚠️ Con observaciones
Score < 70 → ❌ Rechazado
```

---

## API Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/api/claude` | Proxy a Anthropic Messages API |
| `GET` | `/api/health` | Health check del servidor |
| `GET` | `/api/stats` | Estadísticas de uso de API |

### POST /api/claude

**Request:**
```json
{
  "model": "claude-sonnet-4-20250514",
  "max_tokens": 4000,
  "system": "You are a migration engineer...",
  "messages": [
    { "role": "user", "content": "Migrate this code..." }
  ]
}
```

**Response:** La respuesta estándar de la Anthropic Messages API.

---

## Configuración del Entorno

| Variable | Requerida | Default | Descripción |
|----------|-----------|---------|-------------|
| `ANTHROPIC_API_KEY` | ✅ | — | Tu API key de Anthropic |
| `PORT` | ❌ | `3001` | Puerto del servidor |
| `CORS_ORIGIN` | ❌ | `http://localhost:5173` | Origen permitido para CORS |
| `RATE_LIMIT_RPM` | ❌ | `30` | Requests por minuto máximo |
| `NODE_ENV` | ❌ | `development` | Entorno de ejecución |

---

## Solución de Problemas

### "ANTHROPIC_API_KEY not found"

```bash
# Verificar que .env existe y tiene la key
cat .env | grep ANTHROPIC
# Debe mostrar: ANTHROPIC_API_KEY=sk-ant-api03-...
```

### "Timeout after 60s"

El modelo tardó demasiado en responder. Esto puede pasar con archivos muy grandes. Soluciones:
- Dividir archivos grandes en módulos más pequeños
- Usar un modelo más rápido en la configuración de IA

### "API overloaded (529)"

La API de Anthropic está saturada. Esperar unos segundos y reintentar. El sistema reintenta automáticamente en caso de 529/503.

### El frontend no carga en localhost:5173

```bash
# Verificar que ambos servicios están corriendo
curl http://localhost:3001/api/health
# Debe responder con JSON { status: "ok", ... }
```

### Puerto en uso

```bash
# Cambiar el puerto del server en .env
PORT=3002

# Cambiar el puerto del client en client/vite.config.js
# server: { port: 5174, ... }
```

---

## Estimación de Costos

Cada migración de 4 archivos consume aproximadamente:

| Fase | Input Tokens | Output Tokens | Costo estimado |
|------|-------------|---------------|----------------|
| Analysis | ~4,000 | ~2,000 | $0.04 |
| Migration (×4) | ~16,000 | ~12,000 | $0.23 |
| Consolidation | ~8,000 | ~6,000 | $0.11 |
| Integration (×2) | ~12,000 | ~8,000 | $0.17 |
| **Total** | **~40,000** | **~28,000** | **~$0.55** |

*Basado en precios de Claude Sonnet 4. Verificar precios actualizados en [anthropic.com/pricing](https://anthropic.com/pricing).*

Monitorear uso en: `http://localhost:3001/api/stats`

---

## Licencia

MIT — ver [LICENSE](./LICENSE)

---

**MigraOps v4.4** — SII Group Chile
