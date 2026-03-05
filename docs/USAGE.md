# Guía de Uso — MigraOps v4.4

Esta guía cubre todas las funcionalidades de MigraOps paso a paso.

---

## 1. Pantalla de Inicio — Subir Archivos

Al abrir MigraOps verás la pantalla de carga de archivos. Tienes tres opciones:

### Opción A: Subir tus propios archivos
- Arrastra archivos de código al área de drop
- O haz click para seleccionar archivos desde tu sistema
- Formatos soportados: `.js`, `.ts`, `.py`, `.java`, `.kt`, `.cs` y más

### Opción B: Usar un proyecto de prueba
Haz click en uno de los 6 proyectos de demostración:

| Proyecto | Lenguaje | Archivos | Dificultad |
|----------|----------|----------|------------|
| Servicio REST API | JavaScript ES5 | 4 | Avanzado |
| Módulo E-Commerce | Java 8 | 4 | Avanzado |
| Pipeline de Datos | Python 2.7 | 4 | Intermedio |
| Aplicación Web | C# 6.0 | 4 | Avanzado |
| SPA Frontend | TypeScript 3.0 | 4 | Intermedio |
| App Android Legacy | Java 8 | 4 | Avanzado |

### Opción C: Pegar código manualmente
Activa el modo "Manual" e ingresa código directamente en el editor.

---

## 2. Configuración de Migración

Una vez cargados los archivos:

### Detección automática
MigraOps detecta automáticamente el lenguaje y versión del código fuente con un nivel de confianza (%).

### Seleccionar destino
- **Lenguaje destino**: selecciona el lenguaje al que quieres migrar
- **Versión destino**: selecciona la versión específica
- Opcionalmente cambia el **modelo de IA** (Claude Sonnet 4 por defecto)

### Panel de riesgos
Antes de migrar, se muestra un panel de riesgos identificados:
- 🔴 Riesgo alto: cambios de paradigma significativos
- 🟡 Riesgo medio: APIs deprecated, cambios de módulos
- 🟢 Riesgo bajo: cambios menores de sintaxis

---

## 3. Configuración Avanzada de IA (Opcional)

Haz click en "Configuración Avanzada de IA" para personalizar:

### Prompt de Migración
El prompt de sistema que guía la migración. Incluye:
- Protocolo de 6 fases (Inventario → Contratos → Plan → Migrar → Verificar → Calidad)
- 10 directivas secuenciales (cada línea es una fase)
- Puedes editar ambos para ajustar el comportamiento

### Prompt de Revisión QA
El prompt que evalúa la calidad. Incluye:
- 8 dimensiones ponderadas (Funcional 25%, Sintaxis 15%, Idiomática 15%, Async 10%, Seguridad 15%, Errores 8%, Contratos 7%, Docs 5%)
- 12 criterios de validación especializados

### Mapeos de paradigma
Vista de solo lectura mostrando las traducciones concretas entre los lenguajes seleccionados. Estos mapas se inyectan automáticamente en los prompts.

---

## 4. Reporte Pre-Migración (Android/Kotlin)

Si estás migrando desde/hacia Java o Kotlin, aparece el botón **"📱 Generar Reporte"**:

1. Click en el botón — espera ~30-60 segundos
2. Se genera un reporte con:
   - **Risk Score** (0-100): qué tan riesgosa es la migración
   - **Readiness Score** (0-100): qué tan preparado está el código
   - **Arquitectura**: patrón actual → recomendado (ej: MVP → MVVM)
   - **APIs Deprecated**: tabla con cada API legacy, su reemplazo y esfuerzo
   - **Plan de Refactoring**: 5 fases ordenadas (Foundation → Architecture → Async → UI → Testing)
   - **Actualizaciones de librerías**: versiones recomendadas con flag de breaking changes
3. Click **"⬇ Exportar HTML"** para descargar como documento standalone

---

## 5. Proceso de Migración

Click en **"🤖 Migrar"** para iniciar. El pipeline ejecuta:

