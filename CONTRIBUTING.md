# Contribuir a MigraOps

Gracias por tu interés en contribuir a MigraOps. Esta guía explica cómo hacerlo.

---

## Requisitos Previos

- Node.js >= 18.0.0
- npm >= 9.0.0
- Una API Key de Anthropic para testing
- Git

---

## Setup del Entorno de Desarrollo

```bash
# 1. Fork y clonar
git clone https://github.com/tu-usuario/migraops.git
cd migraops

# 2. Instalar dependencias
npm run setup

# 3. Configurar API key
cp .env.example .env
# Editar .env con tu API key

# 4. Ejecutar en desarrollo
npm run dev
```

---

## Estructura del Código

### `client/src/App.jsx` (Componente principal)

El archivo principal tiene ~4800 líneas organizado en estas secciones:

| Líneas | Sección | Descripción |
|--------|---------|-------------|
| 1-25 | Constantes | APP, MODELS, LANGS, versiones |
| 25-300 | i18n | Strings en ES, EN, PT (~100 keys por idioma) |
| 300-1520 | Paradigm Maps | 10 mapas de traducción entre lenguajes |
| 1520-1535 | DPROMPTS | Prompts configurables de migración y revisión |
| 1535-1600 | Test Projects | 6 proyectos demo con código fuente embebido |
| 1600-1700 | detectVer / doAnalyze | Análisis estático de código |
| 1700-1870 | Funciones auxiliares | Deep analysis, Android report, helpers |
| 1870-1900 | callClaude() | Función central de llamada API |
| 1900-2330 | Pipeline functions | doCodebaseAnalysis, doFilePlan, doMigrate, etc. |
| 2330-2530 | Component state | useState/useRef/useEffect hooks |
| 2530-2970 | go() pipeline | Orquestador principal de migración |
| 2970-3100 | PDF/export | Generadores de reportes |
| 3100-4787 | JSX/UI | Interfaz de usuario React |

### `server/index.js` (Backend)

Proxy Express simple:
- `POST /api/claude` → forwarda a Anthropic con API key
- `GET /api/health` → health check
- `GET /api/stats` → estadísticas de uso
- Rate limiting configurable

---

## Cómo Contribuir

### Agregar un nuevo lenguaje

1. **Agregar a LANGS** (~línea 10):
   ```js
   ruby: { n: "Ruby", icon: "💎", clr: "#CC342D" }
   ```

2. **Agregar versiones** al objeto del lenguaje:
   ```js
   // Dentro de LANGS.ruby
   versions: ["2.7", "3.0", "3.1", "3.2", "3.3"]
   ```

3. **Agregar MODULE_CONVENTIONS** (~línea 300):
   ```js
   ruby: { system: "require/gems", naming: "snake_case methods, CamelCase classes" }
   ```

4. **Crear paradigm maps** — agregar al objeto PARADIGM_MAPS:
   - `ruby_to_python` y `python_to_ruby` como mínimo
   - Cada mapa necesita: `title`, `stdlib[]`, `patterns[]`, `modules[]`, `async[]`, `versionNotes[]`

5. **Agregar reglas estáticas** en `doAnalyze()`:
   - Patrones deprecated del lenguaje
   - Reglas de seguridad específicas

6. **Agregar i18n** para es/en/pt si hay strings nuevos

7. **Crear test project** en PROJECTS[] con 3-4 archivos de ejemplo

### Agregar paradigm maps

Los mapas de paradigma son la pieza más valiosa del sistema. Cada entrada es una traducción concreta:

```
"sourcePattern → targetPattern (explanation)"
```

Ejemplo para stdlib:
```js
"puts 'hello' → print('hello') (Ruby print to Python print)"
```

Reglas:
- Mínimo 50 entradas por dirección (source→target)
- Cubrir: stdlib (30+), patterns (20+), modules (5+), async (10+)
- Incluir versionNotes para diferencias entre versiones

### Mejorar prompts

Los prompts están en `DPROMPTS` (configurables por el usuario) y hardcoded en las funciones `do*()`. Para mejorarlos:

1. Probar con los test projects existentes
2. Identificar patrones que el modelo no traduce bien
3. Agregar instrucciones específicas al prompt
4. Verificar que el scoring no se infla ni desinfla

### Agregar reglas de análisis estático

En `doAnalyze()`, agregar patrones con este formato:

```js
if (/tuPatternRegex/.test(c)) {
  w.push({ ln: lineNumber, sev: "error|warn", msg: "mensaje descriptivo" });
}
```

---

## Convenciones de Código

- **No usar módulos ES6** en App.jsx — el código usa `var` y funciones por compatibilidad con el artifact sandbox original
- **Inline styles** en vez de CSS externo — toda la UI es un solo archivo
- **Funciones nombradas** con prefijo: `do*` para pipeline, `mk*` para builders, `fmt*` para formateo
- **Comentarios** con `═══` para secciones principales
- Mantener las **keys i18n** consistentes en los 3 idiomas (es/en/pt)

---

## Testing

Actualmente el testing es manual usando los test projects embebidos:

1. **REST API** (JavaScript ES5 → ES2024): 4 archivos con callbacks
2. **E-Commerce** (Java 8 → Java 21): 4 clases con generics legacy
3. **ETL Pipeline** (Python 2.7 → 3.12): 4 módulos con urllib2
4. **Web App** (C# 6.0 → 12.0): 4 clases con ConfigurationManager
5. **SPA** (TypeScript 3.0 → 5.5): 4 archivos con any types
6. **Android Legacy** (Java 8 → Kotlin 2.0): 4 archivos con AsyncTask/MVP

Para verificar una contribución, correr al menos 2 migraciones de test projects y confirmar:
- ✅ Score ≥ 70 en la revisión de integración
- ✅ Sin errores de sintaxis en el código migrado
- ✅ Todos los archivos completos (sin truncamiento)
- ✅ `// MIGRATED:` comments presentes

---

## Pull Requests

1. Crear un branch descriptivo: `feat/ruby-support`, `fix/timeout-handling`
2. Mantener los cambios enfocados — un PR por feature
3. Incluir descripción de qué cambió y por qué
4. Si modificas prompts, incluir antes/después del scoring en un test project
5. Verificar que braces/brackets estén balanceados:
   ```bash
   # Quick syntax check
   node -e "require('fs').readFileSync('client/src/App.jsx','utf8')" && echo "✅ Parseable"
   ```

---

## Reportar Bugs

Crear un issue con:
- Qué migración intentaste (source lang/ver → target lang/ver)
- Qué archivos usaste (test project o propios)
- Qué esperabas vs qué pasó
- Screenshot del panel de migración si aplica
- Output de `http://localhost:3001/api/stats` para context de uso

---

**MigraOps v4.4** — SII Group Chile