### Fase A: Análisis de Codebase (~30s)
- Analiza toda la aplicación antes de tocar código
- Identifica arquitectura, dependencias entre archivos, contratos compartidos
- Determina el orden óptimo de migración

### Fase B: Migración por Archivo (~40-75s cada uno)
Para cada archivo:
1. **Plan**: genera una receta line-by-line de cambios
2. **Migrate**: ejecuta la receta con paradigm maps inyectados
3. Cada archivo recibe un presupuesto adaptivo de tokens según su complejidad

### Fase B2: Consolidación (~75s)
Si hay más de 1 archivo:
1. **Auditoría de dependencias**: mapea cada import → export entre archivos
2. **Fix cross-file**: corrige imports rotos, signatures incompatibles, módulos mixtos

### Fase C+D: Integración (máx 2 iteraciones × ~75s)
1. **Check**: scoring de 8 capas con pesos
2. **Fix**: corrige issues por severidad (critical → major → moderate)
3. Si el score sube, itera. Si no mejora, detiene (stall detection)

### Indicadores en tiempo real
- ⏱ Reloj con tiempo transcurrido (se pone amarillo >6 min, rojo >7 min)
- 📊 Barra de progreso por fase
- 📝 Log detallado de cada paso
- ✕ Botón **Cancelar** que aborta inmediatamente (mata el fetch en curso)

### Timeout global: 8 minutos
Si el pipeline no termina en 8 minutos, se auto-cancela y muestra resultados parciales.

---

## 6. Resultados

### Report Card
Al terminar se muestra una tarjeta con:
- **Score final** (0-100) con color: verde ≥80, amarillo ≥60, rojo <60
- **Veredicto**: Aprobado / Con Observaciones / Rechazado
- Desglose de 8 dimensiones con barras de progreso
- Lista de errores (🔴), advertencias (🟡), fortalezas (🟢)

### Vista de Archivos
Click en **"→ Resultados"** para ver:
- **Diff viewer**: código original vs migrado lado a lado
- **Comentarios MIGRATED**: cada cambio significativo tiene un `// MIGRATED:` inline
- **Descargar**: cada archivo individual o todos como ZIP

### Audit Trail
En la pestaña **"Auditoría"** puedes ver:
- Timeline de cada fase con timestamps y duración
- Calls API totales y tokens consumidos
- Score por iteración (con gráfico si hubo múltiples)

---

## 7. Análisis Profundo (Post-Migración)

Después de los resultados, puedes ejecutar:

### Deep Analysis
Click en **"🔍 Análisis Profundo"** para un análisis Claude de 8 capas:
- Architecture, Cross-file deps, Async model, Security
- Error handling, Types/contracts, Data flow, API preservation
- Genera findings específicos con fix sugerido por file

### Fix Automático
Si el análisis encuentra issues, click **"🔧 Fix"** para que Claude los corrija automáticamente.

---

## 8. Exportar Resultados

### PDF Report
Click **"📄 PDF"** para generar un reporte profesional con:
- Resumen ejecutivo
- Configuración de migración
- Score y dimensiones
- Archivos migrados con diff
- Riesgos y recomendaciones

### Descargar Archivos
- Click en el nombre de cada archivo para descargar individualmente
- O usa **"⬇ Descargar Todo"** para un ZIP completo

### Historial
Cada migración se guarda en el historial local (pestaña **"📜 Historial"**) para comparar resultados entre ejecuciones.

---

## Tips para Mejores Resultados

1. **Archivos más pequeños** migran mejor — divide archivos grandes (>200 líneas) si es posible
2. **Proyectos de 3-6 archivos** son el sweet spot — con más archivos el context window se satura
3. **Cross-language** (ej: Python→TypeScript) es más complejo que **version upgrade** (ej: Java 8→21) — espera scores más bajos
4. **Revisa el reporte pre-migración** antes de migrar Android — te da un roadmap ordenado
5. **Los paradigm maps** son la clave — si falta un patrón específico, agrégalo en Configuración Avanzada
6. **Usa los test projects** primero para entender el flujo antes de migrar tu código real

---

**MigraOps v4.4** — SII Group Chile
