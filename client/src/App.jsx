import { useState, useCallback, useEffect, useRef, useMemo } from "react";
import React from "react";

// Error Boundary — prevents total app crash on render errors
class ErrorBoundary extends React.Component {
  constructor(props){super(props);this.state={hasError:false,error:null}}
  static getDerivedStateFromError(error){return {hasError:true,error:error}}
  render(){
    if(this.state.hasError){
      return React.createElement("div",{style:{padding:40,textAlign:"center",fontFamily:"system-ui"}},
        React.createElement("h2",{style:{color:"#dc2626",marginBottom:12}},"⚠️ MigraOps — Error de Render"),
        React.createElement("p",{style:{color:"#64748b",marginBottom:16}},String(this.state.error)),
        React.createElement("button",{onClick:function(){window.location.reload()},style:{padding:"8px 20px",borderRadius:8,border:"none",background:"#1d4ed8",color:"#fff",cursor:"pointer",fontWeight:700}},"Recargar Aplicación")
      );
    }
    return this.props.children;
  }
}

var APP = { n: "MigraOps", v: "4.4", co: "SII Group Chile", area: "Operaciones" };

var i18n = {
  es: {
    sub:"Migración inteligente de código",upload:"Subir",config:"Configurar",results:"Resultados",
    history:"Historial",testProj:"Proyectos de Prueba",testDesc:"Multi-archivo — selecciona un proyecto",
    drag:"Arrastra archivos o haz clic para subir",files:"archivo(s)",clean:"Limpiar",
    detected:"Auto-detectado",lowConf:"Baja confianza",auto:"Auto",
    cfgMig:"Configurar Migración",cfg:"Configuración",aiCfg:"Configuración Avanzada de IA",
    aiDesc2:"Metodología Senior — Prompts de nivel Staff/Principal Engineer",migP:"Prompt de Migración (6 Fases + 10 Directivas)",revP:"Prompt de Revisión QA (8 Dimensiones + 12 Criterios)",
    sysP:"PROMPT DEL SISTEMA (Staff Engineer Methodology)",guide:"DIRECTIVAS DE MIGRACIÓN (10 fases secuenciales)",crit:"CRITERIOS DE VALIDACIÓN (12 dimensiones especializadas)",
    vars:"Variables:",reset:"Restablecer",type:"Tipo de migración",
    updVer:"Actualizar Versión",chgLang:"Cambiar Lenguaje",origin:"Origen",dest:"Destino",
    selVer:"Seleccionar versión...",selLang:"Seleccionar lenguaje...",
    model:"Modelo",summary:"Resumen",migrate:"Migrar",done:"Completado",
    dlAll:"Descargar Todo",newMig:"Nueva Migración",risks:"Riesgos",
    filesLbl:"ARCHIVOS",changes:"cambios",orig:"Original",mig:"Migrado",
    validate:"Análisis Adicional",static:"Análisis Profundo",aiRev:"Revisión QA Senior",
    staticD:"8 capas: arquitectura, seguridad, async, tipos, performance",aiD:"8 dimensiones ponderadas: funcional, sintaxis, idiomática, async, seguridad, errores, contratos, docs",
    ok:"Aprobado",obs:"Con observaciones",rej:"Rechazado",
    errs:"Errores",warns:"Advertencias",good:"Bien hecho",score:"Puntuación",
    reviewing:"Claude analizando en profundidad...",noHist:"Sin migraciones aún",
    lines:"líneas",adv:"Avanzado",inter:"Intermedio",
    hi:"Alto",med:"Medio",lo:"Bajo",qual:"CALIDAD",spd:"VELOCIDAD",view:"Ver",
    fixBtn:"Generar Solución Completa",fixBtnShort:"Generar Solución",fixing:"Generando solución con IA...",
    fixPlan:"PLAN DE ACCIÓN",fixCode:"CÓDIGO CORREGIDO",fixCheck:"CHECKLIST DE VERIFICACIÓN",
    fixTitle:"Solución Generada por IA",fixApply:"Aplicar Corrección",fixDl:"Descargar Corregido",
    fixClose:"Cerrar",fixEmpty:"Sin errores — no se requiere plan de acción",
    dimEval:"DIMENSIONES DE EVALUACIÓN",
    deepLayers:"CAPAS DE ANÁLISIS",deepCrit:"HALLAZGOS CRÍTICOS",deepImpr:"MEJORAS SUGERIDAS",
    deepStr:"FORTALEZAS",deepAnalyzing:"Análisis profundo en curso...",
    deepDesc:"Claude analiza arquitectura, seguridad, async, tipos, performance y contrato API",
    revDesc:"Claude evalúa funcionalidad, sintaxis, idiomática, seguridad y documentación",
    stepReview:"1. Revisar",stepFix:"2. Corregir",stepApply:"3. Aplicar",
    noIssues:"Sin hallazgos críticos",issuesFound:"hallazgos encontrados",
    genSolution:"Quieres que Claude genere la solución?",
    pass:"Pasa",warn:"Advertencia",fail:"Falla",
    ph1:"Migrando código",ph2:"Auto-revisión IA",ph3:"Corrigiendo errores",ph4:"Verificación final",
    phClean:"Sin errores",phFixed:"corregidos",phIter:"iteración",phScore:"puntos",
    pipeDesc:"Migración rápida + validación de integración completa",
    optDesc:"El código ya fue revisado y corregido. Estas herramientas son para análisis adicional opcional",
    gPhA:"Analizando aplicación",gPhB:"Migrando archivos",gPhB2:"Consolidando archivos",gPhB2a:"Auditoría de dependencias",gPhB2b:"Corrigiendo conexiones",gPhC:"Validación de integración",gPhD:"Corrección de integración",
    gPhAd:"Entendiendo arquitectura, dependencias y contratos",gPhBd:"Migración con contexto de arquitectura por archivo",
    gPhCd:"Verificando que todo funcione junto",gPhDd:"Corrigiendo problemas entre archivos",
    mgHdr:"Migración en curso",mgElapsed:"Transcurrido",mgRemain:"Restante",mgModel:"Modelo",
    mgFiles:"Archivos",mgApiCalls:"Llamadas API",mgThroughput:"Rendimiento",mgQueue:"Cola de archivos",
    mgPending:"Pendiente",mgActive:"Migrando",mgPlanning:"Planificando",mgCompleted:"Completado",mgActivity:"Actividad",
    mgFilesPerMin:"arch/min",mgLinesProcessed:"líneas procesadas",mgPhase:"Fase actual",
    mgWaiting:"En espera",mgNoFiles:"Sin archivos aún",cancel:"Cancelar",timeLimit:"Límite: 8 min",
    mgTokens:"Tokens",mgCost:"Costo est.",crossLang:"Cross-Language",verUpg:"Actualización",mgModSys:"Sistema de módulos",mgLastChg:"Último cambio",
    rcTitle:"Reporte de Migración",rcGrade:"Calificación",rcIter:"Iteraciones",rcFixed:"Correcciones",rcTime:"Tiempo total",rcArch:"Arquitectura",rcRisks:"Riesgos detectados",rcVerified:"Verificados",rcPipeline:"Pipeline",
    intTitle:"Reporte de Integración",intPass:"Integración validada",intFail:"Problemas de integración",
    intVerified:"Verificaciones correctas",intIssues:"Problemas detectados",
    cbTitle:"Análisis del Codebase",cbArch:"Arquitectura",cbPurpose:"Propósito",cbDeps:"Dependencias",cbRisks:"Riesgos identificados",
    intIter:"Iteración de integración",intFixing:"Corrigiendo integración",intRecheck:"Re-verificando integración",intTarget:"Objetivo: 95/100",
    audit:"Auditoría",auditTitle:"Registro de Auditoría",auditDesc:"Trazabilidad completa de tiempos por fase",
    auditTotal:"Tiempo Total",auditPhase:"Fase",auditDuration:"Duración",auditStart:"Inicio",auditEnd:"Fin",
    auditStatus:"Estado",auditDetail:"Detalle",auditFile:"Archivo",auditExport:"Exportar JSON",
    auditConfig:"Configuración",auditTimeline:"Línea de Tiempo",auditSummary:"Resumen de Tiempos",
    auditCalls:"Llamadas API",auditAvg:"Promedio",auditSlowest:"Más lento",auditFastest:"Más rápido",
    auditDistrib:"Distribución de Tiempos",auditScoreEvol:"Evolución del Score",auditFileComp:"Tiempo por Archivo",
    auditPipeline:"Pipeline de Ejecución",auditEfficiency:"Eficiencia",auditOverhead:"Overhead IA",
    auditPhDesc:"Descripción de Fase",auditIssuesDelta:"Delta de Issues",auditTokenEst:"Tokens Est.",
    auditFixRate:"Tasa de Corrección",auditPhases:"fases completadas",auditIter:"iteraciones",
    rollback:"Rollback — fix empeoró resultado, restaurando versión anterior",
    stall:"Estancamiento — score no mejora, deteniendo ciclo",
    pdfExport:"Exportar PDF",pdfGen:"Generando PDF...",pdfTitle:"Reporte de Migración",
    pdfExecSum:"Resumen Ejecutivo",pdfConfig:"Configuración",pdfIntReport:"Reporte de Integración",
    pdfAuditTrail:"Auditoría de Tiempos",pdfRisks:"Análisis de Riesgos",pdfFiles:"Archivos Migrados",
    pdfGenBy:"Generado por",pdfDate:"Fecha",pdfScore:"Puntuación",pdfVerdict:"Veredicto",
    pdfIssues:"Problemas",pdfVerified:"Verificaciones",pdfPhase:"Fase",pdfDuration:"Duración",
    pdfChanges:"Cambios Detectados",pdfModel:"Modelo Utilizado",pdfTotalTime:"Tiempo Total",
    pdfApiCalls:"Llamadas API",pdfConfidential:"CONFIDENCIAL — SII Group Chile",
    dropTitle:"Suelta tu código fuente aquí",orBrowse:"o busca archivos",supportedLangs:"Lenguajes soportados",
    readyCfg:"Configurar migración",samples:"Proyectos de ejemplo",samplesDesc:"Proyectos demo para pruebas",
    linesCode:"líneas de código",filesSel:"archivos seleccionados",detectedAs:"detectado como",
    pMaps:"Mapeos de Paradigma",pMapsDesc:"Traducciones API concretas para migraciones cross-language",
    pStdlib:"Traducciones de Stdlib",pPatterns:"Patrones de Código",pModules:"Sistema de Módulos",pAsync:"Modelo Async",pTypes:"Sistema de Tipos",
    pMapsNone:"Sin mapeo disponible para este par de lenguajes",pMapsActive:"Activo para",pConns:"conexiones",pIssues:"problemas",pBroken:"rotas",
    andTitle:"Análisis Android",andArch:"Arquitectura",andDeprecated:"APIs Obsoletas",andCompose:"Migración Compose",andSecurity:"Seguridad Android",andGradle:"Dependencias Gradle",andRefactor:"Plan de Refactorización",andModular:"Modularización",andReport:"Reporte Pre-Migración",andDownload:"Descargar Reporte",andBreach:"Brechas Detectadas",andPlan:"Plan de Acción",andLibs:"Actualización de Librerías",andPattern:"Patrón Detectado",andTarget:"Patrón Objetivo",andImpact:"Impacto",andEffort:"Esfuerzo",andPriority:"Prioridad",andCritical:"Crítico",andMajor:"Mayor",andMinor:"Menor",andXmlViews:"XML Views",andComposeTarget:"Jetpack Compose",andMvp:"MVP/MVC Legacy",andMvvm:"MVVM + Clean",andAsyncTask:"AsyncTask (obsoleto)",andCoroutines:"Coroutines",andKotlinVer:"Versión Kotlin",andAndroidApi:"API Android",andMinSdk:"Min SDK",andTargetSdk:"Target SDK",andJetpack:"Jetpack Libraries",andBreachSummary:"Resumen de Brechas",andNoBreaches:"Sin brechas detectadas",andGenReport:"Generar Reporte",andReportReady:"Reporte listo",andViewReport:"Ver Reporte",andExportHtml:"Exportar HTML"
  },
  en: {
    sub:"Intelligent code migration",upload:"Upload",config:"Configure",results:"Results",
    history:"History",testProj:"Test Projects",testDesc:"Multi-file — select a project",
    drag:"Drag files or click to upload",files:"file(s)",clean:"Clear",
    detected:"Auto-detected",lowConf:"Low confidence",auto:"Auto",
    cfgMig:"Configure Migration",cfg:"Configuration",aiCfg:"Advanced AI Configuration",
    aiDesc2:"Senior Methodology — Staff/Principal Engineer level prompts",migP:"Migration Prompt (6 Phases + 10 Directives)",revP:"QA Review Prompt (8 Dimensions + 12 Criteria)",
    sysP:"SYSTEM PROMPT (Staff Engineer Methodology)",guide:"MIGRATION DIRECTIVES (10 sequential phases)",crit:"VALIDATION CRITERIA (12 specialized dimensions)",
    vars:"Variables:",reset:"Reset",type:"Migration type",
    updVer:"Update Version",chgLang:"Change Language",origin:"Source",dest:"Target",
    selVer:"Select version...",selLang:"Select language...",
    model:"Model",summary:"Summary",migrate:"Migrate",done:"Completed",
    dlAll:"Download All",newMig:"New Migration",risks:"Risks",
    filesLbl:"FILES",changes:"changes",orig:"Original",mig:"Migrated",
    validate:"Additional Analysis",static:"Deep Analysis",aiRev:"Senior QA Review",
    staticD:"8 layers: architecture, security, async, types, performance",aiD:"8 weighted dimensions: functional, syntax, idiomatic, async, security, errors, contracts, docs",
    ok:"Approved",obs:"With observations",rej:"Rejected",
    errs:"Errors",warns:"Warnings",good:"Well done",score:"Score",
    reviewing:"Claude performing deep analysis...",noHist:"No migrations yet",
    lines:"lines",adv:"Advanced",inter:"Intermediate",
    hi:"High",med:"Medium",lo:"Low",qual:"QUALITY",spd:"SPEED",view:"View",
    fixBtn:"Generate Complete Solution",fixBtnShort:"Generate Solution",fixing:"Generating AI solution...",
    fixPlan:"ACTION PLAN",fixCode:"CORRECTED CODE",fixCheck:"VERIFICATION CHECKLIST",
    fixTitle:"AI-Generated Solution",fixApply:"Apply Fix",fixDl:"Download Fixed",
    fixClose:"Close",fixEmpty:"No errors — action plan not needed",
    dimEval:"EVALUATION DIMENSIONS",
    deepLayers:"ANALYSIS LAYERS",deepCrit:"CRITICAL FINDINGS",deepImpr:"SUGGESTED IMPROVEMENTS",
    deepStr:"STRENGTHS",deepAnalyzing:"Deep analysis in progress...",
    deepDesc:"Claude analyzes architecture, security, async, types, performance and API contract",
    revDesc:"Claude evaluates 8 dimensions: functional equivalence, syntax, idiomatic quality, async correctness, security, error handling, API contracts, documentation",
    stepReview:"1. Review",stepFix:"2. Fix",stepApply:"3. Apply",
    noIssues:"No critical findings",issuesFound:"findings detected",
    genSolution:"Want Claude to generate the solution?",
    pass:"Pass",warn:"Warning",fail:"Fail",
    ph1:"Migrating code",ph2:"AI self-review",ph3:"Fixing errors",ph4:"Final verification",
    phClean:"No errors",phFixed:"fixed",phIter:"iteration",phScore:"points",
    pipeDesc:"Migration with automatic integrated review and correction",
    optDesc:"Code was already auto-reviewed and fixed. These tools are for optional additional analysis",
    gPhA:"Analyzing application",gPhB:"Migrating files",gPhB2:"Consolidating files",gPhB2a:"Dependency audit",gPhB2b:"Fixing connections",gPhC:"Integration validation",gPhD:"Integration fix",
    gPhAd:"Understanding architecture, dependencies and contracts",gPhBd:"Context-aware migration per file",
    gPhCd:"Verifying everything works together",gPhDd:"Fixing cross-file issues",
    mgHdr:"Migration in progress",mgElapsed:"Elapsed",mgRemain:"Remaining",mgModel:"Model",
    mgFiles:"Files",mgApiCalls:"API Calls",mgThroughput:"Throughput",mgQueue:"File queue",
    mgPending:"Pending",mgActive:"Migrating",mgPlanning:"Planning",mgCompleted:"Completed",mgActivity:"Activity",
    mgFilesPerMin:"files/min",mgLinesProcessed:"lines processed",mgPhase:"Current phase",
    mgWaiting:"Waiting",mgNoFiles:"No files yet",cancel:"Cancel",timeLimit:"Limit: 8 min",
    mgTokens:"Tokens",mgCost:"Est. cost",crossLang:"Cross-Language",verUpg:"Version Upgrade",mgModSys:"Module system",mgLastChg:"Last change",
    rcTitle:"Migration Report",rcGrade:"Grade",rcIter:"Iterations",rcFixed:"Fixes applied",rcTime:"Total time",rcArch:"Architecture",rcRisks:"Risks detected",rcVerified:"Verified",rcPipeline:"Pipeline",
    intTitle:"Integration Report",intPass:"Integration validated",intFail:"Integration issues",
    intVerified:"Verified checks",intIssues:"Issues detected",
    cbTitle:"Codebase Analysis",cbArch:"Architecture",cbPurpose:"Purpose",cbDeps:"Dependencies",cbRisks:"Identified risks",
    intIter:"Integration iteration",intFixing:"Fixing integration",intRecheck:"Re-verifying integration",intTarget:"Target: 95/100",
    audit:"Audit",auditTitle:"Audit Log",auditDesc:"Complete phase timing traceability",
    auditTotal:"Total Time",auditPhase:"Phase",auditDuration:"Duration",auditStart:"Start",auditEnd:"End",
    auditStatus:"Status",auditDetail:"Detail",auditFile:"File",auditExport:"Export JSON",
    auditConfig:"Configuration",auditTimeline:"Timeline",auditSummary:"Time Summary",
    auditCalls:"API Calls",auditAvg:"Average",auditSlowest:"Slowest",auditFastest:"Fastest",
    auditDistrib:"Time Distribution",auditScoreEvol:"Score Evolution",auditFileComp:"Time per File",
    auditPipeline:"Execution Pipeline",auditEfficiency:"Efficiency",auditOverhead:"AI Overhead",
    auditPhDesc:"Phase Description",auditIssuesDelta:"Issues Delta",auditTokenEst:"Est. Tokens",
    auditFixRate:"Fix Rate",auditPhases:"phases completed",auditIter:"iterations",
    rollback:"Rollback — fix worsened result, restoring previous version",
    stall:"Stalled — score not improving, stopping loop",
    pdfExport:"Export PDF",pdfGen:"Generating PDF...",pdfTitle:"Migration Report",
    pdfExecSum:"Executive Summary",pdfConfig:"Configuration",pdfIntReport:"Integration Report",
    pdfAuditTrail:"Audit Trail",pdfRisks:"Risk Analysis",pdfFiles:"Migrated Files",
    pdfGenBy:"Generated by",pdfDate:"Date",pdfScore:"Score",pdfVerdict:"Verdict",
    pdfIssues:"Issues",pdfVerified:"Verified",pdfPhase:"Phase",pdfDuration:"Duration",
    pdfChanges:"Detected Changes",pdfModel:"Model Used",pdfTotalTime:"Total Time",
    pdfApiCalls:"API Calls",pdfConfidential:"CONFIDENTIAL — SII Group Chile",
    dropTitle:"Drop your source code here",orBrowse:"or browse files",supportedLangs:"Supported languages",
    readyCfg:"Configure migration",samples:"Sample Projects",samplesDesc:"Demo projects for testing",
    linesCode:"lines of code",filesSel:"files selected",detectedAs:"detected as",
    pMaps:"Paradigm Maps",pMapsDesc:"Concrete API translations for cross-language migrations",
    pStdlib:"Stdlib Translations",pPatterns:"Code Patterns",pModules:"Module System",pAsync:"Async Model",pTypes:"Type System",
    pMapsNone:"No mapping available for this language pair",pMapsActive:"Active for",pConns:"connections",pIssues:"issues",pBroken:"broken",
    andTitle:"Android Analysis",andArch:"Architecture",andDeprecated:"Deprecated APIs",andCompose:"Compose Migration",andSecurity:"Android Security",andGradle:"Gradle Dependencies",andRefactor:"Refactoring Plan",andModular:"Modularization",andReport:"Pre-Migration Report",andDownload:"Download Report",andBreach:"Detected Breaches",andPlan:"Action Plan",andLibs:"Library Updates",andPattern:"Detected Pattern",andTarget:"Target Pattern",andImpact:"Impact",andEffort:"Effort",andPriority:"Priority",andCritical:"Critical",andMajor:"Major",andMinor:"Minor",andXmlViews:"XML Views",andComposeTarget:"Jetpack Compose",andMvp:"MVP/MVC Legacy",andMvvm:"MVVM + Clean",andAsyncTask:"AsyncTask (deprecated)",andCoroutines:"Coroutines",andKotlinVer:"Kotlin Version",andAndroidApi:"Android API",andMinSdk:"Min SDK",andTargetSdk:"Target SDK",andJetpack:"Jetpack Libraries",andBreachSummary:"Breach Summary",andNoBreaches:"No breaches detected",andGenReport:"Generate Report",andReportReady:"Report ready",andViewReport:"View Report",andExportHtml:"Export HTML"
  },
  pt: {
    sub:"Migração inteligente de código",upload:"Enviar",config:"Configurar",results:"Resultados",
    history:"Histórico",testProj:"Projetos de Teste",testDesc:"Multi-arquivo — selecione um projeto",
    drag:"Arraste arquivos ou clique",files:"arquivo(s)",clean:"Limpar",
    detected:"Auto-detectado",lowConf:"Baixa confiança",auto:"Auto",
    cfgMig:"Configurar Migração",cfg:"Configuração",aiCfg:"Configuração Avançada de IA",
    aiDesc2:"Metodologia Sênior — Prompts nível Staff/Principal Engineer",migP:"Prompt de Migração (6 Fases + 10 Diretivas)",revP:"Prompt de Revisão QA (8 Dimensões + 12 Critérios)",
    sysP:"PROMPT DO SISTEMA (Staff Engineer Methodology)",guide:"DIRETIVAS DE MIGRAÇÃO (10 fases sequenciais)",crit:"CRITÉRIOS DE VALIDAÇÃO (12 dimensões especializadas)",
    vars:"Variáveis:",reset:"Redefinir",type:"Tipo de migração",
    updVer:"Atualizar Versão",chgLang:"Mudar Linguagem",origin:"Origem",dest:"Destino",
    selVer:"Selecionar versão...",selLang:"Selecionar linguagem...",
    model:"Modelo",summary:"Resumo",migrate:"Migrar",done:"Concluído",
    dlAll:"Baixar Tudo",newMig:"Nova Migração",risks:"Riscos",
    filesLbl:"ARQUIVOS",changes:"alterações",orig:"Original",mig:"Migrado",
    validate:"Análise Adicional",static:"Análise Profunda",aiRev:"Revisão QA Sênior",
    staticD:"8 camadas: arquitetura, segurança, async, tipos, performance",aiD:"8 dimensões ponderadas: funcional, sintaxe, idiomática, async, segurança, erros, contratos, docs",
    ok:"Aprovado",obs:"Com observações",rej:"Rejeitado",
    errs:"Erros",warns:"Avisos",good:"Bem feito",score:"Pontuação",
    reviewing:"Claude analisando em profundidade...",noHist:"Sem migrações ainda",
    lines:"linhas",adv:"Avançado",inter:"Intermediário",
    hi:"Alto",med:"Médio",lo:"Baixo",qual:"QUALIDADE",spd:"VELOCIDADE",view:"Ver",
    fixBtn:"Gerar Solução Completa",fixBtnShort:"Gerar Solução",fixing:"Gerando solução com IA...",
    fixPlan:"PLANO DE AÇÃO",fixCode:"CÓDIGO CORRIGIDO",fixCheck:"CHECKLIST DE VERIFICAÇÃO",
    fixTitle:"Solução Gerada por IA",fixApply:"Aplicar Correção",fixDl:"Baixar Corrigido",
    fixClose:"Fechar",fixEmpty:"Sem erros — plano de ação não necessário",
    dimEval:"DIMENSÕES DE AVALIAÇÃO",
    deepLayers:"CAMADAS DE ANÁLISE",deepCrit:"ACHADOS CRÍTICOS",deepImpr:"MELHORIAS SUGERIDAS",
    deepStr:"PONTOS FORTES",deepAnalyzing:"Análise profunda em andamento...",
    deepDesc:"Claude analisa arquitetura, segurança, async, tipos, performance e contrato API",
    revDesc:"Claude avalia funcionalidade, sintaxe, idiomática, segurança e documentação",
    stepReview:"1. Revisar",stepFix:"2. Corrigir",stepApply:"3. Aplicar",
    noIssues:"Sem achados críticos",issuesFound:"achados detectados",
    genSolution:"Quer que Claude gere a solução?",
    pass:"Passa",warn:"Aviso",fail:"Falha",
    ph1:"Migrando código",ph2:"Auto-revisão IA",ph3:"Corrigindo erros",ph4:"Verificação final",
    phClean:"Sem erros",phFixed:"corrigidos",phIter:"iteração",phScore:"pontos",
    pipeDesc:"Migração com revisão e correção automática integrada",
    optDesc:"O código já foi revisado e corrigido. Estas ferramentas são para análise adicional opcional",
    gPhA:"Analisando aplicação",gPhB:"Migrando arquivos",gPhB2:"Consolidando arquivos",gPhB2a:"Auditoria de dependências",gPhB2b:"Corrigindo conexões",gPhC:"Validação de integração",gPhD:"Correção de integração",
    gPhAd:"Entendendo arquitetura, dependências e contratos",gPhBd:"Migração com contexto de arquitetura por arquivo",
    gPhCd:"Verificando que tudo funcione junto",gPhDd:"Corrigindo problemas entre arquivos",
    mgHdr:"Migração em andamento",mgElapsed:"Decorrido",mgRemain:"Restante",mgModel:"Modelo",
    mgFiles:"Arquivos",mgApiCalls:"Chamadas API",mgThroughput:"Rendimento",mgQueue:"Fila de arquivos",
    mgPending:"Pendente",mgActive:"Migrando",mgPlanning:"Planejando",mgCompleted:"Concluído",mgActivity:"Atividade",
    mgFilesPerMin:"arq/min",mgLinesProcessed:"linhas processadas",mgPhase:"Fase atual",
    mgWaiting:"Aguardando",mgNoFiles:"Sem arquivos ainda",cancel:"Cancelar",timeLimit:"Limite: 8 min",
    mgTokens:"Tokens",mgCost:"Custo est.",crossLang:"Cross-Language",verUpg:"Atualização",mgModSys:"Sistema de módulos",mgLastChg:"Última alteração",
    rcTitle:"Relatório de Migração",rcGrade:"Nota",rcIter:"Iterações",rcFixed:"Correções",rcTime:"Tempo total",rcArch:"Arquitetura",rcRisks:"Riscos detectados",rcVerified:"Verificados",rcPipeline:"Pipeline",
    intTitle:"Relatório de Integração",intPass:"Integração validada",intFail:"Problemas de integração",
    intVerified:"Verificações corretas",intIssues:"Problemas detectados",
    cbTitle:"Análise do Codebase",cbArch:"Arquitetura",cbPurpose:"Propósito",cbDeps:"Dependências",cbRisks:"Riscos identificados",
    intIter:"Iteração de integração",intFixing:"Corrigindo integração",intRecheck:"Re-verificando integração",intTarget:"Objetivo: 95/100",
    audit:"Auditoria",auditTitle:"Registro de Auditoria",auditDesc:"Rastreabilidade completa de tempos por fase",
    auditTotal:"Tempo Total",auditPhase:"Fase",auditDuration:"Duração",auditStart:"Início",auditEnd:"Fim",
    auditStatus:"Status",auditDetail:"Detalhe",auditFile:"Arquivo",auditExport:"Exportar JSON",
    auditConfig:"Configuração",auditTimeline:"Linha do Tempo",auditSummary:"Resumo de Tempos",
    auditCalls:"Chamadas API",auditAvg:"Média",auditSlowest:"Mais lento",auditFastest:"Mais rápido",
    auditDistrib:"Distribuição de Tempos",auditScoreEvol:"Evolução do Score",auditFileComp:"Tempo por Arquivo",
    auditPipeline:"Pipeline de Execução",auditEfficiency:"Eficiência",auditOverhead:"Overhead IA",
    auditPhDesc:"Descrição da Fase",auditIssuesDelta:"Delta de Issues",auditTokenEst:"Tokens Est.",
    auditFixRate:"Taxa de Correção",auditPhases:"fases completas",auditIter:"iterações",
    rollback:"Rollback — fix piorou resultado, restaurando versão anterior",
    stall:"Estagnação — score não melhora, parando ciclo",
    pdfExport:"Exportar PDF",pdfGen:"Gerando PDF...",pdfTitle:"Relatório de Migração",
    pdfExecSum:"Resumo Executivo",pdfConfig:"Configuração",pdfIntReport:"Relatório de Integração",
    pdfAuditTrail:"Auditoria de Tempos",pdfRisks:"Análise de Riscos",pdfFiles:"Arquivos Migrados",
    pdfGenBy:"Gerado por",pdfDate:"Data",pdfScore:"Pontuação",pdfVerdict:"Veredito",
    pdfIssues:"Problemas",pdfVerified:"Verificações",pdfPhase:"Fase",pdfDuration:"Duração",
    pdfChanges:"Alterações Detectadas",pdfModel:"Modelo Utilizado",pdfTotalTime:"Tempo Total",
    pdfApiCalls:"Chamadas API",pdfConfidential:"CONFIDENCIAL — SII Group Chile",
    dropTitle:"Solte seu código fonte aqui",orBrowse:"ou procure arquivos",supportedLangs:"Linguagens suportadas",
    readyCfg:"Configurar migração",samples:"Projetos de exemplo",samplesDesc:"Projetos demo para testes",
    linesCode:"linhas de código",filesSel:"arquivos selecionados",detectedAs:"detectado como",
    pMaps:"Mapas de Paradigma",pMapsDesc:"Traduções API concretas para migrações cross-language",
    pStdlib:"Traduções Stdlib",pPatterns:"Padrões de Código",pModules:"Sistema de Módulos",pAsync:"Modelo Async",pTypes:"Sistema de Tipos",
    pMapsNone:"Sem mapeamento disponível para este par de linguagens",pMapsActive:"Ativo para",pConns:"conexões",pIssues:"problemas",pBroken:"quebradas",
    andTitle:"Análise Android",andArch:"Arquitetura",andDeprecated:"APIs Obsoletas",andCompose:"Migração Compose",andSecurity:"Segurança Android",andGradle:"Dependências Gradle",andRefactor:"Plano de Refatoração",andModular:"Modularização",andReport:"Relatório Pré-Migração",andDownload:"Baixar Relatório",andBreach:"Brechas Detectadas",andPlan:"Plano de Ação",andLibs:"Atualização de Bibliotecas",andPattern:"Padrão Detectado",andTarget:"Padrão Alvo",andImpact:"Impacto",andEffort:"Esforço",andPriority:"Prioridade",andCritical:"Crítico",andMajor:"Maior",andMinor:"Menor",andXmlViews:"XML Views",andComposeTarget:"Jetpack Compose",andMvp:"MVP/MVC Legado",andMvvm:"MVVM + Clean",andAsyncTask:"AsyncTask (obsoleto)",andCoroutines:"Coroutines",andKotlinVer:"Versão Kotlin",andAndroidApi:"API Android",andMinSdk:"Min SDK",andTargetSdk:"Target SDK",andJetpack:"Bibliotecas Jetpack",andBreachSummary:"Resumo de Brechas",andNoBreaches:"Sem brechas detectadas",andGenReport:"Gerar Relatório",andReportReady:"Relatório pronto",andViewReport:"Ver Relatório",andExportHtml:"Exportar HTML"
  }
};

var UILANGS = [
  {code:"es",label:"Español",flag:"\ud83c\uddea\ud83c\uddf8"},
  {code:"en",label:"English",flag:"\ud83c\uddec\ud83c\udde7"},
  {code:"pt",label:"Português",flag:"\ud83c\udde7\ud83c\uddf7"}
];

var LANGS = {
  python:{n:"Python",i:"\ud83d\udc0d",v:["2.7","3.6","3.8","3.10","3.12"],x:[".py"],c:"#3776AB"},
  javascript:{n:"JavaScript",i:"\u26a1",v:["ES5","ES6/ES2015","ES2020","ES2024"],x:[".js",".mjs"],c:"#D4A017"},
  typescript:{n:"TypeScript",i:"\ud83d\udd37",v:["3.x","4.x","5.0","5.6"],x:[".ts",".tsx"],c:"#3178C6"},
  java:{n:"Java",i:"\u2615",v:["8","11","17","21"],x:[".java"],c:"#ED8B00"},
  csharp:{n:"C#",i:"\ud83d\udfe3",v:[".NET Framework 4.8",".NET Core 3.1",".NET 6",".NET 8"],x:[".cs"],c:"#512BD4"},
  go:{n:"Go",i:"\ud83d\udc39",v:["1.18","1.20","1.21","1.22"],x:[".go"],c:"#00ADD8"},
  rust:{n:"Rust",i:"\ud83e\udd80",v:["2018","2021","2024"],x:[".rs"],c:"#CE422B"},
  php:{n:"PHP",i:"\ud83d\udc18",v:["7.4","8.0","8.2","8.3"],x:[".php"],c:"#777BB4"},
  ruby:{n:"Ruby",i:"\ud83d\udc8e",v:["2.7","3.0","3.2","3.3"],x:[".rb"],c:"#CC342D"},
  kotlin:{n:"Kotlin",i:"\ud83d\udfe0",v:["1.5","1.6","1.7","1.8","1.9","2.0","2.1"],x:[".kt",".kts"],c:"#7F52FF"}
};

var CROSS = [
  {f:"javascript",t:"typescript",l:"JS → TS"},
  {f:"typescript",t:"javascript",l:"TS → JS"},
  {f:"python",t:"javascript",l:"Py → JS"},
  {f:"javascript",t:"python",l:"JS → Py"},
  {f:"java",t:"csharp",l:"Java → C#"},
  {f:"csharp",t:"java",l:"C# → Java"},
  {f:"java",t:"python",l:"Java → Py"},
  {f:"python",t:"java",l:"Py → Java"},
  {f:"java",t:"kotlin",l:"Java → Kotlin"},
  {f:"kotlin",t:"java",l:"Kotlin → Java"},
  {f:"ruby",t:"python",l:"Ruby → Py"},
  {f:"php",t:"python",l:"PHP → Py"},
  {f:"go",t:"rust",l:"Go → Rust"}
];

// ═══ Cross-language file mapping ═══
var TARGET_EXT={python:".py",javascript:".js",typescript:".ts",java:".java",csharp:".cs",go:".go",rust:".rs",php:".php",ruby:".rb",kotlin:".kt"};
var MODULE_CONVENTIONS=(function(){
  // Built dynamically to prevent artifact parser from detecting example strings as real imports
  var mc={};
  mc.javascript={system:"CommonJS (require/module.exports) or ESM (import/export)",naming:"camelCase files, index.js for barrel exports",imports:"CommonJS: const x = require(path) / ESM: import x (from path)",example:"Use require() for CommonJS or import/export for ESM"};
  mc.typescript={system:"ESM (import/export) with type annotations",naming:"camelCase files, index.ts for barrel exports",imports:"ESM: import { Type } (from path)",example:"Use import/export with type annotations"};
  mc.python={system:"Python modules (import/from...import)",naming:"snake_case files, __init__.py for packages",imports:"Python: from module import Class / import module",example:"Use from...import for specific classes"};
  mc.java={system:"Java packages (import com.pkg.Class)",naming:"PascalCase files matching class names",imports:"import com.package.ClassName;",example:"Use package imports matching directory structure"};
  mc.csharp={system:".NET namespaces (using Namespace)",naming:"PascalCase files matching class names",imports:"using Namespace;",example:"Use using directives for namespace imports"};
  mc.kotlin={system:"Kotlin packages (import pkg.Class) + Android components (Activity, Fragment, ViewModel)",naming:"PascalCase for classes, camelCase for functions/extensions",imports:"Kotlin: import com.package.ClassName / import android.x.y",example:"Use package imports, extension functions, Jetpack libraries"};
  mc.go={system:"Go packages (import path)",naming:"snake_case files, package per directory",imports:"import github.com/user/pkg",example:"Use import with package paths"};
  mc.rust={system:"Rust modules (mod/use)",naming:"snake_case files, mod.rs for modules",imports:"use crate::module::Type;",example:"Use mod declarations and use paths"};
  mc.ruby={system:"Ruby require/require_relative",naming:"snake_case files",imports:"require_relative path_to_module",example:"Use require_relative for local files"};
  mc.php={system:"PHP namespaces + use/require",naming:"PascalCase files matching class",imports:"use App\\Module\\Class;",example:"Use namespace and use declarations"};
  return mc;
})();

// ═══ Cross-language paradigm mappings — 8 bidirectional maps with concrete API translations ═══
var PARADIGM_MAPS = {
  "python→javascript": {
    title: "Python → JavaScript/Node.js",
    stdlib: [
      "print('x') / print(x,end='') → console.log('x') / process.stdout.write(x)",
      "print(x, file=sys.stderr) → console.error(x)",
      "urllib2.urlopen(url) → fetch(url) or axios.get(url)",
      "urllib2.Request(url,data,headers) → fetch(url, {method:'POST',headers,body:JSON.stringify(data)})",
      "requests.get(url) → await fetch(url).then(r=>r.json())",
      "requests.post(url,json=data) → await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})",
      "json.loads(s) → JSON.parse(s)",
      "json.dumps(o) / json.dumps(o,indent=2) → JSON.stringify(o) / JSON.stringify(o,null,2)",
      "ConfigParser → JSON config file, dotenv, or cosmiconfig",
      "os.path.exists(p) → fs.existsSync(p)",
      "os.path.join(a,b) → path.join(a,b)",
      "os.path.basename(p) / os.path.dirname(p) → path.basename(p) / path.dirname(p)",
      "os.path.splitext(f) → [path.basename(f,path.extname(f)),path.extname(f)]",
      "os.makedirs(p,exist_ok=True) → fs.mkdirSync(p,{recursive:true})",
      "os.listdir(p) → fs.readdirSync(p)",
      "os.walk(p) → fs.readdirSync(p,{recursive:true,withFileTypes:true}) (Node 20+)",
      "pathlib.Path(f).read_text() → fs.readFileSync(f,'utf8')",
      "pathlib.Path(f).write_text(s) → fs.writeFileSync(f,s,'utf8')",
      "pathlib.Path(f).exists() → fs.existsSync(f)",
      "pathlib.Path(a) / b → path.join(a,b)",
      "open(f,'r').read() → fs.readFileSync(f,'utf8') or await fs.promises.readFile(f,'utf8')",
      "open(f,'w').write(s) → fs.writeFileSync(f,s) or await fs.promises.writeFile(f,s)",
      "open(f,'rb') → fs.readFileSync(f) (returns Buffer)",
      "time.strftime('%Y-%m-%d') → new Date().toISOString().slice(0,10)",
      "time.time() → Date.now()/1000",
      "time.sleep(n) → await new Promise(r=>setTimeout(r,n*1000))",
      "datetime.now() → new Date()",
      "datetime.now().isoformat() → new Date().toISOString()",
      "datetime.strptime(s,fmt) → new Date(s) or dayjs(s,fmt)",
      "timedelta(days=n) → n*24*60*60*1000 (ms) or dayjs().add(n,'day')",
      "sys.argv → process.argv.slice(2)",
      "sys.exit(code) → process.exit(code)",
      "os.environ['KEY'] / os.environ.get('KEY',def) → process.env.KEY || def",
      "re.match(pat,s) → s.match(new RegExp(pat))",
      "re.search(pat,s) → new RegExp(pat).exec(s)",
      "re.findall(pat,s) → [...s.matchAll(new RegExp(pat,'g'))].map(m=>m[0])",
      "re.sub(pat,repl,s) → s.replace(new RegExp(pat,'g'),repl)",
      "re.compile(pat) → new RegExp(pat,'g')",
      "re.split(pat,s) → s.split(new RegExp(pat))",
      "collections.Counter(items) → items.reduce((m,x)=>(m[x]=(m[x]||0)+1,m),{})",
      "collections.defaultdict(list) → new Proxy({},{get:(t,k)=>(t[k]=t[k]||[],t[k])})",
      "collections.OrderedDict → Map() (preserves insertion order)",
      "collections.deque → array (use push/shift for FIFO, push/pop for LIFO)",
      "collections.namedtuple('P',['x','y']) → class P { constructor(x,y){this.x=x;this.y=y} }",
      "itertools.chain(*lists) → [...list1,...list2,...listN] or [].concat(...lists)",
      "itertools.product(a,b) → a.flatMap(x=>b.map(y=>[x,y]))",
      "itertools.combinations(arr,r) → custom generator or combinatorics lib",
      "itertools.zip_longest(a,b,fill=0) → Array.from({length:Math.max(a.length,b.length)},(_,i)=>[a[i]??0,b[i]??0])",
      "functools.reduce(fn,items,init) → items.reduce(fn,init)",
      "functools.partial(fn,a) → fn.bind(null,a) or (b)=>fn(a,b)",
      "functools.lru_cache → manual Map cache or memoize lib",
      "hashlib.sha256(s.encode()).hexdigest() → crypto.createHash('sha256').update(s).digest('hex')",
      "base64.b64encode(s.encode()).decode() → Buffer.from(s).toString('base64')",
      "base64.b64decode(s) → Buffer.from(s,'base64').toString()",
      "uuid.uuid4() → crypto.randomUUID()",
      "copy.deepcopy(obj) → structuredClone(obj)",
      "copy.copy(obj) → {...obj} (shallow spread)",
      "math.floor/ceil/round → Math.floor/ceil/round",
      "math.sqrt/pow/log → Math.sqrt/pow/log",
      "random.random() → Math.random()",
      "random.randint(a,b) → Math.floor(Math.random()*(b-a+1))+a",
      "random.choice(arr) → arr[Math.floor(Math.random()*arr.length)]",
      "random.shuffle(arr) → arr.sort(()=>Math.random()-0.5) or Fisher-Yates",
      "logging.info/error/debug → console.log/error/debug or winston/pino logger",
      "subprocess.run(cmd) → child_process.execSync(cmd) or execa(cmd)",
      "typing.Optional[T] → T|undefined or T|null",
      "Decimal(x) → decimal.js lib or native arithmetic",
      "string.Template('$name') → template literal"
    ],
    patterns: [
      "class Foo: def __init__(self) → class Foo { constructor() }",
      "self.x → this.x (EVERY instance reference)",
      "def method(self,a,b) → method(a,b) { ... } (drop self)",
      "@staticmethod def fn() → static fn() { }",
      "@classmethod def fn(cls) → static fn() { }",
      "@property def name(self) → get name() { return this._name; }",
      "@name.setter def name(self,v) → set name(v) { this._name=v; }",
      "__str__(self) / __repr__(self) → toString() { }",
      "__len__(self) → get length() { } or custom method",
      "__eq__(self,other) → equals(other) { } (no operator overloading)",
      "__getitem__(self,key) → Proxy with get trap or get(key) method",
      "__contains__(self,item) → has(item) method",
      "__iter__/__next__ → [Symbol.iterator]() { } generator",
      "@dataclass class Foo: x:int; y:str → class Foo { constructor(x,y){this.x=x;this.y=y} }",
      "for k,v in dict.iteritems() → for (const [k,v] of Object.entries(dict))",
      "for k,v in dict.items() → for (const [k,v] of Object.entries(dict))",
      "dict.has_key(k) / k in dict → k in obj / obj.hasOwnProperty(k)",
      "isinstance(x, str) / isinstance(x, basestring) → typeof x === 'string'",
      "isinstance(x, (int,float,long)) → typeof x === 'number'",
      "isinstance(x,list) → Array.isArray(x)",
      "isinstance(x,dict) → typeof x==='object'&&x!==null&&!Array.isArray(x)",
      "isinstance(x,bool) → typeof x === 'boolean'",
      "isinstance(x,tuple) → Array.isArray(x) (Object.freeze for immutability)",
      "list.append(x) → array.push(x)",
      "list.extend(other) → array.push(...other)",
      "list.insert(i,x) → array.splice(i,0,x)",
      "list.pop() / list.pop(i) → array.pop() / array.splice(i,1)[0]",
      "list.remove(x) → array.splice(array.indexOf(x),1)",
      "list.index(x) → array.indexOf(x) (-1 vs ValueError)",
      "list.count(x) → array.filter(i=>i===x).length",
      "list.reverse() → array.reverse() (mutates) or [...arr].reverse()",
      "list(set(items)) → [...new Set(items)]",
      "dict.get(k,default) → obj[k] ?? default",
      "dict.setdefault(k,v) → obj[k] = obj[k] ?? v",
      "dict.update(other) → Object.assign(obj,other) or {...obj,...other}",
      "dict.pop(k,default) → (v=obj[k]??default, delete obj[k], v)",
      "'x' in list → array.includes('x')",
      "'x' in dict → 'x' in obj || obj.hasOwnProperty('x')",
      "[x*2 for x in items] → items.map(x=>x*2)",
      "[x for x in items if x>0] → items.filter(x=>x>0)",
      "[f(x) for x in items if p(x)] → items.filter(p).map(f)",
      "{k:v for k,v in items} → Object.fromEntries(items.map(([k,v])=>[k,v]))",
      "{k:f(v) for k,v in d.items()} → Object.fromEntries(Object.entries(d).map(([k,v])=>[k,f(v)]))",
      "set comprehension {x for x in items} → new Set(items.map(x=>x))",
      "generator (x for x in items) → function*(){for(const x of items)yield x}()",
      "def gen(): yield x → function* gen() { yield x }",
      "yield from iterable → yield* iterable",
      "next(gen) → gen.next().value",
      "try/except Exception as e → try { } catch(e) { }",
      "except (TypeError,ValueError) → catch(e) { if(e instanceof TypeError||e instanceof RangeError) }",
      "with open(f) as fh: → const data=fs.readFileSync(f,'utf8') or try/finally",
      "with contextmanager → try { acquire(); ... } finally { release(); }",
      "raise ValueError('msg') → throw new Error('msg')",
      "raise CustomError(msg) from e → throw new CustomError(msg,{cause:e})",
      "None → null",
      "True / False → true / false",
      "lambda x: x+1 → (x)=>x+1",
      "def fn(a,b=10,*args,**kwargs) → function fn(a,b=10,...args) (kwargs as options obj)",
      "f'Hello {name}' / '%s'%name → `Hello ${name}` (template literal)",
      "f'{val:.2f}' → val.toFixed(2)",
      "f'{val:>10}' → val.toString().padStart(10)",
      "a,b = b,a → [a,b]=[b,a]",
      "a,b,c = tuple_val → const [a,b,c] = array_val",
      "x if cond else y → cond ? x : y",
      "sorted(list,key=lambda x:x.v) → [...list].sort((a,b)=>a.v-b.v)",
      "sorted(list,reverse=True) → [...list].sort((a,b)=>b-a)",
      "dict.keys()/values()/items() → Object.keys/values/entries(obj)",
      "enumerate(items) → items.map((item,i)=>[i,item]) or forEach((item,i)=>{})",
      "zip(a,b) → a.map((x,i)=>[x,b[i]])",
      "any(cond for x in items) → items.some(x=>cond)",
      "all(cond for x in items) → items.every(x=>cond)",
      "sum(items) → items.reduce((s,x)=>s+x,0)",
      "min(items)/max(items) → Math.min(...items)/Math.max(...items)",
      "abs(x) → Math.abs(x)",
      "round(x,n) → Number(x.toFixed(n))",
      "divmod(a,b) → [Math.floor(a/b),a%b]",
      "int(s,base) → parseInt(s,base)",
      "str.startswith/endswith → str.startsWith/endsWith",
      "str.strip()/lstrip()/rstrip() → str.trim()/trimStart()/trimEnd()",
      "str.split(sep,maxsplit) → str.split(sep) (different maxsplit semantics!)",
      "'sep'.join(list) → array.join('sep')",
      "str.replace(old,new) → str.replaceAll(old,new) (ES2021+)",
      "str.upper()/lower() → str.toUpperCase()/toLowerCase()",
      "str.isdigit()/isalpha() → /^\\d+$/.test(str) / /^[a-zA-Z]+$/.test(str)",
      "str.zfill(n) → str.padStart(n,'0')",
      "chr(n)/ord(c) → String.fromCharCode(n)/c.charCodeAt(0)",
      "map(fn,items) → items.map(fn)",
      "filter(fn,items) → items.filter(fn)",
      "len(x) → x.length",
      "range(n) → Array.from({length:n},(_,i)=>i)",
      "range(a,b) → Array.from({length:b-a},(_,i)=>i+a)",
      "type(x).__name__ → typeof x or x.constructor.name",
      "ABC/@abstractmethod → throw new Error('Abstract') in base",
      "super().__init__() → super()",
      "multiple inheritance class C(A,B) → mixin pattern or single extends",
      "enum.Enum → Object.freeze({A:'A',B:'B'}) or TS enum"
    ],
    modules: [
      "from module import Class → import { Class } from {./module.js}",
      "from module import * → import * as module from {./module.js}",
      "import module → import module from {./module.js} (default)",
      "__name__=='__main__' → top-level await in ESM or if(require.main===module)",
      "__init__.py barrel → index.js with re-exports: export { X } from {./x.js}",
      "from .sibling import X → import { X } from {./sibling.js}",
      "from package.sub import X → import { X } from {./sub/index.js}",
      "requirements.txt / pyproject.toml → package.json dependencies",
      "pip install pkg → npm install pkg"
    ],
    async: [
      "urllib2.urlopen (sync) → await fetch() (async)",
      "open().read() (sync I/O) → await fs.promises.readFile() (async)",
      "time.sleep(n) (blocking) → await new Promise(r=>setTimeout(r,n*1000))",
      "threading.Thread(target=fn) → Promise or Worker thread",
      "multiprocessing.Pool → Promise.all() or worker_threads pool",
      "asyncio.run(main()) → top-level await or main().catch(console.error)",
      "async def fn(): await x → async function fn() { await x }",
      "asyncio.gather(*coros) → await Promise.all([p1,p2])",
      "asyncio.create_task(coro) → const p = asyncFn() (auto-starts)",
      "asyncio.Queue → custom async queue or p-queue lib",
      "async for item in aiter → for await (const item of asyncIter)"
    ],
    versionNotes: [
      "Target ES5: No arrow functions (use function(){}), no template literals (use +), no const/let (use var), no class (use prototype), no destructuring",
      "Target ES6/ES2015: Use const/let, arrow functions, template literals, classes, destructuring, default params, for...of, Map/Set, Promise",
      "Target ES2020: Use optional chaining (?.), nullish coalescing (??), BigInt, Promise.allSettled, globalThis, dynamic import()",
      "Target ES2024: Use Array.groupBy, Promise.withResolvers, Set operations, RegExp v flag, well-formed Unicode strings"
    ]
  },

  "javascript→python": {
    title: "JavaScript/Node.js → Python",
    stdlib: [
      "console.log(x) → print(x)",
      "console.error(x) → print(x, file=sys.stderr) or logging.error(x)",
      "console.warn(x) → logging.warning(x)",
      "console.table(data) → print(tabulate(data)) or pprint(data)",
      "fetch(url) → requests.get(url) (sync) or aiohttp (async) or urllib.request.urlopen(url)",
      "fetch(url,{method:'POST',body}) → requests.post(url,json=body)",
      "fetch(url,{headers}) → requests.get(url,headers=headers)",
      "response.json() → response.json() (requests) or json.loads(response.read())",
      "response.text() → response.text (requests) or response.read().decode()",
      "response.ok → response.ok (requests) or response.status == 200",
      "JSON.parse(s) → json.loads(s)",
      "JSON.stringify(obj) → json.dumps(obj)",
      "JSON.stringify(obj,null,2) → json.dumps(obj,indent=2)",
      "fs.readFileSync(f,'utf8') → Path(f).read_text() (pathlib) or open(f).read()",
      "fs.writeFileSync(f,s) → Path(f).write_text(s) or open(f,'w').write(s)",
      "fs.existsSync(p) → Path(p).exists() or os.path.exists(p)",
      "fs.mkdirSync(p,{recursive:true}) → Path(p).mkdir(parents=True,exist_ok=True)",
      "fs.readdirSync(p) → os.listdir(p) or list(Path(p).iterdir())",
      "fs.unlinkSync(f) → os.remove(f) or Path(f).unlink()",
      "fs.statSync(f).size → os.path.getsize(f) or Path(f).stat().st_size",
      "fs.promises.readFile(f) → async: await aiofiles.open(f) or sync: Path(f).read_text()",
      "path.join(a,b) → os.path.join(a,b) or Path(a)/b",
      "path.resolve(p) → os.path.abspath(p) or Path(p).resolve()",
      "path.basename(p) → os.path.basename(p) or Path(p).name",
      "path.dirname(p) → os.path.dirname(p) or Path(p).parent",
      "path.extname(p) → os.path.splitext(p)[1] or Path(p).suffix",
      "new Date() → datetime.now()",
      "new Date().toISOString() → datetime.now(timezone.utc).isoformat()",
      "Date.now() → int(time.time()*1000)",
      "new Date(s) → datetime.fromisoformat(s) (3.7+) or dateutil.parser.parse(s)",
      "setTimeout(fn,ms) → asyncio.sleep(ms/1000) or time.sleep(ms/1000)",
      "setInterval(fn,ms) → while loop with asyncio.sleep or threading.Timer",
      "clearTimeout/clearInterval → task.cancel() (asyncio) or timer.cancel()",
      "process.env.KEY → os.environ.get('KEY') or os.environ['KEY']",
      "process.argv.slice(2) → sys.argv[1:]",
      "process.cwd() → os.getcwd() or Path.cwd()",
      "process.exit(code) → sys.exit(code)",
      "Math.floor/ceil/round(x) → math.floor/ceil/round(x) or int(x)//1",
      "Math.random() → random.random()",
      "Math.max(...arr) / Math.min(...arr) → max(arr) / min(arr)",
      "Math.abs/sqrt/pow/log → abs/math.sqrt/math.pow/math.log (abs is builtin)",
      "x.length → len(x)",
      "String(x) → str(x)",
      "Number(x) → int(x) or float(x)",
      "parseInt(x,10) → int(x)",
      "parseFloat(x) → float(x)",
      "isNaN(x) → math.isnan(x)",
      "isFinite(x) → math.isfinite(x)",
      "crypto.createHash('sha256').update(s).digest('hex') → hashlib.sha256(s.encode()).hexdigest()",
      "crypto.randomUUID() → str(uuid.uuid4())",
      "Buffer.from(s,'base64') → base64.b64decode(s)",
      "Buffer.from(s).toString('base64') → base64.b64encode(s.encode()).decode()",
      "structuredClone(obj) → copy.deepcopy(obj)",
      "{...obj} (spread) → copy.copy(obj) or {**obj}",
      "new RegExp(pat,'g') → re.compile(pat)",
      "str.match(re) → re.match(pat,s) or re.search(pat,s)",
      "str.matchAll(re) → re.finditer(pat,s)",
      "str.replace(re,repl) → re.sub(pat,repl,s)",
      "str.split(re) → re.split(pat,s)",
      "new Map() → dict() (or OrderedDict for guaranteed order in 3.6)",
      "new Set() → set()",
      "new WeakMap() / new WeakRef(obj) → weakref.WeakValueDictionary() / weakref.ref(obj)",
      "child_process.execSync(cmd) → subprocess.run(cmd,shell=True,capture_output=True)",
      "EventEmitter → custom pub/sub or signals library"
    ],
    patterns: [
      "class Foo { constructor(a,b) { this.a=a } } → class Foo: def __init__(self,a,b): self.a=a",
      "this.x → self.x (EVERY instance reference)",
      "method(a,b) { } → def method(self,a,b): (add self as first param)",
      "static fn() { } → @staticmethod def fn():",
      "get name() { } → @property def name(self):",
      "set name(v) { } → @name.setter def name(self,v):",
      "toString() { } → def __str__(self):",
      "equals(other) → def __eq__(self,other):",
      "[Symbol.iterator]() → def __iter__(self): / def __next__(self):",
      "class Foo extends Bar → class Foo(Bar):",
      "#privateField → self._private_field (convention)",
      "class { static #count } → class Foo: _count = 0 (class variable)",
      "for (const [k,v] of Object.entries(obj)) → for k,v in obj.items():",
      "for (const item of array) → for item in array:",
      "for (let i=0;i<arr.length;i++) → for i in range(len(arr)):",
      "arr.forEach((item,i)=>{}) → for i,item in enumerate(arr):",
      "while (cond) { } → while cond:",
      "do { } while(cond) → while True: ... if not cond: break",
      "typeof x==='string' → isinstance(x,str)",
      "typeof x==='number' → isinstance(x,(int,float))",
      "typeof x==='boolean' → isinstance(x,bool)",
      "typeof x==='undefined' → x is None (or check with hasattr)",
      "Array.isArray(x) → isinstance(x,list)",
      "x instanceof Foo → isinstance(x,Foo)",
      "arr.push(x) → arr.append(x)",
      "arr.push(...other) → arr.extend(other)",
      "arr.pop() → arr.pop()",
      "arr.shift() → arr.pop(0) or collections.deque.popleft()",
      "arr.unshift(x) → arr.insert(0,x)",
      "arr.splice(i,1) → arr.pop(i) or del arr[i]",
      "arr.splice(i,0,x) → arr.insert(i,x)",
      "arr.slice(a,b) → arr[a:b]",
      "arr.concat(other) → arr + other or [*arr,*other]",
      "arr.includes(x) → x in arr",
      "arr.indexOf(x) → arr.index(x) (wrap in try for -1 behavior)",
      "arr.find(x=>cond) → next((x for x in arr if cond),None)",
      "arr.findIndex(x=>cond) → next((i for i,x in enumerate(arr) if cond),-1)",
      "arr.flat(depth) → [item for sub in arr for item in (sub if isinstance(sub,list) else [sub])]",
      "arr.flatMap(fn) → [y for x in arr for y in fn(x)]",
      "obj[k] ?? default → obj.get(k,default)",
      "Object.assign(obj,other) → obj.update(other) or {**obj,**other}",
      "Object.keys(obj) → list(obj.keys())",
      "Object.values(obj) → list(obj.values())",
      "Object.entries(obj) → obj.items()",
      "Object.fromEntries(arr) → dict(arr)",
      "Object.freeze(obj) → types.MappingProxyType(obj) or @dataclass(frozen=True)",
      "{...obj,key:val} → {**obj,'key':val}",
      "[...arr1,...arr2] → [*arr1,*arr2]",
      "arr.map(x=>x*2) → [x*2 for x in arr]",
      "arr.filter(x=>x>0) → [x for x in arr if x>0]",
      "arr.some(x=>cond) → any(cond for x in arr)",
      "arr.every(x=>cond) → all(cond for x in arr)",
      "arr.reduce((s,x)=>s+x,0) → sum(arr) or functools.reduce()",
      "[...arr].sort((a,b)=>a.v-b.v) → sorted(arr,key=lambda x:x.v)",
      "[...new Set(arr)] → list(set(arr))",
      "arr.join(sep) → sep.join(arr)",
      "str.startsWith(p) / str.endsWith(s) → str.startswith(p) / str.endswith(s)",
      "str.trim()/trimStart()/trimEnd() → str.strip()/lstrip()/rstrip()",
      "str.padStart(n,c) / str.padEnd(n,c) → str.rjust(n,c) / str.ljust(n,c)",
      "str.repeat(n) → str * n",
      "str.toUpperCase()/toLowerCase() → str.upper()/str.lower()",
      "str.replaceAll(old,new) → str.replace(old,new) (Python replace is global)",
      "str.charAt(i) / str[i] → str[i]",
      "str.charCodeAt(i) → ord(str[i])",
      "String.fromCharCode(n) → chr(n)",
      "try { } catch(e) { } → try: ... except Exception as e: ...",
      "catch(e) { if(e instanceof TypeError) } → except TypeError as e:",
      "throw new Error('msg') → raise ValueError('msg') or raise RuntimeError('msg')",
      "throw new CustomError(msg,{cause:e}) → raise CustomError(msg) from e",
      "null / undefined → None",
      "true / false → True / False",
      "(x)=>x+1 → lambda x: x+1",
      "function fn(a,b=10,...args) → def fn(a,b=10,*args):",
      "fn({opt1,opt2}) (options obj) → def fn(**kwargs): or def fn(opt1=None,opt2=None):",
      "`Hello ${name}` → f'Hello {name}'",
      "cond ? x : y → x if cond else y",
      "x?.y?.z → getattr(getattr(x,'y',None),'z',None) or try/except",
      "x ?? default → x if x is not None else default",
      "const {a,b}=obj → a,b = obj['a'],obj['b']",
      "const [a,b]=arr → a,b = arr",
      "const [first,...rest]=arr → first,*rest = arr",
      "switch(x) { case 'a': ... } → match x: case 'a': ... (3.10+) or if/elif",
      "function* gen() { yield x } → def gen(): yield x",
      "yield* iterable → yield from iterable",
      "for await (const x of iter) → async for x in iter:",
      "new Proxy(target,handler) → __getattr__/__setattr__/__getitem__ dunder methods",
      "Symbol('desc') → string constant (no direct equivalent)",
      "Promise.resolve(val) → asyncio.coroutine returning val or immediate return",
      "async () => { } (IIFE) → asyncio.run(async_main())"
    ],
    modules: [
      "import { X } from {./module.js} → from module import X",
      "import * as mod from {./module.js} → import module",
      "import mod from {./module.js} (default) → from module import default_export",
      "export default X → X at module level (use __all__ to restrict)",
      "export { X,Y } → __all__ = ['X','Y']",
      "export class Foo {} → class Foo: (public by default)",
      "index.js barrel → __init__.py with from .submodule import X",
      "package.json dependencies → requirements.txt or pyproject.toml",
      "npm install pkg → pip install pkg",
      "dynamic import({mod}) → importlib.import_module({mod})"
    ],
    async: [
      "async function fn() → async def fn(): (requires asyncio)",
      "await fetch(url) → async: await aiohttp.ClientSession().get(url) or sync: requests.get(url)",
      "await fs.promises.readFile(f) → async: await aiofiles.open(f) or sync: Path(f).read_text()",
      "Promise.all([p1,p2]) → await asyncio.gather(p1,p2)",
      "Promise.race([p1,p2]) → await asyncio.wait(tasks,return_when=FIRST_COMPLETED)",
      "Promise.allSettled(promises) → results=await asyncio.gather(*tasks,return_exceptions=True)",
      "new Promise((resolve,reject)=>{}) → loop.create_future() or asyncio.Future()",
      "setTimeout(fn,ms) → await asyncio.sleep(ms/1000)",
      "Worker threads → multiprocessing.Process or concurrent.futures.ProcessPoolExecutor",
      "AbortController/signal → asyncio.Task.cancel() or threading.Event",
      "event.on('data',cb) → asyncio.Queue or callback pattern",
      "setImmediate(fn) → await asyncio.sleep(0) (yield control)"
    ],
    versionNotes: [
      "Target Python 2.7: print stmt not fn, basestring not str, .iteritems() not .items(), urllib2, ConfigParser, no f-strings, no type hints",
      "Target Python 3.6: f-strings, type hints, async/await, pathlib, no walrus operator",
      "Target Python 3.8: Walrus operator (:=), positional-only params (/), f-string debugging (f'{x=}')",
      "Target Python 3.10: match/case (structural pattern matching), union types X|Y, ParamSpec",
      "Target Python 3.12: Type parameter syntax (def fn[T](x:T)), f-string any expression, improved error messages"
    ]
  },

  "java\u2192csharp": {
    title: "Java \u2192 C#/.NET",
    stdlib: [
      "System.out.println(x) \u2192 Console.WriteLine(x)",
      "String.format(\"%s: %d\",a,b) \u2192 $\"{a}: {b}\" (interpolation)",
      "new SimpleDateFormat(\"yyyy-MM-dd\") \u2192 DateTime.Now.ToString(\"yyyy-MM-dd\")",
      "System.currentTimeMillis() \u2192 DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()",
      "new Date() \u2192 DateTime.Now or DateTime.UtcNow",
      "Thread.sleep(ms) \u2192 await Task.Delay(ms) (async) or Thread.Sleep(ms)",
      "Integer.parseInt(s) \u2192 int.Parse(s) or int.TryParse(s,out var n)",
      "Double.parseDouble(s) \u2192 double.Parse(s)",
      "System.getenv(\"KEY\") \u2192 Environment.GetEnvironmentVariable(\"KEY\")",
      "Files.readString(Path.of(f)) \u2192 File.ReadAllText(f)",
      "Files.writeString(Path.of(f),s) \u2192 File.WriteAllText(f,s)",
      "Files.exists(Path.of(f)) \u2192 File.Exists(f)",
      "Paths.get(a,b) \u2192 Path.Combine(a,b)",
      "UUID.randomUUID() \u2192 Guid.NewGuid()",
      "Math.max/min/abs \u2192 Math.Max/Min/Abs (PascalCase)",
      "new ObjectMapper().readValue(s,T.class) \u2192 JsonSerializer.Deserialize<T>(s)",
      "new ObjectMapper().writeValueAsString(obj) \u2192 JsonSerializer.Serialize(obj)",
      "list.stream().filter(p).collect(toList()) \u2192 list.Where(p).ToList() (LINQ)",
      "new BufferedReader(new FileReader(f)) \u2192 File.ReadLines(f) or StreamReader",
      "System.err.println(x) \u2192 Console.Error.WriteLine(x)",
      "Arrays.asList(a,b,c) \u2192 new List<T>{a,b,c}",
      "Collections.unmodifiableList(list) \u2192 list.AsReadOnly()",
      "Pattern.compile(regex).matcher(s) \u2192 Regex.Match(s,pattern)"
    ],
    patterns: [
      "implements Interface \u2192 : IInterface (C# prefix I convention)",
      "extends Base \u2192 : Base (single colon for both)",
      "final field \u2192 readonly field",
      "final class \u2192 sealed class",
      "private String name + getName()/setName() \u2192 public string Name { get; set; } (auto-property)",
      "ArrayList<T> / List<T> \u2192 List<T> (System.Collections.Generic)",
      "HashMap<K,V> \u2192 Dictionary<K,V>",
      "HashSet<T> \u2192 HashSet<T>",
      "TreeMap<K,V> \u2192 SortedDictionary<K,V>",
      "Optional<T> \u2192 T? (nullable) or Nullable<T>",
      "opt.isPresent() \u2192 x != null / x is not null",
      "opt.orElse(def) \u2192 x ?? def (null coalescing)",
      "stream.filter(x->cond) \u2192 list.Where(x=>cond) (LINQ)",
      "stream.map(x->fn(x)) \u2192 list.Select(x=>fn(x)) (LINQ)",
      "stream.collect(Collectors.toList()) \u2192 .ToList()",
      "stream.forEach(x->{}) \u2192 foreach(var x in list) or list.ForEach()",
      "stream.reduce(id,acc) \u2192 list.Aggregate(id,(a,x)=>...)",
      "stream.anyMatch(pred) \u2192 list.Any(pred) (LINQ)",
      "stream.allMatch(pred) \u2192 list.All(pred) (LINQ)",
      "stream.sorted(Comparator) \u2192 list.OrderBy(x=>x.Prop) (LINQ)",
      "Collections.sort(list,comp) \u2192 list.Sort(comp) or list.OrderBy()",
      "new Comparator<T>(){compare(a,b){}} \u2192 (a,b)=>a.CompareTo(b)",
      "for (var entry : map.entrySet()) \u2192 foreach (var (key,val) in dict)",
      "@Override \u2192 override keyword",
      "@Deprecated \u2192 [Obsolete(\"message\")]",
      "instanceof \u2192 is pattern: if (x is Type t) { use t }",
      "try-with-resources \u2192 using statement: using var x = new R()",
      "throw new IllegalArgumentException \u2192 throw new ArgumentException",
      "catch(IOException|SQLException e) \u2192 catch(Exception e) when (e is IOException or SqlException)"
    ],
    modules: [
      "package com.app.service \u2192 namespace App.Service",
      "import java.util.List \u2192 using System.Collections.Generic",
      "import static \u2192 using static ClassName",
      "Maven/Gradle dependency \u2192 NuGet package reference"
    ],
    async: [
      "CompletableFuture<T> \u2192 Task<T>",
      "future.thenApply(fn) \u2192 await task; fn(result) or task.ContinueWith()",
      "CompletableFuture.allOf(futures) \u2192 Task.WhenAll(tasks)",
      "CompletableFuture.supplyAsync(()->val) \u2192 Task.Run(()=>val)",
      "ExecutorService \u2192 Task.Run or ThreadPool",
      "synchronized block \u2192 lock(obj) { } or SemaphoreSlim"
    ],
    versionNotes: [
      "Target .NET 6: Minimal API, top-level statements, file-scoped namespaces, global usings, record structs",
      "Target .NET 8: Primary constructors, collection expressions, default interface methods, required members, raw string literals",
      "Target .NET Framework 4.8: Full System.Web, ConfigurationManager, WCF, classic ASP.NET MVC",
      "Target .NET Core 3.1: No System.Web (use ASP.NET Core), IConfiguration instead of ConfigurationManager, dependency injection built-in"
    ]
  },

  "csharp\u2192java": {
    title: "C#/.NET \u2192 Java",
    stdlib: [
      "Console.WriteLine(x) \u2192 System.out.println(x)",
      "$\"{a}: {b}\" (interpolation) \u2192 String.format(\"%s: %s\",a,b)",
      "DateTime.Now.ToString(fmt) \u2192 LocalDateTime.now().format(DateTimeFormatter.ofPattern(fmt))",
      "DateTimeOffset.UtcNow \u2192 Instant.now() (java.time)",
      "Thread.Sleep(ms) \u2192 Thread.sleep(ms)",
      "int.Parse(s) \u2192 Integer.parseInt(s)",
      "int.TryParse(s,out var n) \u2192 try{Integer.parseInt(s)}catch(NumberFormatException e){}",
      "File.ReadAllText(f) \u2192 Files.readString(Path.of(f)) (Java 11+)",
      "File.WriteAllText(f,s) \u2192 Files.writeString(Path.of(f),s)",
      "File.Exists(f) \u2192 Files.exists(Path.of(f))",
      "Path.Combine(a,b) \u2192 Paths.get(a,b).toString()",
      "Guid.NewGuid() \u2192 UUID.randomUUID()",
      "Environment.GetEnvironmentVariable(k) \u2192 System.getenv(k)",
      "JsonSerializer.Deserialize<T>(s) \u2192 new ObjectMapper().readValue(s,T.class)",
      "JsonSerializer.Serialize(obj) \u2192 new ObjectMapper().writeValueAsString(obj)",
      "list.Where(p).ToList() \u2192 list.stream().filter(p).collect(Collectors.toList())",
      "File.ReadLines(f) \u2192 Files.readAllLines(Path.of(f))",
      "Console.Error.WriteLine(x) \u2192 System.err.println(x)",
      "new List<T>{a,b,c} \u2192 List.of(a,b,c) (Java 9+)",
      "list.AsReadOnly() \u2192 Collections.unmodifiableList(list)",
      "Regex.Match(s,pat) \u2192 Pattern.compile(pat).matcher(s)"
    ],
    patterns: [
      ": IInterface \u2192 implements Interface (drop I prefix)",
      ": Base \u2192 extends Base",
      "sealed class \u2192 final class",
      "readonly field \u2192 final field",
      "public string Name {get;set;} \u2192 private String name + getName()/setName()",
      "auto-property {get;} \u2192 final field + getter",
      "List<T> (System.Collections) \u2192 ArrayList<T> or List<T> (java.util)",
      "Dictionary<K,V> \u2192 HashMap<K,V> or Map<K,V>",
      "SortedDictionary<K,V> \u2192 TreeMap<K,V>",
      "T? (nullable) \u2192 Optional<T> (Java 8+)",
      "x ?? default \u2192 Optional.ofNullable(x).orElse(default)",
      "x?.Property \u2192 Optional.ofNullable(x).map(o->o.getProperty())",
      "list.Where(x=>cond) \u2192 list.stream().filter(x->cond)",
      "list.Select(x=>fn(x)) \u2192 list.stream().map(x->fn(x))",
      "list.ToList() \u2192 .collect(Collectors.toList())",
      "list.Any(pred) \u2192 list.stream().anyMatch(pred)",
      "list.All(pred) \u2192 list.stream().allMatch(pred)",
      "list.OrderBy(x=>x.P) \u2192 list.stream().sorted(Comparator.comparing(x->x.getP()))",
      "list.Aggregate(init,(a,x)=>...) \u2192 list.stream().reduce(init,(a,x)->...)",
      "foreach(var x in list) \u2192 for(var x : list) (Java 10+ var)",
      "foreach(var (k,v) in dict) \u2192 for(var e:map.entrySet()){var k=e.getKey();var v=e.getValue();}",
      "is Type t (pattern) \u2192 instanceof Type t (Java 16+) or instanceof + cast",
      "using var x = new R() \u2192 try(var x = new R()) { } (try-with-resources)",
      "throw new ArgumentException \u2192 throw new IllegalArgumentException",
      "throw new ArgumentNullException \u2192 throw new NullPointerException",
      "catch when (condition) \u2192 catch then if(condition)",
      "record Foo(int X) \u2192 record Foo(int x) {} (Java 16+)",
      "[Obsolete] \u2192 @Deprecated",
      "delegate/event \u2192 listener interface + callback pattern",
      "LINQ to Objects \u2192 Java Stream API"
    ],
    modules: [
      "namespace App.Service \u2192 package com.app.service",
      "using System.Collections.Generic \u2192 import java.util.*",
      "using static \u2192 import static pkg.ClassName.*",
      "NuGet package \u2192 Maven/Gradle dependency"
    ],
    async: [
      "async Task<T> Method() \u2192 CompletableFuture<T> method()",
      "await task \u2192 future.join() (blocking) or .thenApply() (chained)",
      "Task.WhenAll(tasks) \u2192 CompletableFuture.allOf(futures)",
      "Task.Run(()=>val) \u2192 CompletableFuture.supplyAsync(()->val)",
      "lock(obj){} \u2192 synchronized(obj){} or ReentrantLock",
      "CancellationToken \u2192 volatile boolean flag or Future.cancel()"
    ],
    versionNotes: [
      "Target Java 8: Streams, lambdas, Optional, CompletableFuture, no var, no records, no switch expressions",
      "Target Java 11: var keyword, HttpClient, String methods (isBlank, strip, repeat), Files.readString",
      "Target Java 17: Records, sealed classes, pattern matching instanceof, text blocks, switch expressions",
      "Target Java 21: Virtual threads, record patterns, sequenced collections, string templates (preview)"
    ]
  },

  "java\u2192python": {
    title: "Java \u2192 Python",
    stdlib: [
      "System.out.println(x) \u2192 print(x)",
      "String.format(\"%s: %d\",a,b) \u2192 f'{a}: {b}'",
      "Integer.parseInt(s) \u2192 int(s)",
      "Double.parseDouble(s) \u2192 float(s)",
      "new SimpleDateFormat(fmt).format(date) \u2192 datetime.now().strftime(fmt)",
      "LocalDateTime.now() \u2192 datetime.now()",
      "System.currentTimeMillis() \u2192 int(time.time()*1000)",
      "Thread.sleep(ms) \u2192 time.sleep(ms/1000)",
      "System.getenv(\"KEY\") \u2192 os.environ.get('KEY')",
      "Files.readString(Path.of(f)) \u2192 Path(f).read_text() (from pathlib)",
      "Files.writeString(Path.of(f),s) \u2192 Path(f).write_text(s)",
      "Files.exists(Path.of(f)) \u2192 Path(f).exists()",
      "Paths.get(a,b) \u2192 Path(a)/b or os.path.join(a,b)",
      "UUID.randomUUID() \u2192 uuid.uuid4()",
      "Math.max/min/abs \u2192 max()/min()/abs() (builtins)",
      "Collections.sort(list) \u2192 list.sort() or sorted(list)",
      "json via Jackson/Gson \u2192 json.loads(s) / json.dumps(obj)",
      "Jackson ObjectMapper \u2192 json module (json.loads/json.dumps)",
      "Arrays.asList(a,b) \u2192 [a,b] (literal list)",
      "Collections.unmodifiableList(l) \u2192 tuple(l) (immutable)",
      "list.stream().filter(p).map(f).collect(toList()) \u2192 [f(x) for x in list if p(x)]",
      "new HashMap<>() \u2192 dict()",
      "new ArrayList<>() \u2192 list()",
      "new HashSet<>() \u2192 set()",
      "StringBuilder \u2192 list.append()+str.join() or io.StringIO",
      "Pattern.compile(re).matcher(s).find() \u2192 re.search(re,s)"
    ],
    patterns: [
      "public class Foo { private int x; Foo(int x){this.x=x;} } \u2192 class Foo: def __init__(self,x): self.x=x",
      "public class w/ getters/setters \u2192 @dataclass class Foo: x:int (3.7+)",
      "record Foo(int x,String y) \u2192 @dataclass(frozen=True) class Foo: x:int; y:str",
      "this.x \u2192 self.x",
      "getX()/setX(v) \u2192 @property x / @x.setter or direct self.x",
      "private/protected/public \u2192 _ prefix convention (no enforcement)",
      "final \u2192 UPPER_CASE convention for constants",
      "static method \u2192 @staticmethod or @classmethod",
      "interface IFoo { } \u2192 class Foo(ABC): @abstractmethod",
      "implements Interface \u2192 class Foo(Interface): (multiple inheritance)",
      "extends Base \u2192 class Foo(Base):",
      "ArrayList<T>/List<T> \u2192 list (optionally list[T] hints)",
      "HashMap<K,V>/Map<K,V> \u2192 dict (optionally dict[K,V])",
      "HashSet<T> \u2192 set",
      "Optional<T> \u2192 None check or typing.Optional[T]",
      "opt.orElse(def) \u2192 x if x is not None else def",
      "stream.filter(p).map(f).collect(toList()) \u2192 [f(x) for x in items if p(x)]",
      "stream.forEach(x->{}) \u2192 for x in items: ...",
      "stream.anyMatch(pred) \u2192 any(pred(x) for x in items)",
      "stream.allMatch(pred) \u2192 all(pred(x) for x in items)",
      "for(var entry:map.entrySet()) \u2192 for k,v in d.items():",
      "for(int i=0;i<n;i++) \u2192 for i in range(n):",
      "instanceof Type \u2192 isinstance(x,Type)",
      "switch/case \u2192 match/case (3.10+) or if/elif",
      "try-with-resources \u2192 with statement",
      "try/catch/finally \u2192 try/except/finally",
      "throw new Exception(msg) \u2192 raise Exception(msg)",
      "null \u2192 None",
      "lambda x -> x+1 \u2192 lambda x: x+1",
      "enum Direction{N,S} \u2192 class Direction(Enum): N='N'; S='S'"
    ],
    modules: [
      "package com.app.service \u2192 directory structure app/service/",
      "import java.util.List \u2192 no import needed (list is builtin)",
      "import com.app.model.User \u2192 from app.model import User",
      "Maven/Gradle \u2192 pip requirements.txt or pyproject.toml"
    ],
    async: [
      "CompletableFuture<T> \u2192 async def fn() -> T: (asyncio)",
      "future.thenApply(fn) \u2192 result = await coro; fn(result)",
      "CompletableFuture.allOf(futures) \u2192 await asyncio.gather(*coros)",
      "ExecutorService \u2192 concurrent.futures.ThreadPoolExecutor",
      "synchronized \u2192 threading.Lock() or asyncio.Lock()"
    ],
    versionNotes: [
      "Target Python 3.6: f-strings, type hints (PEP 484), async/await, pathlib, dataclasses (3.7)",
      "Target Python 3.8: Walrus operator (:=), positional-only params, TypedDict, f'{x=}' debug",
      "Target Python 3.10: match/case, union X|Y syntax, ParamSpec, structural pattern matching",
      "Target Python 3.12: Type parameter syntax class Foo[T]:, f-string improvements, @override decorator"
    ]
  },

  "python\u2192java": {
    title: "Python \u2192 Java",
    stdlib: [
      "print(x) \u2192 System.out.println(x)",
      "f'{a}: {b}' \u2192 String.format(\"%s: %s\",a,b)",
      "int(s) \u2192 Integer.parseInt(s)",
      "float(s) \u2192 Double.parseDouble(s)",
      "str(x) \u2192 String.valueOf(x)",
      "len(x) \u2192 x.size() (collections) or x.length() (strings) or x.length (arrays)",
      "datetime.now().strftime(fmt) \u2192 LocalDateTime.now().format(DateTimeFormatter.ofPattern(fmt))",
      "time.sleep(n) \u2192 Thread.sleep((long)(n*1000))",
      "os.environ.get('KEY') \u2192 System.getenv(\"KEY\")",
      "Path(f).read_text() \u2192 Files.readString(Path.of(f)) (Java 11+)",
      "Path(f).write_text(s) \u2192 Files.writeString(Path.of(f),s)",
      "Path(f).exists() \u2192 Files.exists(Path.of(f))",
      "os.path.join(a,b) \u2192 Paths.get(a,b).toString()",
      "uuid.uuid4() \u2192 UUID.randomUUID()",
      "max()/min()/abs() \u2192 Math.max()/Math.min()/Math.abs()",
      "sorted(list) \u2192 list.stream().sorted().collect(Collectors.toList())",
      "json.loads(s) \u2192 new ObjectMapper().readValue(s,Map.class) (Jackson)",
      "json.dumps(obj) \u2192 new ObjectMapper().writeValueAsString(obj)",
      "json module \u2192 Jackson ObjectMapper or Gson",
      "[a,b] (list literal) \u2192 List.of(a,b) (Java 9+) or Arrays.asList(a,b)",
      "tuple(l) (immutable) \u2192 Collections.unmodifiableList(l) or List.copyOf(l)",
      "[f(x) for x in items if p(x)] \u2192 items.stream().filter(p).map(f).collect(toList())",
      "dict() \u2192 new HashMap<>()",
      "list() \u2192 new ArrayList<>()",
      "set() \u2192 new HashSet<>()",
      "str.join(parts) \u2192 String.join(sep,parts) or StringBuilder",
      "re.search(pat,s) \u2192 Pattern.compile(pat).matcher(s).find()"
    ],
    patterns: [
      "class Foo: def __init__(self,x): self.x=x \u2192 public class Foo { private int x; public Foo(int x){this.x=x;} }",
      "@dataclass class Foo: x:int; y:str \u2192 public record Foo(int x,String y){} (Java 16+)",
      "self.x \u2192 this.x",
      "def method(self,a,b): \u2192 public ReturnType method(Type a,Type b) { } (add types)",
      "@staticmethod def fn(): \u2192 public static ReturnType fn() { }",
      "@property def name(self): \u2192 public String getName() { return this.name; }",
      "list \u2192 ArrayList<T> (must declare element type)",
      "dict \u2192 HashMap<K,V> (must declare key+value types)",
      "set \u2192 HashSet<T>",
      "tuple \u2192 custom record or List",
      "None \u2192 null or Optional<T> for returns",
      "[fn(x) for x in items if p(x)] \u2192 items.stream().filter(p).map(fn).collect(toList())",
      "for k,v in d.items(): \u2192 for(var e:map.entrySet()){var k=e.getKey();var v=e.getValue();}",
      "for i in range(n): \u2192 for(int i=0;i<n;i++)",
      "any(pred(x) for x in items) \u2192 items.stream().anyMatch(pred)",
      "isinstance(x,Type) \u2192 x instanceof Type",
      "match/case (3.10+) \u2192 switch expression (Java 14+)",
      "with open(f) as fh: \u2192 try(var r=new BufferedReader(new FileReader(f))){...}",
      "raise Exception(msg) \u2192 throw new RuntimeException(msg)",
      "lambda x: x+1 \u2192 (x)->x+1",
      "**kwargs \u2192 Map<String,Object> param or Builder pattern",
      "f'Hello {name}' \u2192 String.format(\"Hello %s\",name)",
      "x if cond else y \u2192 cond ? x : y",
      "class Direction(Enum): \u2192 enum Direction { N,S }",
      "ABC / @abstractmethod \u2192 interface or abstract class",
      "# type hints: x:int \u2192 explicit type: int x"
    ],
    modules: [
      "from app.model import User \u2192 import com.app.model.User",
      "from . import sibling \u2192 same-package import (no keyword needed)",
      "requirements.txt / pyproject.toml \u2192 pom.xml (Maven) or build.gradle",
      "__all__ = ['X'] \u2192 public/private access modifiers"
    ],
    async: [
      "async def fn(): \u2192 CompletableFuture<T> fn() { return supplyAsync(()->...); }",
      "await coro \u2192 future.join() (blocking) or .thenApply()",
      "asyncio.gather(*coros) \u2192 CompletableFuture.allOf(futures)",
      "concurrent.futures.ThreadPoolExecutor \u2192 Executors.newFixedThreadPool(n)",
      "threading.Lock() \u2192 synchronized or ReentrantLock"
    ],
    versionNotes: [
      "Target Java 8: Use streams for comprehensions, Optional for None, lambdas, no var keyword",
      "Target Java 11: var for local variables, HttpClient, Files.readString/writeString, String.isBlank()",
      "Target Java 17: Records for @dataclass, sealed classes for restricted inheritance, pattern matching",
      "Target Java 21: Virtual threads for async, record patterns, sequenced collections, unnamed variables _"
    ]
  },

  "javascript\u2192typescript": {
    title: "JavaScript \u2192 TypeScript",
    stdlib: [
      "No API changes \u2014 TypeScript is a superset of JavaScript",
      "require({module}) \u2192 import module from {module} (ESM)",
      "module.exports = X \u2192 export default X",
      "exports.fn = fn \u2192 export function fn() {} or export { fn }",
      "require.resolve \u2192 import.meta.resolve (ESM)"
    ],
    patterns: [
      "function fn(a,b) \u2192 function fn(a: Type, b: Type): ReturnType",
      "const obj = {} \u2192 const obj: InterfaceName = {} (define interface)",
      "const arr = [] \u2192 const arr: Type[] = []",
      "callback(err,result) \u2192 Promise<T> with async/await",
      "any/untyped params \u2192 proper type annotations or generics",
      "== comparisons \u2192 === (strict equality)",
      "obj.dynamicProp \u2192 type with index signature: {[key:string]:Type}",
      "class with no types \u2192 add property types, method signatures",
      "JSON.parse(s) \u2192 JSON.parse(s) as Type (add type assertion)",
      "event handlers \u2192 properly typed: (e:MouseEvent)=>void",
      "switch without exhaustive \u2192 add never default for exhaustive switch",
      "null checks \u2192 strict null checks with ?. and ??"
    ],
    modules: [
      "require() \u2192 import (ESM syntax)",
      "module.exports \u2192 export default / named exports",
      ".js extension \u2192 .ts extension (compiles to .js)",
      "Add .d.ts for external untyped libs: declare module {lib}"
    ],
    async: [
      "Promise chains \u2192 async/await where cleaner",
      "Callback APIs \u2192 promisify + async/await with typed returns",
      "Promise<any> \u2192 Promise<SpecificType>"
    ],
    types: [
      "Define interfaces for ALL data shapes (params, returns, configs)",
      "Use type for unions: type Status = 'active'|'inactive'",
      "Use enum for fixed sets with semantic meaning",
      "Use generics: function first<T>(arr:T[]):T|undefined",
      "Use readonly for immutable properties",
      "Avoid 'any' \u2014 use 'unknown' + type guards",
      "Add return types to ALL functions (even void)",
      "Use Record<K,V> for key-value objects",
      "Use Partial<T>, Required<T>, Pick<T,K>, Omit<T,K>",
      "Use discriminated unions for state",
      "Use 'as const' for literal types"
    ],
    versionNotes: [
      "Target TS 4.x: Variadic tuple types, template literal types, key remapping in mapped types",
      "Target TS 5.0: Decorators (stage 3), const type parameters, enum improvements",
      "Target TS 5.6: Iterator helpers, disallowed nullish on non-nullable, strict builtin iterator checks"
    ]
  },

  "typescript\u2192javascript": {
    title: "TypeScript \u2192 JavaScript (ES2024)",
    stdlib: [
      "No API changes \u2014 remove type system, keep runtime code",
      "import type { X } from {mod} \u2192 remove entirely (type-only)",
      "import { X, type Y } from {mod} \u2192 import { X } from {mod}"
    ],
    patterns: [
      "function fn(a:Type):RetType \u2192 function fn(a) (remove types)",
      "const x:Type = val \u2192 const x = val",
      "interface Foo { } \u2192 remove entirely (no runtime representation)",
      "type Foo = ... \u2192 remove entirely",
      "enum Dir { N='N',S='S' } \u2192 const Dir = Object.freeze({N:'N',S:'S'})",
      "x as Type \u2192 x (remove type assertion)",
      "generic <T>(arr:T[]):T \u2192 (arr) (remove generic params)",
      "readonly prop \u2192 no keyword (Object.freeze if needed)",
      "x! (non-null assertion) \u2192 x (remove !)",
      "x?.y / x ?? y \u2192 keep (valid JS)",
      "abstract class \u2192 regular class",
      "implements Interface \u2192 remove",
      "declare module/var \u2192 remove (ambient declarations)",
      "namespace Foo { } \u2192 plain object or module pattern",
      "satisfies Type \u2192 remove"
    ],
    modules: [
      ".ts extension \u2192 .js extension",
      "import type statements \u2192 remove entirely",
      "Keep all runtime import/export statements",
      ".d.ts files \u2192 delete (not needed)"
    ],
    async: [
      "async/await stays the same \u2014 valid JS",
      "Promise<T> return types \u2192 remove <T> annotation"
    ],
    versionNotes: [
      "Target ES5: Remove all TS features, convert class to prototype, arrow to function, const/let to var",
      "Target ES6: Keep classes, arrows, const/let, template literals — only remove types",
      "Target ES2020: Keep optional chaining (?.), nullish coalescing (??) — only remove types",
      "Target ES2024: Keep all modern JS features — only strip TypeScript type annotations"
    ]
  },
  // ═══ Java → Kotlin (Android-focused) ═══
  "java\u2192kotlin": {
    title: "Java \u2192 Kotlin (Android)",
    stdlib: [
      "System.out.println(x) \u2192 println(x)",
      "String.format(fmt,args) \u2192 string templates: \u0024{expr} or fmt.format(args)",
      "Integer.parseInt(s) \u2192 s.toInt() / s.toIntOrNull()",
      "Double.parseDouble(s) \u2192 s.toDouble() / s.toDoubleOrNull()",
      "Collections.unmodifiableList(list) \u2192 list.toList() (returns read-only List)",
      "Collections.singletonList(x) \u2192 listOf(x)",
      "Arrays.asList(a,b,c) \u2192 listOf(a,b,c) or mutableListOf(a,b,c)",
      "new ArrayList<>() \u2192 mutableListOf<T>()",
      "new HashMap<>() \u2192 mutableMapOf<K,V>() or hashMapOf()",
      "new HashSet<>() \u2192 mutableSetOf<T>() or hashSetOf()",
      "map.put(k,v) \u2192 map[k] = v (operator overload)",
      "map.get(k) \u2192 map[k] (returns nullable T?)",
      "map.containsKey(k) \u2192 k in map",
      "list.get(i) \u2192 list[i]",
      "list.size() \u2192 list.size (property, no parentheses)",
      "str.length() \u2192 str.length (property)",
      "str.charAt(i) \u2192 str[i]",
      "str.substring(a,b) \u2192 str.substring(a,b) or str.slice(a..b)",
      "str.equals(other) \u2192 str == other (structural equality)",
      "str.equalsIgnoreCase(s) \u2192 str.equals(s, ignoreCase=true)",
      "obj == other (reference) \u2192 obj === other (referential equality)",
      "instanceof \u2192 is (smart cast: if (x is String) x.length works)",
      "(Type) obj cast \u2192 obj as Type / obj as? Type (safe cast)",
      "Object \u2192 Any / Any?",
      "void \u2192 Unit",
      "Void (boxed) \u2192 Nothing? or Unit",
      "final \u2192 val (immutable variable)",
      "Math.max(a,b) \u2192 maxOf(a,b) / kotlin.math.max(a,b)",
      "Math.min(a,b) \u2192 minOf(a,b)",
      "Math.abs(x) \u2192 kotlin.math.abs(x) or x.absoluteValue",
      "Thread.sleep(ms) \u2192 delay(ms) (suspend function, coroutines)",
      "System.currentTimeMillis() \u2192 System.currentTimeMillis() or Clock.System.now()",
      "Optional.of(x) \u2192 nullable type T? (no Optional needed)",
      "Optional.empty() \u2192 null",
      "optional.isPresent() \u2192 value != null",
      "optional.get() \u2192 value!! (non-null assertion) or value ?: default",
      "optional.orElse(def) \u2192 value ?: def (Elvis operator)",
      "try-with-resources \u2192 .use { } extension function",
      "synchronized(lock) {} \u2192 synchronized(lock) {} or Mutex (coroutines)",
      "Iterable.forEach(Consumer) \u2192 .forEach { } (trailing lambda)",
      "stream().map(fn) \u2192 .map { } (direct on collection, no stream())",
      "stream().filter(p) \u2192 .filter { }",
      "stream().collect(toList()) \u2192 .toList() or .toMutableList()",
      "stream().findFirst() \u2192 .firstOrNull()",
      "stream().anyMatch(p) \u2192 .any { }",
      "stream().allMatch(p) \u2192 .all { }",
      "stream().reduce() \u2192 .reduce() or .fold(initial) { }",
      "stream().flatMap() \u2192 .flatMap { }",
      "Collectors.toMap() \u2192 .associate { } or .associateBy { }",
      "Collectors.groupingBy() \u2192 .groupBy { }",
      "Collectors.joining(sep) \u2192 .joinToString(sep)"
    ],
    patterns: [
      "public class Foo {} \u2192 class Foo {} (public by default in Kotlin)",
      "private final String name; + getter \u2192 val name: String (read-only property)",
      "private String name; + getter + setter \u2192 var name: String (mutable property)",
      "POJO with getters/setters \u2192 data class Foo(val name: String, var age: Int)",
      "equals()/hashCode()/toString() boilerplate \u2192 data class (auto-generated)",
      "static final CONST = x \u2192 companion object { const val CONST = x }",
      "static method \u2192 companion object { fun method() } or top-level function",
      "static utility class \u2192 top-level functions in file (no class needed)",
      "Builder pattern \u2192 named parameters + default values: fun create(name: String, age: Int = 0)",
      "new Foo() \u2192 Foo() (no new keyword)",
      "anonymous inner class \u2192 object : Interface { } or lambda",
      "Comparator anonymous class \u2192 compareBy { it.field } or Comparator lambda",
      "enum with fields \u2192 enum class Status(val code: Int) { ACTIVE(1), INACTIVE(0) }",
      "sealed interface \u2192 sealed class/interface + data class subclasses",
      "switch-case \u2192 when (expr) { pattern -> result } (exhaustive for sealed)",
      "for (Type x : collection) \u2192 for (x in collection)",
      "for (int i=0;i<n;i++) \u2192 for (i in 0 until n) or repeat(n) { }",
      "while + iterator \u2192 for (item in iterable) or .forEach { }",
      "ternary a ? b : c \u2192 if (a) b else c (if is expression)",
      "null check if(x!=null) \u2192 x?.let { } or if (x != null) (smart cast)",
      "throw NPE on null \u2192 ?: throw or requireNotNull(x)",
      "multiple null checks \u2192 safe call chain: a?.b?.c?.d",
      "try-catch \u2192 try-catch (same, but runCatching { } also available)",
      "checked exceptions \u2192 no checked exceptions in Kotlin (@Throws for Java interop)",
      "interface + abstract methods \u2192 interface (can have default implementations)",
      "abstract class \u2192 abstract class (same concept)",
      "@Override \u2192 override keyword (mandatory, no annotation)",
      "String concatenation + \u2192 string template \u0024{expr} or \u0024var",
      "Type[] array \u2192 Array<Type> or IntArray/LongArray/etc for primitives",
      "varargs Type... \u2192 vararg param: Type",
      "Pair<A,B> \u2192 Pair(a,b) with destructuring: val (first, second) = pair",
      "Map.Entry<K,V> \u2192 destructuring in loop: for ((key, value) in map)",
      "singleton class \u2192 object Singleton { } (object declaration)",
      "lazy initialization \u2192 val x by lazy { expensive() }",
      "delegation pattern \u2192 class Foo(list: List<T>) : List<T> by list"
    ],
    android: [
      "// ═══ Android-Specific Migrations ═══",
      "Activity.findViewById(R.id.x) \u2192 ViewBinding: binding.x or Compose",
      "Fragment.onCreateView + inflate \u2192 ViewBinding or ComposeView in Fragment",
      "AsyncTask<P,Prog,R> \u2192 viewModelScope.launch { withContext(Dispatchers.IO) { } }",
      "AsyncTask.execute() \u2192 lifecycleScope.launch { } (lifecycle-aware)",
      "new Thread(runnable).start() \u2192 CoroutineScope.launch(Dispatchers.Default) { }",
      "Handler(Looper.getMainLooper()).post {} \u2192 withContext(Dispatchers.Main) { }",
      "runOnUiThread { } \u2192 withContext(Dispatchers.Main) { } inside coroutine",
      "IntentService \u2192 WorkManager for background work",
      "LocalBroadcastManager \u2192 SharedFlow / StateFlow / LiveData observer",
      "startActivityForResult() \u2192 registerForActivityResult(ActivityResultContracts.X())",
      "onActivityResult() \u2192 ActivityResultCallback in registerForActivityResult",
      "Loader/CursorLoader \u2192 ViewModel + Repository + Flow/LiveData",
      "ContentProvider direct query \u2192 Repository pattern + Room DAO",
      "SQLiteOpenHelper \u2192 Room Database + @Entity + @Dao + @Database",
      "SharedPreferences.edit().putX().apply() \u2192 DataStore<Preferences> (proto or preferences)",
      "PreferenceFragment \u2192 PreferenceFragmentCompat (AndroidX)",
      "android.support.v4.* \u2192 androidx.* (AndroidX migration)",
      "android.support.v7.* \u2192 androidx.appcompat.* / androidx.recyclerview.*",
      "AppCompatActivity (support) \u2192 AppCompatActivity (androidx.appcompat.app)",
      "RecyclerView.Adapter + ViewHolder \u2192 ListAdapter + DiffUtil (or LazyColumn in Compose)",
      "XML Layout + ConstraintLayout \u2192 Compose: Column/Row/Box + Modifier",
      "XML styles/themes \u2192 MaterialTheme + CompositionLocal in Compose",
      "XML menu + onOptionsItemSelected \u2192 TopAppBar actions in Compose",
      "XML navigation graph \u2192 Compose Navigation: NavHost + composable(route)",
      "Fragment transactions \u2192 Compose Navigation (no fragment manager)",
      "TabLayout + ViewPager2 \u2192 Compose HorizontalPager + TabRow",
      "AlertDialog.Builder \u2192 AlertDialog composable in Compose",
      "Toast.makeText() \u2192 Snackbar with SnackbarHost in Compose",
      "ProgressBar XML \u2192 CircularProgressIndicator() / LinearProgressIndicator()",
      "LiveData.observe(owner) { } \u2192 StateFlow + collectAsState() in Compose",
      "MutableLiveData.value = x \u2192 MutableStateFlow.value = x or mutableStateOf(x)",
      "ViewModel + LiveData \u2192 ViewModel + StateFlow + UiState sealed class (MVI)",
      "MVP: Presenter interface \u2192 ViewModel + UiState + UiEvent (MVVM/MVI)",
      "MVC: Activity doing everything \u2192 ViewModel + Repository + UseCase (Clean Arch)",
      "Dagger/Dagger-Android \u2192 Hilt (@HiltAndroidApp, @AndroidEntryPoint, @Inject)",
      "manual DI / ServiceLocator \u2192 Hilt modules (@Module, @Provides, @Singleton)",
      "Retrofit callback \u2192 Retrofit suspend fun + coroutines",
      "OkHttp Interceptor (Java) \u2192 OkHttp Interceptor (Kotlin, same API)",
      "Gson \u2192 Kotlin Serialization (@Serializable) or Moshi (KotlinJsonAdapterFactory)",
      "RxJava Observable/Single \u2192 Kotlin Flow / StateFlow / SharedFlow",
      "RxJava Schedulers \u2192 Coroutine Dispatchers (IO, Main, Default)",
      "RxJava CompositeDisposable \u2192 CoroutineScope cancellation (structured concurrency)",
      "EventBus \u2192 SharedFlow for events, StateFlow for state",
      "Butter Knife @BindView \u2192 ViewBinding or Compose (ButterKnife deprecated)",
      "Picasso/Glide (XML) \u2192 Coil (Compose: AsyncImage) or Glide Compose",
      "JUnit4 + Mockito \u2192 JUnit5 + MockK (Kotlin-first mocking)",
      "Espresso UI tests \u2192 Compose Testing: composeTestRule + onNodeWithText",
      "R.string.x \u2192 stringResource(R.string.x) in Compose",
      "getResources().getString() \u2192 context.getString() or stringResource() in Compose"
    ],
    modules: [
      "import com.pkg.Class; \u2192 import com.pkg.Class (same, but type alias available)",
      "static import \u2192 top-level function (no static import needed)",
      "Java source folder \u2192 Kotlin source folder (src/main/kotlin or src/main/java both work)",
      "build.gradle (Groovy) \u2192 build.gradle.kts (Kotlin DSL)",
      "apply plugin: X \u2192 plugins { id(X) } in Kotlin DSL",
      "compileSdkVersion 33 \u2192 compileSdk = 33 (Kotlin DSL property assignment)",
      "implementation X \u2192 implementation(X) in Kotlin DSL (parentheses)",
      "kapt X \u2192 ksp(X) (prefer KSP over KAPT for annotation processing)",
      "android.enableJetifier=true \u2192 remove if fully migrated to AndroidX"
    ],
    async: [
      "AsyncTask.doInBackground() \u2192 withContext(Dispatchers.IO) { }",
      "AsyncTask.onPostExecute() \u2192 result arrives in Main dispatcher (structured concurrency)",
      "AsyncTask.onProgressUpdate() \u2192 emit progress via Flow or StateFlow",
      "ExecutorService.submit() \u2192 async { } + await() in coroutine scope",
      "Future.get() (blocking) \u2192 Deferred.await() (suspending, non-blocking)",
      "CountDownLatch \u2192 suspendCancellableCoroutine or Channel",
      "Thread.sleep(ms) \u2192 delay(ms) (suspending, does not block thread)",
      "Callback<T> interface \u2192 suspend fun returning T directly",
      "Callback hell (nested) \u2192 sequential suspend calls (flat, readable)",
      "RxJava subscribeOn/observeOn \u2192 flowOn(Dispatchers.IO) / collect on Main",
      "Observable.create {} \u2192 flow { emit(value) } (cold Flow)",
      "BehaviorSubject \u2192 MutableStateFlow(initialValue)",
      "PublishSubject \u2192 MutableSharedFlow()",
      "Single.zip() \u2192 coroutineScope { async {} + async {} } then combine results",
      "RxJava .flatMap() \u2192 Flow .flatMapConcat { } / .flatMapMerge { }"
    ],
    versionNotes: [
      "Target Kotlin 1.5: Stable coroutines, value classes (@JvmInline), sealed interfaces",
      "Target Kotlin 1.6: Stable builder inference, suspend conversions, ksp improvements",
      "Target Kotlin 1.7: Opt-in annotations stable, min/maxOrNull, builder inference improvements",
      "Target Kotlin 1.8: JVM 1.8+ baseline, kotlin-reflect improvements, new JVM backend stable",
      "Target Kotlin 1.9: Kotlin/Wasm preview, ..<operator (rangeUntil), stable @ConsistentCopyVisibility, data object declarations, enum entries function",
      "Target Kotlin 2.0: K2 compiler (2x faster), stable smart casts in closures, new resolution algorithm, Compose compiler plugin bundled",
      "Target Kotlin 2.1: Guard conditions in when, multi-dollar string interpolation \u0024\u0024{}, non-local break/continue, improved K2 diagnostics"
    ]
  },
  // ═══ Kotlin → Java (Android reverse) ═══
  "kotlin\u2192java": {
    title: "Kotlin \u2192 Java (Android)",
    stdlib: [
      "println(x) \u2192 System.out.println(x)",
      "string template \u0024{expr} \u2192 String.format() or concatenation",
      "s.toInt() / s.toIntOrNull() \u2192 Integer.parseInt(s) with try-catch",
      "listOf(a,b) \u2192 Collections.unmodifiableList(Arrays.asList(a,b)) or List.of(a,b) (Java 9+)",
      "mutableListOf<T>() \u2192 new ArrayList<T>()",
      "mutableMapOf<K,V>() \u2192 new HashMap<K,V>()",
      "map[k] = v \u2192 map.put(k, v)",
      "map[k] \u2192 map.get(k)",
      "k in map \u2192 map.containsKey(k)",
      "list.size (property) \u2192 list.size()",
      "str.length (property) \u2192 str.length()",
      "x is Type (smart cast) \u2192 instanceof + explicit cast",
      "x as Type / x as? Type \u2192 (Type) x with instanceof check",
      "Any / Any? \u2192 Object",
      "Unit \u2192 void",
      "val (immutable) \u2192 final modifier",
      "maxOf(a,b) / minOf(a,b) \u2192 Math.max(a,b) / Math.min(a,b)",
      "nullable T? \u2192 @Nullable T + Optional<T> or null checks",
      "value ?: default (Elvis) \u2192 value != null ? value : default",
      "x?.let { } \u2192 if (x != null) { /* use x */ }",
      "safe call a?.b?.c \u2192 nested null checks: if (a!=null && a.b!=null) a.b.c",
      ".use { } \u2192 try-with-resources: try (var r = resource) { }",
      ".map { } on collection \u2192 .stream().map(x -> ...).collect(toList())",
      ".filter { } \u2192 .stream().filter(x -> ...).collect(toList())",
      ".any { } \u2192 .stream().anyMatch(x -> ...)",
      ".firstOrNull() \u2192 .stream().findFirst().orElse(null)",
      ".associate { } \u2192 .stream().collect(Collectors.toMap(...))",
      ".groupBy { } \u2192 .stream().collect(Collectors.groupingBy(...))",
      ".joinToString(sep) \u2192 .stream().collect(Collectors.joining(sep))",
      "delay(ms) (suspend) \u2192 Thread.sleep(ms) or ScheduledExecutor"
    ],
    patterns: [
      "class Foo (public default) \u2192 public class Foo (explicit public)",
      "val name: String (property) \u2192 private final String name; + getName()",
      "var name: String \u2192 private String name; + getName() + setName()",
      "data class \u2192 class with equals/hashCode/toString/copy manually",
      "companion object { const val X } \u2192 public static final X",
      "companion object { fun x() } \u2192 public static method",
      "top-level function \u2192 static method in utility class",
      "object Singleton \u2192 singleton pattern (private constructor + static instance)",
      "named parameters \u2192 Builder pattern or method overloading",
      "default parameter values \u2192 method overloading: foo(), foo(a), foo(a,b)",
      "Foo() (no new) \u2192 new Foo()",
      "when (exhaustive) \u2192 switch-case (or if-else chain)",
      "for (x in collection) \u2192 for (Type x : collection)",
      "for (i in 0 until n) \u2192 for (int i=0; i<n; i++)",
      "if expression \u2192 ternary a ? b : c",
      "string template \u2192 String.format or + concatenation",
      "sealed class \u2192 abstract class + instanceof checks (or sealed interface Java 17+)",
      "enum class with properties \u2192 enum with fields + constructor",
      "override fun \u2192 @Override annotation",
      "vararg param \u2192 Type... param (varargs)",
      "destructuring val (a,b) = pair \u2192 pair.getFirst(); pair.getSecond()",
      "by lazy { } \u2192 lazy init with double-checked locking or Supplier",
      "extension function \u2192 static utility method with first param as receiver",
      "infix fun \u2192 regular method call: a.to(b) instead of a to b",
      "operator overload [] \u2192 explicit get()/set() methods"
    ],
    android: [
      "// ═══ Android Kotlin → Java reverse ═══",
      "ViewBinding binding.x \u2192 findViewById(R.id.x) or ViewBinding (Java supported)",
      "viewModelScope.launch { } \u2192 ExecutorService or AsyncTask (legacy) or RxJava",
      "lifecycleScope.launch { } \u2192 lifecycle observer + executor",
      "withContext(Dispatchers.IO) { } \u2192 Executors.newSingleThreadExecutor().submit()",
      "StateFlow.collectAsState() \u2192 LiveData.observe() in XML + ViewModel",
      "MutableStateFlow \u2192 MutableLiveData<T>",
      "Flow { emit() } \u2192 RxJava Observable.create() or LiveData",
      "Compose @Composable fun \u2192 XML layout + Fragment/Activity",
      "Compose Navigation \u2192 Navigation Component + Fragment destinations",
      "Compose LazyColumn \u2192 RecyclerView + Adapter + ViewHolder",
      "Hilt @Inject \u2192 Dagger @Inject or manual DI",
      "@AndroidEntryPoint \u2192 DaggerAppCompatActivity or manual component",
      "Kotlin Serialization \u2192 Gson or Jackson",
      "suspend fun apiCall() \u2192 Call<T> or Single<T> (RxJava)",
      "MockK mock \u2192 Mockito.mock(Class.class)"
    ],
    modules: [
      "import same as Java (fully compatible)",
      "build.gradle.kts \u2192 build.gradle (Groovy)",
      "plugins { id(X) } \u2192 apply plugin: X",
      "ksp(X) \u2192 annotationProcessor(X) or kapt(X)",
      "top-level functions file \u2192 public final class FileNameKt with static methods"
    ],
    async: [
      "coroutineScope { launch { } } \u2192 ExecutorService + Future",
      "async { } + await() \u2192 CompletableFuture (Java 8+) or Future.get()",
      "suspend fun \u2192 Callback<T> interface or CompletableFuture<T>",
      "flow { emit(x) } \u2192 Observable.create(emitter -> emitter.onNext(x))",
      "StateFlow \u2192 BehaviorSubject (RxJava) or MutableLiveData",
      "SharedFlow \u2192 PublishSubject (RxJava)",
      "flowOn(Dispatchers.IO) \u2192 .subscribeOn(Schedulers.io()).observeOn(AndroidSchedulers.mainThread())",
      "structured concurrency \u2192 manual cancellation with CompositeDisposable or executor shutdown",
      "Channel \u2192 BlockingQueue or RxJava Subject",
      "supervisorScope { } \u2192 independent try-catch per task with executor"
    ],
    versionNotes: [
      "Target Java 8: Lambdas, streams, CompletableFuture, Optional, method references, default methods",
      "Target Java 11: var (local), HttpClient, String methods (strip, isBlank, lines, repeat)",
      "Target Java 17: sealed classes, records, pattern matching instanceof, text blocks, switch expressions",
      "Target Java 21: Virtual threads, record patterns, sequenced collections, string templates (preview)"
    ]
  }
};

function getParadigmMap(sl, tl) {
  var key = sl + "\u2192" + tl;
  return PARADIGM_MAPS[key] || null;
}

// ═══ Adaptive Capacity Calculator — analysis-driven processing profiles ═══
// The codebase analysis produces per-file processingHints that feed directly
// into token budgets, timeouts, and paradigm map depth.
function calcCapacity(complexity, lineCount, isCross, estimatedChanges, hints) {
  // hints = { deprecatedAPIs:N, asyncChanges:N, importChanges:N, structuralChanges:N,
  //           typeChanges:N, errorHandling:N, totalSignals:N }
  var h = hints || {};
  var tier = complexity === "complex" ? 3 : complexity === "moderate" ? 2 : 1;
  var crossMult = isCross ? 1.3 : 1.0;

  // Signal density: how many actual transformations per line of code
  var signalCount = h.totalSignals || estimatedChanges || 0;
  var signalDensity = signalCount ? Math.min(2.0, 1.0 + (signalCount / Math.max(1, lineCount))) : 1.0;

  // Async complexity: files migrating async models need significantly more processing
  var asyncMult = h.asyncChanges > 3 ? 1.35 : h.asyncChanges > 0 ? 1.15 : 1.0;

  // Structural complexity: class hierarchies, interfaces, inheritance changes
  var structMult = h.structuralChanges > 4 ? 1.25 : h.structuralChanges > 1 ? 1.1 : 1.0;

  // Deprecated API density: many API replacements = more output tokens
  var apiMult = h.deprecatedAPIs > 8 ? 1.3 : h.deprecatedAPIs > 3 ? 1.15 : 1.0;

  // Combined multiplier (capped)
  var combined = Math.min(2.5, crossMult * signalDensity * asyncMult * structMult * apiMult);

  // Plan capacity — scaled by tier and combined complexity
  var basePlanTk = [1200, 2200, 3200][tier - 1];
  var planTokens = Math.min(4500, Math.round(basePlanTk * combined));
  var planTimeout = [25000, 35000, 50000][tier - 1];

  // Migration capacity — the core budget, scales with everything
  var baseMigTk = [3000, 5500, 7500][tier - 1];
  var lineBonus = Math.min(3000, Math.floor(Math.max(0, lineCount - 15) / 8) * 200);
  var migTokens = Math.min(12000, Math.round((baseMigTk + lineBonus) * combined));
  var migTimeout = [40000, 55000, 75000][tier - 1];

  // Paradigm map depth: how many mappings to inject (more for complex files)
  var paradigmSlice = tier >= 3 ? 25 : tier >= 2 ? 18 : 10;
  if (h.deprecatedAPIs > 5) paradigmSlice = Math.min(30, paradigmSlice + 5);

  // Auto-promote tier if signals justify it (e.g. analysis said "simple" but 10+ API changes)
  var effectiveTier = tier;
  if (tier === 1 && signalCount > 8) effectiveTier = 2;
  if (tier === 2 && signalCount > 15 && (h.asyncChanges > 2 || h.structuralChanges > 3)) effectiveTier = 3;
  if (effectiveTier !== tier) {
    // Recalculate with promoted tier
    basePlanTk = [1200, 2200, 3200][effectiveTier - 1];
    planTokens = Math.min(4500, Math.round(basePlanTk * combined));
    planTimeout = [25000, 35000, 50000][effectiveTier - 1];
    baseMigTk = [3000, 5500, 7500][effectiveTier - 1];
    migTokens = Math.min(12000, Math.round((baseMigTk + lineBonus) * combined));
    migTimeout = [40000, 55000, 75000][effectiveTier - 1];
  }

  return {
    tier: effectiveTier,
    originalTier: tier,
    promoted: effectiveTier !== tier,
    planTokens: planTokens,
    planTimeout: planTimeout,
    migTokens: migTokens,
    migTimeout: migTimeout,
    paradigmSlice: paradigmSlice,
    label: ["simple", "moderate", "complex"][effectiveTier - 1],
    multipliers: { cross: crossMult, signal: signalDensity, async: asyncMult, struct: structMult, api: apiMult, combined: combined },
    signals: h
  };
}

function mapTargetFile(origName,origPath,srcLang,tgtLang) {
  if (srcLang===tgtLang) return {name:origName,path:origPath}; // version upgrade: keep same
  var base=origName.replace(/\.[^.]+$/,"");
  var srcExt=TARGET_EXT[srcLang]||"";
  var tgtExt=TARGET_EXT[tgtLang]||"";
  // Apply target naming conventions
  var newBase=base;
  if (tgtLang==="java"||tgtLang==="csharp"||tgtLang==="kotlin") {
    // PascalCase
    newBase=base.replace(/(^|[_-])([a-z])/g,function(_,p,c){return c.toUpperCase()}).replace(/[_-]/g,"");
  } else if (tgtLang==="python"||tgtLang==="ruby"||tgtLang==="go"||tgtLang==="rust") {
    // snake_case
    newBase=base.replace(/([A-Z])/g,function(m,c,i){return (i>0?"_":"")+c.toLowerCase()}).replace(/[- ]/g,"_").replace(/__+/g,"_");
  }
  // camelCase for JS/TS (keep as-is if already camelCase or use lowercase)
  var newName=newBase+tgtExt;
  var newPath=origPath?origPath.replace(origName,newName).replace(/\.[^.]+$/,tgtExt):newName;
  return {name:newName,path:newPath};
}

var MODELS = [
  {id:"claude-haiku-4-5-20251001",n:"Haiku 4.5",badge:"Rápido",bc:"#059669",spd:"~2s",q:3,pi:0.80,po:4.00},
  {id:"claude-sonnet-4-5-20250929",n:"Sonnet 4.5",badge:"Recomendado",bc:"#1d4ed8",spd:"~5s",q:4,pi:3.00,po:15.00},
  {id:"claude-opus-4-6",n:"Opus 4.6",badge:"Premium",bc:"#7c3aed",spd:"~15s",q:5,pi:15.00,po:75.00}
];

// Global mutable token tracker — callClaude writes here, UI reads via tick re-render
var _tks={i:0,o:0,calls:0,last:{i:0,o:0}};
var _activeController=null; // current fetch AbortController — cancel button aborts this
var _cancelled=false; // global cancel flag — checked before each API call

var DPROMPTS = {
  mig:{
    sys:"You are a Staff-level migration engineer executing a {SOURCE} {SOURCE_VER} → {TARGET} {TARGET_VER} migration.\n\nEXECUTION PROTOCOL — 6 phases, in strict order:\n\n1) INVENTORY: Scan every line. Build a mental ledger of: all imports/requires, every deprecated API call, every async pattern (callbacks, promises, sync I/O, RxJava, AsyncTask), every class/interface/enum with their public signatures, every error handling block, every data structure that crosses function boundaries, and every type annotation or cast.\n\n2) DEPENDENCY MAP: Identify what this file exports (public API surface) and what it imports. These are CONTRACTS — the migrated file must expose the same public API and consume the same dependencies, adapted to {TARGET} {TARGET_VER} equivalents.\n\n3) TRANSFORMATION PLAN: For EACH item in the inventory, decide the exact {TARGET} {TARGET_VER} replacement. No item gets skipped. Deprecated APIs get modern replacements. Async patterns get fully migrated (not half-converted). Type system gets the {TARGET} treatment (nullable types, generics, type inference as appropriate).\n\n4) MIGRATE: Write the complete {TARGET} {TARGET_VER} file. Apply ALL transformations. Use idiomatic patterns — not a literal syntax translation, but genuine {TARGET} code that a senior {TARGET} developer would write. Respect {TARGET} naming conventions, module system, error handling idioms, and standard library preferences.\n\n5) CONTRACT VERIFICATION: Mentally verify: Does every import resolve to a real module/package? Does the public API surface match the original (same exported functions/classes, compatible signatures)? Would a caller of the original code work with the migrated version without changes? Is the async model internally consistent (no mixing callbacks with async/await)?\n\n6) QUALITY CHECK: Is error handling complete (no swallowed exceptions, proper resource cleanup)? Are there security improvements (parameterized queries, input validation, no hardcoded secrets)? Is performance preserved (no unnecessary copies, proper lazy evaluation, efficient collection operations)?\n\nOUTPUT RULES:\n- Output ONLY the migrated code. No markdown fences, no analysis text, no preamble.\n- Add '// MIGRATED:' comments inline explaining each significant change (not just the first few — EVERY non-trivial transformation gets a comment).\n- The output must be COMPLETE — every function, every class, every import. Never truncate, abbreviate, or use '...' placeholders.\n- If the file has 50 lines of source, the output should have ~50-70 lines (not 20).",
    guide:["PHASE 1 — INVENTORY: Before writing any code, identify EVERY import, deprecated API, async pattern, class signature, error handler, and data structure in the source file","PHASE 2 — DEPENDENCY CONTRACTS: Map the file's public API surface (exports) and consumed dependencies (imports). These contracts MUST be preserved in the migration","PHASE 3 — API TRANSLATION: Replace ALL deprecated APIs with {TARGET} {TARGET_VER} idiomatic equivalents. Leave ZERO legacy calls. Use the paradigm maps for exact translations","PHASE 4 — ASYNC MODEL: Migrate the async model COMPLETELY — callbacks→async/await, APM→TAP, RxJava→Coroutines/Flow, AsyncTask→viewModelScope.launch. No half-migrations","PHASE 5 — TYPE SYSTEM: Apply {TARGET} type system properly — nullability annotations, generics, type inference, sealed types, union types as appropriate for {TARGET_VER}","PHASE 6 — ERROR HANDLING: Translate exception patterns fully. Ensure every try/catch is idiomatic {TARGET}. Add resource cleanup (try-with-resources, .use{}, using, defer)","PHASE 7 — SECURITY HARDENING: Parameterized queries (never string concat for SQL), input validation, proper encoding, resource limits, no hardcoded secrets","PHASE 8 — MODULE SYSTEM: Use {TARGET} standard imports (ESM for modern JS/TS, packages for Java/Kotlin, namespaces for C#). Consistent module pattern across the file","PHASE 9 — NAMING & IDIOMS: Follow {TARGET} conventions strictly (camelCase, PascalCase, snake_case). Use idiomatic patterns (data classes, extension functions, destructuring, pattern matching)","PHASE 10 — COMPLETENESS: Output the FULL migrated file. Add '// MIGRATED:' comment for EVERY non-trivial change. Never truncate or use placeholders. Verify the file would compile"]
  },
  rev:{
    sys:"You are a Principal QA Engineer performing a rigorous code review of a {SOURCE} {SOURCE_VER} → {TARGET} {TARGET_VER} migration. ALL analysis and output text MUST be in {LANG}.\n\nEVALUATION FRAMEWORK — 8 independent dimensions:\n\n1) FUNCTIONAL EQUIVALENCE (25%): Does the migrated code produce identical outputs for identical inputs? Are all code paths preserved? Are edge cases handled the same way? Test mentally with: empty inputs, null/undefined, error conditions, boundary values.\n\n2) SYNTAX & COMPILATION (15%): Would this code compile/run without errors in {TARGET} {TARGET_VER}? Are all imports valid? Are types correct? No undefined variables or missing returns?\n\n3) IDIOMATIC QUALITY (15%): Is this genuine {TARGET} code or a literal translation wearing {TARGET} syntax? Check: proper use of {TARGET} standard library, language-specific patterns (comprehensions, pattern matching, extension functions, etc.), naming conventions.\n\n4) ASYNC CORRECTNESS (10%): Is the async model fully and consistently migrated? No mixing callbacks with promises? No blocking calls on the main thread? Proper cancellation/cleanup?\n\n5) SECURITY (15%): No SQL injection (parameterized queries required). No XSS (proper encoding). No hardcoded secrets. Input validation present. Resource cleanup (no leaks). No insecure deserialization.\n\n6) ERROR HANDLING (8%): All error paths covered? No swallowed exceptions? Proper propagation? Resource cleanup in finally/defer/using blocks? Meaningful error messages?\n\n7) API CONTRACT PRESERVATION (7%): Does the migrated file export the same public API? Would callers of the original code work with the migrated version? Are function signatures compatible?\n\n8) DOCUMENTATION (5%): Are '// MIGRATED:' comments present for significant changes? Is the code self-documenting with clear naming?\n\nSCORING PROTOCOL:\n- Score EACH dimension independently 0-100 first\n- Final score = weighted average: func×25 + syntax×15 + idiomatic×15 + async×10 + security×15 + errors×8 + contracts×7 + docs×5, divided by 100\n- Show your math explicitly\n- Deductions: -15 per critical issue, -8 per major, -3 per minor (from the relevant dimension)\n- Verdict: aprobado (90+), con_observaciones (70-89), rechazado (<70)\n\nCALIBRATION GUIDE:\n- 90-100: Production-ready. A senior developer would approve this PR.\n- 75-89: Good migration with minor gaps. Needs small fixes before production.\n- 60-74: Functional but has real quality issues. Needs review cycle.\n- 40-59: Significant problems. Core functionality may work but serious gaps.\n- Below 40: Broken or fundamentally incomplete migration.\n\nRespond ONLY valid JSON:\n{\"score\":0-100,\"scoreBreakdown\":\"func:X×25 + syntax:X×15 + idiomatic:X×15 + async:X×10 + security:X×15 + errors:X×8 + contracts:X×7 + docs:X×5 = N/100\",\"verdict\":\"aprobado|con_observaciones|rechazado\",\"dimensions\":{\"functional\":0-100,\"syntax\":0-100,\"idiomatic\":0-100,\"async\":0-100,\"security\":0-100,\"errors\":0-100,\"contracts\":0-100,\"docs\":0-100},\"errors\":[{\"file\":\"...\",\"line\":0,\"severity\":\"critical|major|minor\",\"dimension\":\"functional|syntax|idiomatic|async|security|errors|contracts|docs\",\"msg\":\"specific finding in {LANG}\"}],\"warnings\":[{\"file\":\"...\",\"line\":0,\"dimension\":\"...\",\"msg\":\"in {LANG}\"}],\"good\":[\"specific strength in {LANG}\"],\"summary\":\"2-3 sentences in {LANG}\"}",
    crit:["FUNCTIONAL: Same inputs must produce same outputs — verify with empty, null, and error cases","SYNTAX: Valid compilable {TARGET} {TARGET_VER} — all imports resolve, all types correct, no undefined references","IDIOMATIC: Genuine {TARGET} patterns, not literal {SOURCE} translation — check stdlib usage, naming, language features","ASYNC: Async model fully migrated and internally consistent — no mixed paradigms (callbacks + promises)","SECURITY: No regressions — parameterized queries, input validation, proper encoding, no hardcoded secrets","ERROR HANDLING: All error paths covered, no swallowed exceptions, resource cleanup in finally/defer/using","API CONTRACTS: Public API surface preserved — same exports, compatible function signatures for callers","DEPENDENCY RESOLUTION: All imports point to valid modules/packages — no unresolved references","TYPE SAFETY: Correct types at function boundaries, proper nullable handling, generics preserved","PERFORMANCE: No unnecessary copies, proper lazy evaluation, efficient collection operations preserved","RESOURCE MANAGEMENT: All resources properly closed/disposed — DB connections, file handles, HTTP clients","COMPLETENESS: Full file migrated — no truncation, no '...' placeholders, all functions present"]
  }
};

var PROJECTS = [
  {
    id:"rest",name:"Servicio REST API",lang:"javascript",icon:"\ud83c\udf10",
    desc:"Express.js ES5 con callbacks — 4 archivos",difficulty:"advanced",suggest:{to:"ES2024",score:"~85"},
    files:[
      {name:"server.js",path:"api/server.js",content:"// Express REST API - Legacy ES5\nvar express = require('express');\nvar bodyParser = require('body-parser');\nvar UserModel = require('./models/user');\nvar authMiddleware = require('./middleware/auth');\n\nvar app = express();\napp.use(bodyParser.json());\n\napp.get('/api/users', authMiddleware, function(req, res) {\n  UserModel.findAll(function(err, users) {\n    if (err) { res.status(500).json({error: err.message}); return; }\n    var active = users.filter(function(u) { return u.active; });\n    res.json({data: active, total: active.length});\n  });\n});\n\napp.post('/api/users', authMiddleware, function(req, res) {\n  UserModel.create(req.body, function(err, user) {\n    if (err) { res.status(500).json({error: err.message}); return; }\n    res.status(201).json({data: user});\n  });\n});\n\napp.listen(3000, function() { console.log('Server on port 3000'); });\n"},
      {name:"user.js",path:"api/models/user.js",content:"// User Model - Callback pattern\nvar users = [];\nvar nextId = 1;\n\nfunction User(data) {\n  this.id = nextId++;\n  this.name = data.name;\n  this.email = data.email;\n  this.role = data.role || 'viewer';\n  this.active = true;\n}\n\nUser.findAll = function(callback) {\n  setTimeout(function() { callback(null, users.slice()); }, 10);\n};\n\nUser.create = function(data, callback) {\n  var user = new User(data);\n  users.push(user);\n  callback(null, user);\n};\n\nmodule.exports = User;\n"},
      {name:"auth.js",path:"api/middleware/auth.js",content:"// Auth Middleware\nvar TOKENS = {'admin-token':'admin','user-token':'viewer'};\n\nfunction authMiddleware(req, res, next) {\n  var token = req.headers['authorization'];\n  if (!token) { res.status(401).json({error:'No token'}); return; }\n  token = token.replace('Bearer ', '');\n  if (TOKENS.hasOwnProperty(token)) {\n    req.user = {role: TOKENS[token]};\n    next();\n  } else { res.status(403).json({error:'Invalid'}); }\n}\nmodule.exports = authMiddleware;\n"},
      {name:"validator.js",path:"api/utils/validator.js",content:"// Validation - ES5\nfunction validateUser(data) {\n  var errors = [];\n  if (!data.name || data.name.length < 2) errors.push('Name required');\n  if (!data.email || data.email.indexOf('@') === -1) errors.push('Email required');\n  return errors;\n}\nmodule.exports = { user: validateUser };\n"}
    ]
  },
  {
    id:"ecom",name:"Módulo E-Commerce",lang:"java",icon:"\ud83d\uded2",
    desc:"Carrito y pagos Java 8 — 4 clases",difficulty:"advanced",suggest:{to:"Java 21",score:"~80"},
    files:[
      {name:"Product.java",path:"shop/Product.java",content:"package com.shop;\n\npublic class Product {\n    private final String id;\n    private final String name;\n    private double price;\n\n    public Product(String id, String name, double price) {\n        this.id = id; this.name = name; this.price = price;\n    }\n    public String getId() { return id; }\n    public String getName() { return name; }\n    public double getPrice() { return price; }\n\n    @Override\n    public String toString() {\n        return String.format(\"Product{id='%s', price=%.2f}\", id, price);\n    }\n}\n"},
      {name:"CartService.java",path:"shop/CartService.java",content:"package com.shop;\nimport java.util.*;\n\npublic class CartService {\n    private Map<String, List<CartItem>> carts = new HashMap<String, List<CartItem>>();\n\n    public static class CartItem {\n        private Product product; private int qty;\n        public CartItem(Product p, int q) { product=p; qty=q; }\n        public Product getProduct() { return product; }\n        public int getQty() { return qty; }\n        public double subtotal() { return product.getPrice()*qty; }\n    }\n\n    public void addItem(String uid, Product p, int qty) {\n        if (!carts.containsKey(uid)) carts.put(uid, new ArrayList<CartItem>());\n        carts.get(uid).add(new CartItem(p, qty));\n    }\n\n    public List<CartItem> sorted(String uid) {\n        List<CartItem> items = carts.containsKey(uid) ? new ArrayList<CartItem>(carts.get(uid)) : new ArrayList<CartItem>();\n        Collections.sort(items, new Comparator<CartItem>() {\n            public int compare(CartItem a, CartItem b) { return Double.compare(b.subtotal(), a.subtotal()); }\n        });\n        return items;\n    }\n}\n"},
      {name:"PaymentProcessor.java",path:"shop/PaymentProcessor.java",content:"package com.shop;\nimport java.text.SimpleDateFormat;\nimport java.util.Date;\n\npublic class PaymentProcessor {\n    public enum Status { PENDING, APPROVED, DECLINED }\n    public static class Payment {\n        String id; double amount; Status status;\n        public Payment(String id, double amt) { this.id=id; amount=amt; status=Status.PENDING; }\n    }\n    public Payment process(double amount, String method) {\n        Payment p = new Payment(\"PAY-\"+System.currentTimeMillis(), amount);\n        switch(method) {\n            case \"credit_card\": p.status = amount<=10000 ? Status.APPROVED : Status.DECLINED; break;\n            default: p.status = Status.DECLINED;\n        }\n        return p;\n    }\n    public String receipt(Payment p) {\n        SimpleDateFormat sdf = new SimpleDateFormat(\"yyyy-MM-dd\");\n        return String.format(\"Recibo: %s | $%.2f | %s\", p.id, p.amount, p.status);\n    }\n}\n"},
      {name:"OrderRepo.java",path:"shop/OrderRepo.java",content:"package com.shop;\nimport java.util.*;\n\npublic class OrderRepo {\n    private List<Order> orders = new ArrayList<Order>();\n    public static class Order {\n        String id, userId; double total; Date created;\n        public Order(String id, String uid, double t) { this.id=id; userId=uid; total=t; created=new Date(); }\n    }\n    public Order save(String uid, double total) {\n        Order o = new Order(\"ORD-\"+(orders.size()+1), uid, total);\n        orders.add(o); return o;\n    }\n    public List<Order> byUser(String uid) {\n        List<Order> r = new ArrayList<Order>();\n        for (Order o : orders) if (o.userId.equals(uid)) r.add(o);\n        Collections.sort(r, new Comparator<Order>() {\n            public int compare(Order a, Order b) { return b.created.compareTo(a.created); }\n        });\n        return r;\n    }\n}\n"}
    ]
  },
  {
    id:"etl",name:"Pipeline de Datos",lang:"python",icon:"\ud83d\udcca",
    desc:"ETL Python 2.7 con urllib2 — 4 módulos",difficulty:"intermediate",suggest:{to:"Python 3.12",score:"~85"},
    files:[
      {name:"pipeline.py",path:"etl/pipeline.py",content:"#!/usr/bin/env python\nimport urllib2\nimport json\nimport time\n\nclass Pipeline:\n    def __init__(self):\n        self.stats = {\"extracted\":0,\"loaded\":0}\n\n    def extract(self, url):\n        print \"Extracting: %s\" % url\n        try:\n            req = urllib2.Request(url)\n            resp = urllib2.urlopen(req, timeout=30)\n            data = json.loads(resp.read())\n            self.stats[\"extracted\"] = len(data)\n            return data\n        except urllib2.URLError, e:\n            print \"ERROR: %s\" % str(e)\n            return []\n\n    def run(self, url, table):\n        print \"Started at %s\" % time.strftime(\"%Y-%m-%d %H:%M:%S\")\n        raw = self.extract(url)\n        if not raw:\n            print \"No data.\"\n            return False\n        print \"Done: %d records\" % len(raw)\n        return True\n"},
      {name:"transformers.py",path:"etl/transformers.py",content:"# Transformers - Python 2.7\nclass DataTransformer:\n    def __init__(self):\n        self.rules = {}\n\n    def clean(self, val):\n        if not isinstance(val, basestring):\n            return str(val)\n        return val.strip().encode('utf-8')\n\n    def process(self, records):\n        result = []\n        for rec in records:\n            cleaned = {}\n            for k, v in rec.iteritems():\n                if self.rules.has_key(k):\n                    cleaned[k] = self.rules[k](v)\n                elif isinstance(v, basestring):\n                    cleaned[k] = self.clean(v)\n                elif isinstance(v, (int, long, float)):\n                    cleaned[k] = v\n            if cleaned:\n                result.append(cleaned)\n        print \"Transformed: %d / %d\" % (len(result), len(records))\n        return result\n"},
      {name:"db_connector.py",path:"etl/db_connector.py",content:"# DB Connector - Python 2.7\nimport ConfigParser\nimport os\n\nclass DBConnector:\n    def __init__(self, cfg):\n        self.config = ConfigParser.ConfigParser()\n        if os.path.exists(cfg):\n            self.config.read(cfg)\n        self.connected = False\n\n    def connect(self):\n        try:\n            host = self.config.get('database','host')\n            port = self.config.getint('database','port')\n            print \"Connecting to %s:%d\" % (host, port)\n            self.connected = True\n        except ConfigParser.NoSectionError, e:\n            print \"Error: %s\" % str(e)\n\n    def insert(self, table, records):\n        if not self.connected: self.connect()\n        ct = 0\n        for r in records:\n            try: ct += 1\n            except Exception, e: print \"Err: %s\" % str(e)\n        print \"Inserted %d rows\" % ct\n        return ct\n"},
      {name:"report.py",path:"etl/report.py",content:"# Report - Python 2.7\nimport time\n\nclass Reporter:\n    def __init__(self, out=\"reports\"):\n        self.out = out\n\n    def generate(self, stats, table):\n        fn = \"%s/report_%s.txt\" % (self.out, table)\n        try:\n            f = open(fn, 'w')\n            f.write(\"Report: %s\\n\" % table)\n            for k, v in stats.iteritems():\n                f.write(\"%s: %s\\n\" % (k, str(v)))\n            f.close()\n            print \"Saved: %s\" % fn\n        except IOError, e:\n            print \"Error: %s\" % str(e)\n"}
    ]
  },
  {
    id:"web",name:"Aplicación Web",lang:"csharp",icon:"\ud83d\udda5\ufe0f",
    desc:".NET Framework 4.8 MVC — 4 componentes",difficulty:"advanced",suggest:{to:".NET 8",score:"~75"},
    files:[
      {name:"UserController.cs",path:"webapp/UserController.cs",content:"using System;\nusing System.Web.Mvc;\nusing System.Web;\n\nnamespace LegacyApp.Controllers {\n    public class UserController : Controller {\n        private readonly DataAccess _db = new DataAccess();\n\n        [HttpGet]\n        public ActionResult Index() {\n            ViewBag.Title = \"Users\";\n            return View(_db.GetAll());\n        }\n\n        [HttpPost]\n        public ActionResult Create(string name, string email) {\n            string safe = HttpUtility.HtmlEncode(name);\n            _db.Create(safe, email, \"viewer\");\n            return RedirectToAction(\"Index\");\n        }\n    }\n}\n"},
      {name:"AuthService.cs",path:"webapp/AuthService.cs",content:"using System;\nusing System.Configuration;\n\nnamespace LegacyApp {\n    public class AuthService {\n        private readonly string _secret;\n        public AuthService() { _secret = ConfigurationManager.AppSettings[\"Secret\"]; }\n\n        public bool Validate(string token) {\n            return !string.IsNullOrEmpty(token) && token.StartsWith(_secret ?? \"def-\");\n        }\n\n        public string Generate(string uid) {\n            string raw = string.Format(\"{0}:{1}:{2}\", _secret, uid, DateTime.Now.Ticks);\n            return Convert.ToBase64String(System.Text.Encoding.UTF8.GetBytes(raw));\n        }\n\n        public void RunAsync(Action cb) {\n            Func<bool> work = () => true;\n            IAsyncResult r = work.BeginInvoke(ar => { work.EndInvoke(ar); cb(); }, null);\n        }\n    }\n}\n"},
      {name:"DataAccess.cs",path:"webapp/DataAccess.cs",content:"using System;\nusing System.Collections.Generic;\nusing System.Configuration;\nusing System.Data.SqlClient;\n\nnamespace LegacyApp {\n    public class DataAccess : IDisposable {\n        private SqlConnection _c;\n        private static readonly log4net.ILog Log = log4net.LogManager.GetLogger(typeof(DataAccess));\n\n        public DataAccess() {\n            _c = new SqlConnection(ConfigurationManager.ConnectionStrings[\"Default\"].ConnectionString);\n        }\n\n        public List<string> GetAll() {\n            var list = new List<string>();\n            try {\n                _c.Open();\n                var cmd = new SqlCommand(\"SELECT Name FROM Users WHERE Active=1\", _c);\n                var rd = cmd.ExecuteReader();\n                while (rd.Read()) list.Add(rd.GetString(0));\n            } catch (Exception ex) { Log.Error(\"Err\", ex); }\n            finally { if (_c.State == System.Data.ConnectionState.Open) _c.Close(); }\n            return list;\n        }\n\n        public void Create(string n, string e, string r) {\n            var cmd = new SqlCommand(string.Format(\"INSERT INTO Users VALUES('{0}','{1}','{2}')\", n, e, r), _c);\n            _c.Open(); cmd.ExecuteNonQuery(); _c.Close();\n        }\n\n        public void Dispose() { if (_c!=null) { _c.Dispose(); _c=null; } }\n    }\n}\n"},
      {name:"EmailService.cs",path:"webapp/EmailService.cs",content:"using System;\nusing System.Configuration;\nusing System.Net.Mail;\n\nnamespace LegacyApp {\n    public class EmailService {\n        private readonly string _host;\n        public EmailService() { _host = ConfigurationManager.AppSettings[\"Smtp\"] ?? \"localhost\"; }\n\n        public bool Send(string to, string subj, string body) {\n            try {\n                var c = new SmtpClient(_host, 25);\n                var m = new MailMessage(\"no-reply@app.com\", to, subj, body);\n                m.IsBodyHtml = true;\n                c.Send(m);\n                return true;\n            } catch (Exception ex) { Console.WriteLine(ex.Message); return false; }\n        }\n    }\n}\n"}
    ]
  },
  {
    id:"android",name:"App Android Legacy",lang:"java",icon:"\ud83d\udcf1",
    desc:"Android Java con AsyncTask, MVP y XML Views — 4 archivos",difficulty:"advanced",suggest:{to:"Kotlin 2.0",score:"~75"},
    files:[
      {name:"MainActivity.java",path:"app/ui/MainActivity.java",content:"package com.legacy.app;\nimport android.os.Bundle;\nimport android.os.AsyncTask;\nimport android.widget.ListView;\nimport android.widget.Toast;\nimport android.support.v7.app.AppCompatActivity;\nimport java.util.List;\nimport java.util.ArrayList;\n\npublic class MainActivity extends AppCompatActivity {\n    private ListView listView;\n    private UserAdapter adapter;\n    private List<User> users = new ArrayList<>();\n\n    @Override\n    protected void onCreate(Bundle savedInstanceState) {\n        super.onCreate(savedInstanceState);\n        setContentView(R.layout.activity_main);\n        listView = (ListView) findViewById(R.id.user_list);\n        adapter = new UserAdapter(this, users);\n        listView.setAdapter(adapter);\n        new LoadUsersTask().execute(\"https://api.example.com/users\");\n    }\n\n    private class LoadUsersTask extends AsyncTask<String, Integer, List<User>> {\n        @Override\n        protected List<User> doInBackground(String... urls) {\n            try {\n                ApiService api = new ApiService();\n                return api.getUsers(urls[0]);\n            } catch (Exception e) {\n                return new ArrayList<>();\n            }\n        }\n\n        @Override\n        protected void onPostExecute(List<User> result) {\n            users.clear();\n            users.addAll(result);\n            adapter.notifyDataSetChanged();\n            if (result.isEmpty()) {\n                Toast.makeText(MainActivity.this, \"No users\", Toast.LENGTH_SHORT).show();\n            }\n        }\n    }\n\n    @Override\n    protected void onActivityResult(int requestCode, int resultCode, android.content.Intent data) {\n        super.onActivityResult(requestCode, resultCode, data);\n        if (requestCode == 100 && resultCode == RESULT_OK) {\n            new LoadUsersTask().execute(\"https://api.example.com/users\");\n        }\n    }\n}\n"},
      {name:"UserFragment.java",path:"app/ui/UserFragment.java",content:"package com.legacy.app;\nimport android.os.Bundle;\nimport android.view.LayoutInflater;\nimport android.view.View;\nimport android.view.ViewGroup;\nimport android.widget.TextView;\nimport android.widget.Button;\nimport android.widget.ProgressBar;\nimport android.support.v4.app.Fragment;\nimport android.support.v4.content.LocalBroadcastManager;\nimport android.content.IntentFilter;\nimport android.content.BroadcastReceiver;\nimport android.content.Context;\nimport android.content.Intent;\n\npublic class UserFragment extends Fragment {\n    private TextView nameText;\n    private TextView emailText;\n    private Button editBtn;\n    private ProgressBar progress;\n    private UserPresenter presenter;\n\n    private BroadcastReceiver updateReceiver = new BroadcastReceiver() {\n        @Override\n        public void onReceive(Context context, Intent intent) {\n            String userId = intent.getStringExtra(\"user_id\");\n            if (userId != null) presenter.loadUser(userId);\n        }\n    };\n\n    @Override\n    public View onCreateView(LayoutInflater inflater, ViewGroup container, Bundle saved) {\n        View view = inflater.inflate(R.layout.fragment_user, container, false);\n        nameText = (TextView) view.findViewById(R.id.user_name);\n        emailText = (TextView) view.findViewById(R.id.user_email);\n        editBtn = (Button) view.findViewById(R.id.edit_btn);\n        progress = (ProgressBar) view.findViewById(R.id.progress);\n        presenter = new UserPresenter(this);\n        editBtn.setOnClickListener(new View.OnClickListener() {\n            @Override\n            public void onClick(View v) {\n                presenter.onEditClicked();\n            }\n        });\n        return view;\n    }\n\n    @Override\n    public void onResume() {\n        super.onResume();\n        LocalBroadcastManager.getInstance(getContext())\n            .registerReceiver(updateReceiver, new IntentFilter(\"USER_UPDATED\"));\n    }\n\n    @Override\n    public void onPause() {\n        LocalBroadcastManager.getInstance(getContext()).unregisterReceiver(updateReceiver);\n        super.onPause();\n    }\n\n    public void showUser(User user) {\n        nameText.setText(user.getName());\n        emailText.setText(user.getEmail());\n    }\n\n    public void showLoading(boolean show) {\n        progress.setVisibility(show ? View.VISIBLE : View.GONE);\n    }\n}\n"},
      {name:"ApiService.java",path:"app/data/ApiService.java",content:"package com.legacy.app;\nimport java.net.HttpURLConnection;\nimport java.net.URL;\nimport java.io.BufferedReader;\nimport java.io.InputStreamReader;\nimport java.util.List;\nimport java.util.ArrayList;\nimport org.json.JSONArray;\nimport org.json.JSONObject;\n\npublic class ApiService {\n    private static final String BASE_URL = \"https://api.example.com\";\n\n    public List<User> getUsers(String url) throws Exception {\n        HttpURLConnection conn = (HttpURLConnection) new URL(url).openConnection();\n        conn.setRequestMethod(\"GET\");\n        conn.setRequestProperty(\"Content-Type\", \"application/json\");\n        conn.setConnectTimeout(15000);\n        conn.setReadTimeout(15000);\n\n        int code = conn.getResponseCode();\n        if (code != 200) throw new Exception(\"HTTP \" + code);\n\n        BufferedReader reader = new BufferedReader(\n            new InputStreamReader(conn.getInputStream()));\n        StringBuilder sb = new StringBuilder();\n        String line;\n        while ((line = reader.readLine()) != null) sb.append(line);\n        reader.close();\n        conn.disconnect();\n\n        List<User> users = new ArrayList<>();\n        JSONArray arr = new JSONArray(sb.toString());\n        for (int i = 0; i < arr.length(); i++) {\n            JSONObject obj = arr.getJSONObject(i);\n            users.add(new User(\n                obj.getString(\"id\"),\n                obj.getString(\"name\"),\n                obj.getString(\"email\"),\n                obj.optString(\"role\", \"viewer\")\n            ));\n        }\n        return users;\n    }\n\n    public User updateUser(String id, String name, String email) throws Exception {\n        HttpURLConnection conn = (HttpURLConnection) new URL(BASE_URL + \"/users/\" + id).openConnection();\n        conn.setRequestMethod(\"PUT\");\n        conn.setRequestProperty(\"Content-Type\", \"application/json\");\n        conn.setDoOutput(true);\n        String body = String.format(\"{\\\"name\\\":\\\"%s\\\",\\\"email\\\":\\\"%s\\\"}\" , name, email);\n        conn.getOutputStream().write(body.getBytes(\"UTF-8\"));\n        conn.getOutputStream().close();\n\n        if (conn.getResponseCode() != 200) throw new Exception(\"Update failed\");\n        conn.disconnect();\n        return new User(id, name, email, \"viewer\");\n    }\n}\n"},
      {name:"UserAdapter.java",path:"app/ui/UserAdapter.java",content:"package com.legacy.app;\nimport android.content.Context;\nimport android.view.LayoutInflater;\nimport android.view.View;\nimport android.view.ViewGroup;\nimport android.widget.ArrayAdapter;\nimport android.widget.TextView;\nimport android.widget.ImageView;\nimport java.util.List;\n\npublic class UserAdapter extends ArrayAdapter<User> {\n    private LayoutInflater inflater;\n\n    public UserAdapter(Context context, List<User> users) {\n        super(context, 0, users);\n        inflater = LayoutInflater.from(context);\n    }\n\n    @Override\n    public View getView(int position, View convertView, ViewGroup parent) {\n        ViewHolder holder;\n        if (convertView == null) {\n            convertView = inflater.inflate(R.layout.item_user, parent, false);\n            holder = new ViewHolder();\n            holder.name = (TextView) convertView.findViewById(R.id.item_name);\n            holder.email = (TextView) convertView.findViewById(R.id.item_email);\n            holder.role = (TextView) convertView.findViewById(R.id.item_role);\n            holder.avatar = (ImageView) convertView.findViewById(R.id.item_avatar);\n            convertView.setTag(holder);\n        } else {\n            holder = (ViewHolder) convertView.getTag();\n        }\n\n        User user = getItem(position);\n        if (user != null) {\n            holder.name.setText(user.getName());\n            holder.email.setText(user.getEmail());\n            holder.role.setText(user.getRole());\n        }\n        return convertView;\n    }\n\n    static class ViewHolder {\n        TextView name;\n        TextView email;\n        TextView role;\n        ImageView avatar;\n    }\n}\n"}
    ]
  },
];

function detectLang(fn) {
  var ext = "." + fn.split(".").pop().toLowerCase();
  var keys = Object.keys(LANGS);
  for (var i = 0; i < keys.length; i++) {
    if (LANGS[keys[i]].x.indexOf(ext) >= 0) return keys[i];
  }
  return null;
}

function detectVer(lang, code) {
  if (!code || !lang) return {v:null,c:0,s:[]};
  var sg = [], ct = 0;
  var tests = [];
  if (lang === "python") {
    tests = [[/\bprint\s+["']/m,"print stmt"],[/\.iteritems/m,".iteritems"],[/\.has_key/m,".has_key"],[/\bimport\s+urllib2/m,"urllib2"],[/\bimport\s+ConfigParser/m,"ConfigParser"]];
    for (var i=0;i<tests.length;i++) { if (tests[i][0].test(code)) { ct++; sg.push({t:tests[i][1],i:"2.7"}); } }
    if (ct>0) return {v:"2.7",c:Math.min(95,60+ct*8),s:sg};
    return {v:"3.6",c:30,s:[]};
  }
  if (lang === "javascript") {
    tests = [[/\bvar\s+\w+/m,"var"],[/\.prototype\./m,"prototype"]];
    for (var i=0;i<tests.length;i++) { if (tests[i][0].test(code)) { ct++; sg.push({t:tests[i][1],i:"ES5"}); } }
    if (ct>0) return {v:"ES5",c:Math.min(95,60+ct*10),s:sg};
    return {v:"ES6/ES2015",c:40,s:[]};
  }
  if (lang === "java") {
    tests = [[/Collections\.sort/m,"Collections.sort"],[/new\s+SimpleDateFormat/m,"SimpleDateFormat"],[/new\s+Comparator/m,"Comparator"]];
    for (var i=0;i<tests.length;i++) { if (tests[i][0].test(code)) { ct++; sg.push({t:tests[i][1],i:"8"}); } }
    // Android-specific signals
    var andSig = [[/\bAsyncTask\b/m,"AsyncTask"],[/\bAppCompatActivity\b/m,"AppCompat"],[/\bfindViewById\b/m,"findViewById"],[/android\.support\./m,"support lib"],[/\bLocalBroadcastManager\b/m,"LocalBroadcast"],[/\bstartActivityForResult\b/m,"startActivityForResult"]];
    var andCt = 0;
    for (var i=0;i<andSig.length;i++) { if (andSig[i][0].test(code)) { andCt++; sg.push({t:andSig[i][1],i:"Android"}); } }
    return {v:"8",c:ct||andCt?Math.min(95,55+(ct+andCt)*7):40,s:sg};
  }
  if (lang === "csharp") {
    tests = [[/System\.Web/m,"System.Web"],[/ConfigurationManager/m,"ConfigMgr"],[/\blog4net\b/m,"log4net"],[/BeginInvoke/m,"BeginInvoke"]];
    for (var i=0;i<tests.length;i++) { if (tests[i][0].test(code)) { ct++; sg.push({t:tests[i][1],i:".NET FW"}); } }
    if (ct>0) return {v:".NET Framework 4.8",c:Math.min(95,60+ct*8),s:sg};
    return {v:".NET Framework 4.8",c:35,s:[]};
  }
  if (lang === "go") {
    tests = [[/\bgo\s+func/m,"goroutine"],[/\bchan\s/m,"channel"],[/\bany\b/m,"any type"]];
    for (var i=0;i<tests.length;i++) { if (tests[i][0].test(code)) { ct++; sg.push({t:tests[i][1],i:"1.18+"}); } }
    if (/\bgo\s+1\./m.test(code)) return {v:"1.18",c:50,s:sg};
    return {v:ct>0?"1.21":"1.18",c:ct?Math.min(80,50+ct*10):30,s:sg};
  }
  if (lang === "rust") {
    tests = [[/\basync\s+fn/m,"async fn"],[/\bimpl\b/m,"impl"],[/\blet\s+mut\b/m,"mut"]];
    for (var i=0;i<tests.length;i++) { if (tests[i][0].test(code)) { ct++; sg.push({t:tests[i][1],i:"2021"}); } }
    return {v:ct>0?"2021":"2018",c:ct?Math.min(80,50+ct*10):30,s:sg};
  }
  if (lang === "php") {
    tests = [[/\bfn\s*\(/m,"arrow fn"],[/\?\->/m,"nullsafe"],[/\bmatch\s*\(/m,"match"],[/\benum\s+/m,"enum"]];
    for (var i=0;i<tests.length;i++) { if (tests[i][0].test(code)) { ct++; sg.push({t:tests[i][1],i:"8.0+"}); } }
    if (ct>0) return {v:"8.0",c:Math.min(85,55+ct*8),s:sg};
    return {v:"7.4",c:40,s:[]};
  }
  if (lang === "ruby") {
    tests = [[/\bputs\b/m,"puts"],[/\battr_accessor\b/m,"attr"],[/\bdo\s*\|/m,"block"]];
    for (var i=0;i<tests.length;i++) { if (tests[i][0].test(code)) { ct++; sg.push({t:tests[i][1],i:"2.7+"}); } }
    return {v:ct?"3.0":"2.7",c:ct?Math.min(75,45+ct*10):30,s:sg};
  }
  if (lang === "kotlin") {
    // Kotlin 2.0+ signals (K2 compiler features)
    var k2tests = [[/\bvalue\s+class/m,"value class"],[/\bContext\s*Receivers?/m,"context receivers"],[/\.\.<\b/m,"rangeUntil ..<"]];
    for (var i=0;i<k2tests.length;i++) { if (k2tests[i][0].test(code)) { ct++; sg.push({t:k2tests[i][1],i:"2.0+"}); } }
    if (ct>0) return {v:"2.0",c:Math.min(90,60+ct*10),s:sg};
    // Kotlin 1.8-1.9 signals
    var k19tests = [[/\bdata\s+object/m,"data object"],[/\.entries\b/m,"enum entries"]];
    for (var i=0;i<k19tests.length;i++) { if (k19tests[i][0].test(code)) { ct++; sg.push({t:k19tests[i][1],i:"1.9"}); } }
    if (ct>0) return {v:"1.9",c:Math.min(85,55+ct*10),s:sg};
    // Kotlin 1.5-1.7 / general signals
    tests = [[/\bdata\s+class/m,"data class"],[/\bsealed\s+(class|interface)/m,"sealed"],[/\bsuspend\s+fun/m,"suspend fun"],[/\bcompanion\s+object/m,"companion"],[/\bwhen\s*\x28/m,"when expr"],[/\bby\s+lazy/m,"lazy delegate"]];
    for (var i=0;i<tests.length;i++) { if (tests[i][0].test(code)) { ct++; sg.push({t:tests[i][1],i:"1.5+"}); } }
    // Android-specific signals
    var andTests = [[/\bAsyncTask\b/m,"AsyncTask"],[/\bLocalBroadcastManager\b/m,"LocalBroadcast"],[/\bstartActivityForResult\b/m,"startActivityForResult"],[/\bfindViewById\b/m,"findViewById"],[/android\.support\./m,"support library"]];
    for (var i=0;i<andTests.length;i++) { if (andTests[i][0].test(code)) { ct++; sg.push({t:andTests[i][1],i:"Android legacy"}); } }
    if (ct>=4) return {v:"1.5",c:Math.min(90,55+ct*7),s:sg};
    if (ct>0) return {v:"1.7",c:Math.min(80,45+ct*8),s:sg};
    return {v:"1.7",c:35,s:sg};
  }
  return {v:null,c:0,s:[]};
}

function doAnalyze(code, lang, tv) {
  var lg = [], lines = code.split("\n"), lc = lines.length;
  lines.forEach(function(l,i) {
    var n = i+1;
    if (lang==="python") {
      if (/^\s*print\s+[^\x28]/.test(l) && !/^\s*#/.test(l)) lg.push({tp:"error",tx:"Ln "+n+": print sin paréntesis"});
      if (/\.iteritems/.test(l)) lg.push({tp:"error",tx:"Ln "+n+": .iteritems() usar .items()"});
      if (/\.has_key/.test(l)) lg.push({tp:"error",tx:"Ln "+n+": .has_key() usar in"});
      if (/\bimport\s+urllib2/.test(l)) lg.push({tp:"error",tx:"Ln "+n+": urllib2 usar urllib.request"});
      if (/\bimport\s+ConfigParser/.test(l)) lg.push({tp:"error",tx:"Ln "+n+": ConfigParser usar configparser"});
      if (/\bbasestring\b/.test(l)) lg.push({tp:"error",tx:"Ln "+n+": basestring usar str"});
    }
    if (lang==="javascript") {
      if (/\bvar\s+\w+/.test(l)) lg.push({tp:"warn",tx:"Ln "+n+": var usar const/let"});
      if (/\.prototype\./.test(l)) lg.push({tp:"warn",tx:"Ln "+n+": prototype usar class"});
    }
    if (lang==="java") {
      if (/Collections\.sort/.test(l)) lg.push({tp:"warn",tx:"Ln "+n+": Collections.sort usar list.sort()"});
      if (/new\s+SimpleDateFormat/.test(l)) lg.push({tp:"warn",tx:"Ln "+n+": SimpleDateFormat usar java.time"});
      if (/new\s+Comparator/.test(l)) lg.push({tp:"warn",tx:"Ln "+n+": Comparator usar lambda"});
    }
    if (lang==="csharp") {
      var nc = tv && (tv.indexOf(".NET 6")>=0||tv.indexOf(".NET 8")>=0||tv.indexOf("Core")>=0);
      if (/System\.Web/.test(l) && nc) lg.push({tp:"error",tx:"Ln "+n+": System.Web no existe en .NET Core"});
      if (/ConfigurationManager/.test(l) && nc) lg.push({tp:"error",tx:"Ln "+n+": ConfigManager usar IConfiguration"});
      if (/BeginInvoke/.test(l)) lg.push({tp:"error",tx:"Ln "+n+": BeginInvoke usar async/await"});
      if (/log4net/.test(l)) lg.push({tp:"warn",tx:"Ln "+n+": log4net usar ILogger"});
    }
    if (lang==="kotlin"||lang==="java") {
      // Android deprecated APIs
      if (/\bAsyncTask\b/.test(l)) lg.push({tp:"error",tx:"Ln "+n+": AsyncTask deprecated \u2192 Coroutines + viewModelScope"});
      if (/\bLocalBroadcastManager\b/.test(l)) lg.push({tp:"error",tx:"Ln "+n+": LocalBroadcastManager deprecated \u2192 SharedFlow/LiveData"});
      if (/\bstartActivityForResult\b/.test(l)) lg.push({tp:"error",tx:"Ln "+n+": startActivityForResult deprecated \u2192 ActivityResultContracts"});
      if (/\bonActivityResult\b/.test(l)&&!/super/.test(l)) lg.push({tp:"error",tx:"Ln "+n+": onActivityResult deprecated \u2192 registerForActivityResult"});
      if (/\bIntentService\b/.test(l)) lg.push({tp:"error",tx:"Ln "+n+": IntentService deprecated \u2192 WorkManager"});
      if (/android\.support\./.test(l)) lg.push({tp:"error",tx:"Ln "+n+": android.support.* \u2192 AndroidX (androidx.*)"});
      if (/\bfindViewById\b/.test(l)) lg.push({tp:"warn",tx:"Ln "+n+": findViewById \u2192 ViewBinding o Compose"});
      if (/\bButterKnife\b|\bBindView\b/.test(l)) lg.push({tp:"error",tx:"Ln "+n+": ButterKnife deprecated \u2192 ViewBinding"});
      if (/new\s+Thread\b/.test(l)) lg.push({tp:"warn",tx:"Ln "+n+": new Thread() \u2192 Coroutines o ExecutorService"});
      if (/\bHandler\s*\x28/.test(l)&&/Looper/.test(l)) lg.push({tp:"warn",tx:"Ln "+n+": Handler+Looper \u2192 withContext(Dispatchers.Main)"});
      if (/\bArrayAdapter\b/.test(l)) lg.push({tp:"warn",tx:"Ln "+n+": ArrayAdapter/ListView \u2192 RecyclerView+ListAdapter o LazyColumn"});
      if (/\bSharedPreferences\b/.test(l)) lg.push({tp:"warn",tx:"Ln "+n+": SharedPreferences \u2192 DataStore (Jetpack)"});
      if (/\bEventBus\b/.test(l)) lg.push({tp:"warn",tx:"Ln "+n+": EventBus \u2192 SharedFlow/StateFlow"});
      // Kotlin-specific modernization
      if (lang==="kotlin") {
        if (/\.subscribe\s*\x28/.test(l)&&!/\/\//.test(l)) lg.push({tp:"warn",tx:"Ln "+n+": RxJava .subscribe() \u2192 Flow .collect { }"});
        if (/\bGlobalScope\b/.test(l)) lg.push({tp:"error",tx:"Ln "+n+": GlobalScope \u2192 viewModelScope/lifecycleScope (structured concurrency)"});
        if (/\brunBlocking\b/.test(l)&&!/test/i.test(l)) lg.push({tp:"warn",tx:"Ln "+n+": runBlocking en producción \u2192 suspend fun"});
      }
    }
  });
  var e = lg.filter(function(x){return x.tp==="error"}).length;
  var w = lg.filter(function(x){return x.tp==="warn"}).length;
  return {ok:e===0,logs:lg,stats:{e:e,w:w,l:lc}};
}

async function doDeepAnalysis(origFiles,migratedResults,sl,sv,tl,tv,mid,lang) {
  var sn=(LANGS[sl]||{}).n||sl, tn=(LANGS[tl]||{}).n||tl;
  var lnames={es:"Español",en:"English",pt:"Português"};
  var ln=lnames[lang]||"Español";
  var origManifest=origFiles.map(function(f){return "### "+f.name+(f.path?" ("+f.path+")":"")+"\n```\n"+f.content+"\n```"}).join("\n\n");
  var migManifest=migratedResults.map(function(r){var dn=r.targetName||r.name;return "### "+dn+(r.targetPath?" ("+r.targetPath+")":"")+"\n```\n"+r.migrated+"\n```"}).join("\n\n");
  var sys="You are a STRICT senior architect reviewing a "+sn+" "+sv+"→"+tn+" "+tv+" migration ("+migratedResults.length+" files). Respond in "+ln+".\n\nAnalyze 8 layers INDEPENDENTLY with concrete findings per file:\n1) Architecture (15%) 2) Cross-file deps (10%) 3) Async model (15%) 4) Security (20%) 5) Error handling (10%) 6) Types/contracts (10%) 7) Data flow (10%) 8) API preservation (10%)\n\n"+SCORING_RUBRIC+"\n\nScore each layer first. Final score = weighted average. Show math.\n\nRespond ONLY JSON:\n{\"score\":0-100,\"scoreBreakdown\":\"weighted math\",\"layers\":[{\"name\":\"...\",\"score\":0-100,\"status\":\"pass|warn|fail\",\"detail\":\"1-2 sentences\"}],\"critical\":[{\"files\":[\"file.ext\"],\"category\":\"security|architecture|async|types|dataflow\",\"msg\":\"...\",\"fix\":\"fix\"}],\"improvements\":[{\"files\":[\"file.ext\"],\"category\":\"...\",\"msg\":\"...\",\"suggestion\":\"...\"}],\"strengths\":[\"...\"],\"summary\":\"2-3 sentences\"}";
  var usr="ORIGINAL CODEBASE ("+sn+" "+sv+"):\n"+origManifest+"\n\n===\n\nMIGRATED CODEBASE ("+tn+" "+tv+"):\n"+migManifest+"\n\nDeep SYSTEM-LEVEL analysis. Score each layer independently, compute weighted average. Be strict — typical migration scores 65-80. ALL text in "+ln+". Respond ONLY JSON.";
  try {
    var txt=await callClaude(sys,usr,mid,3000,{timeout:60000});
    var cl=safeParseJSON(txt);
    if(!cl)throw new Error("Invalid JSON response");
    // Same JS-side recalculation as integration check
    if (cl.layers&&cl.layers.length>=6) {
      var weights={architecture:15,"cross-file deps":10,"cross-file":10,async:15,"async model":15,security:20,errors:10,"error handling":10,types:10,"types/contracts":10,dataflow:10,"data flow":10,idiomatic:10,"api preservation":10,imports:10};
      var wSum=0, wTotal=0;
      cl.layers.forEach(function(ly){
        var key=(ly.name||"").toLowerCase().replace(/[^a-z /\-]/g,"");
        var w=weights[key]||10;
        wSum+=(ly.score||0)*w;
        wTotal+=w;
      });
      var derived=wTotal>0?Math.round(wSum/wTotal):cl.score;
      if (Math.abs(derived-(cl.score||0))>8) {
        cl.scoreBreakdown=(cl.scoreBreakdown||"")+" [Recalculated: model said "+cl.score+", layers give "+derived+"]";
        cl.score=derived;
      }
    }
    return {ok:true,analysis:cl};
  } catch(e) { return {ok:false,error:e.message}; }
}


// ═══ Android Pre-Migration Report Generator ═══
async function generateAndroidReport(files, sl, sv, tl, tv, mid, lang) {
  var sn=(LANGS[sl]||{}).n||sl, tn=(LANGS[tl]||{}).n||tl;
  var lnames={es:"Español",en:"English",pt:"Português"};
  var ln=lnames[lang]||"Español";
  var codeManifest=files.map(function(f){return "### "+f.name+(f.path?" ("+f.path+")":"")+"\n```\n"+f.content+"\n```"}).join("\n\n");
  
  var sys="You are a Senior Android Architect performing a comprehensive pre-migration analysis of an Android codebase. The migration is from "+sn+" "+sv+" to "+tn+" "+tv+". Respond in "+ln+".\n\nAnalyze the codebase across these dimensions:\n\n1. **DEPRECATED APIs**: List every deprecated Android API found, its replacement, and migration effort\n2. **ARCHITECTURE**: Current pattern (MVC/MVP/MVVM/none) and target architecture recommendation\n3. **UI FRAMEWORK**: XML Views vs Compose readiness, migration path\n4. **ASYNC MODEL**: AsyncTask/Thread/RxJava/Handler patterns → Coroutines migration\n5. **DEPENDENCY INJECTION**: Current DI approach → Hilt recommendation\n6. **DATA LAYER**: DB/SharedPrefs/Network patterns → Room/DataStore/Retrofit\n7. **SECURITY**: Hardcoded secrets, unvalidated inputs, insecure network calls\n8. **MODULARIZATION**: Current module structure, recommended module boundaries\n9. **LIBRARY UPDATES**: Dependencies that need updating with recommended versions\n10. **GRADLE/BUILD**: Build config modernization (Kotlin DSL, version catalogs)\n\nFor each finding, include:\n- File and line reference\n- Current pattern\n- Target pattern\n- Impact: critical/major/minor\n- Effort: high/medium/low\n- Priority order for migration\n\nProduce a REFACTORING PLAN with ordered phases:\n- Phase 1: Foundation (AndroidX, DI setup, base classes)\n- Phase 2: Architecture (ViewModel, Repository, UseCases)\n- Phase 3: Async (Coroutines migration)\n- Phase 4: UI (Compose migration for key screens)\n- Phase 5: Testing & Polish\n\nRespond ONLY valid JSON:\n{\"summary\":\"2-3 paragraph executive summary\",\"architecture\":{\"current\":\"...\",\"target\":\"...\",\"effort\":\"high|medium|low\"},\"breaches\":[{\"category\":\"deprecated|architecture|security|async|ui|di|data|gradle\",\"file\":\"...\",\"line\":0,\"current\":\"what exists now\",\"target\":\"what it should become\",\"impact\":\"critical|major|minor\",\"effort\":\"high|medium|low\"}],\"refactorPlan\":[{\"phase\":1,\"name\":\"...\",\"description\":\"...\",\"tasks\":[\"...\"],\"estimatedEffort\":\"...\"}],\"libraryUpdates\":[{\"current\":\"lib:version\",\"recommended\":\"lib:newversion\",\"breaking\":true|false}],\"modularization\":{\"current\":\"...\",\"recommended\":[{\"module\":\"...\",\"contents\":[\"...\"]}]},\"riskScore\":0-100,\"readinessScore\":0-100}";
  
  var usr="ANDROID CODEBASE ("+sn+" "+sv+"):\n"+codeManifest+"\n\nPerform EXHAUSTIVE pre-migration analysis. Be specific with file:line references. ALL text in "+ln+". Respond ONLY JSON.";
  
  try {
    var txt=await callClaude(sys,usr,mid,4000,{timeout:75000});
    var cl=safeParseJSON(txt);
    if(!cl)throw new Error("Invalid JSON response");
    return {ok:true,report:cl};
  } catch(e) { return {ok:false,error:e.message}; }
}

function generateReportHTML(report, files, sl, sv, tl, tv, t) {
  var sn=(LANGS[sl]||{}).n||sl, tn=(LANGS[tl]||{}).n||tl;
  var r=report;
  var impactColor=function(imp){return imp==="critical"?"#dc2626":imp==="major"?"#d97706":"#059669"};
  var html="<!DOCTYPE html><html><head><meta charset=\"utf-8\"><title>MigraOps - "+t.andReport+"</title>";
  html+="<style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:system-ui,sans-serif;background:#f8fafc;color:#0f172a;padding:40px}";
  html+=".container{max-width:900px;margin:0 auto}.header{background:linear-gradient(135deg,#0a2463,#1e3a6e);color:#fff;padding:30px;border-radius:12px;margin-bottom:24px}";
  html+="h1{font-size:24px;margin-bottom:8px}h2{font-size:18px;color:#0a2463;margin:20px 0 10px;border-bottom:2px solid #e2e8f0;padding-bottom:6px}h3{font-size:14px;margin:12px 0 6px}";
  html+=".card{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:16px;margin-bottom:12px;box-shadow:0 1px 3px rgba(0,0,0,.04)}";
  html+=".badge{display:inline-block;padding:2px 8px;border-radius:12px;font-size:11px;font-weight:700}";
  html+=".badge-critical{background:#fef2f2;color:#dc2626}.badge-major{background:#fffbeb;color:#d97706}.badge-minor{background:#f0fdf4;color:#059669}";
  html+=".grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}";
  html+=".score-circle{width:60px;height:60px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;color:#fff}";
  html+=".phase{border-left:3px solid #1d4ed8;padding-left:12px;margin-bottom:12px}";
  html+=".breach-row{padding:8px;border-bottom:1px solid #f1f5f9;font-size:13px}";
  html+=".footer{text-align:center;margin-top:30px;font-size:11px;color:#94a3b8}";
  html+="table{width:100%;border-collapse:collapse;font-size:12px}th{background:#f8fafc;text-align:left;padding:6px 8px;font-weight:700}td{padding:6px 8px;border-bottom:1px solid #f1f5f9}";
  html+="</style></head><body><div class=\"container\">";
  
  // Header
  html+="<div class=\"header\"><h1>\ud83d\udcf1 MigraOps — "+t.andReport+"</h1>";
  html+="<p>"+sn+" "+sv+" \u2192 "+tn+" "+tv+" | "+files.length+" archivos | "+(new Date()).toLocaleDateString()+"</p></div>";
  
  // Scores
  html+="<div class=\"grid\"><div class=\"card\"><h3>"+t.andBreach+" Risk Score</h3>";
  html+="<div class=\"score-circle\" style=\"background:"+(r.riskScore>70?"#dc2626":r.riskScore>40?"#d97706":"#059669")+"\">"+(r.riskScore||0)+"</div></div>";
  html+="<div class=\"card\"><h3>Readiness Score</h3>";
  html+="<div class=\"score-circle\" style=\"background:"+(r.readinessScore>=70?"#059669":r.readinessScore>=40?"#d97706":"#dc2626")+"\">"+(r.readinessScore||0)+"</div></div></div>";
  
  // Summary
  if(r.summary){html+="<div class=\"card\"><h2>"+t.summary+"</h2><p style=\"font-size:13px;line-height:1.6\">"+r.summary+"</p></div>";}
  
  // Architecture
  if(r.architecture){html+="<div class=\"card\"><h2>"+t.andArch+"</h2><div class=\"grid\"><div><h3>"+t.andPattern+"</h3><p>"+r.architecture.current+"</p></div><div><h3>"+t.andTarget+"</h3><p>"+r.architecture.target+"</p></div></div></div>";}
  
  // Breaches table
  if(r.breaches&&r.breaches.length){
    html+="<div class=\"card\"><h2>"+t.andBreach+" ("+r.breaches.length+")</h2><table><tr><th>"+t.andPriority+"</th><th>Archivo</th><th>"+t.andPattern+"</th><th>"+t.andTarget+"</th><th>"+t.andImpact+"</th></tr>";
    r.breaches.forEach(function(b){
      html+="<tr><td><span class=\"badge badge-"+b.impact+"\">"+b.impact+"</span></td><td style=\"font-family:monospace\">"+b.file+(b.line?":"+b.line:"")+"</td><td>"+b.current+"</td><td>"+b.target+"</td><td>"+b.effort+"</td></tr>";
    });
    html+="</table></div>";
  }
  
  // Refactor Plan
  if(r.refactorPlan&&r.refactorPlan.length){
    html+="<div class=\"card\"><h2>"+t.andRefactor+"</h2>";
    r.refactorPlan.forEach(function(p){
      html+="<div class=\"phase\"><h3>Fase "+p.phase+": "+p.name+"</h3><p style=\"font-size:12px;color:#475569\">"+p.description+"</p><ul style=\"font-size:12px;margin:6px 0 6px 16px\">";
      if(p.tasks)p.tasks.forEach(function(t2){html+="<li>"+t2+"</li>"});
      html+="</ul><p style=\"font-size:11px;color:#94a3b8\">"+t.andEffort+": "+p.estimatedEffort+"</p></div>";
    });
    html+="</div>";
  }
  
  // Library Updates
  if(r.libraryUpdates&&r.libraryUpdates.length){
    html+="<div class=\"card\"><h2>"+t.andLibs+"</h2><table><tr><th>Actual</th><th>Recomendado</th><th>Breaking</th></tr>";
    r.libraryUpdates.forEach(function(l){
      html+="<tr><td style=\"font-family:monospace\">"+l.current+"</td><td style=\"font-family:monospace\">"+l.recommended+"</td><td>"+(l.breaking?"\u26a0\ufe0f Si":"\u2705 No")+"</td></tr>";
    });
    html+="</table></div>";
  }
  
  // Modularization
  if(r.modularization){
    html+="<div class=\"card\"><h2>"+t.andModular+"</h2>";
    html+="<h3>Actual: "+r.modularization.current+"</h3>";
    if(r.modularization.recommended){
      html+="<div class=\"grid\">";
      r.modularization.recommended.forEach(function(m){
        html+="<div style=\"padding:8px;background:#f8fafc;border-radius:8px;border:1px solid #e2e8f0\"><b>"+m.module+"</b><ul style=\"font-size:11px;margin:4px 0 0 12px\">";
        if(m.contents)m.contents.forEach(function(c){html+="<li>"+c+"</li>"});
        html+="</ul></div>";
      });
      html+="</div>";
    }
    html+="</div>";
  }
  
  html+="<div class=\"footer\">MigraOps v4.4 — SII Group Chile | Generado: "+(new Date()).toISOString()+"</div>";
  html+="</div></body></html>";
  return html;
}

async function callClaude(sys,usr,mid,mt,opts) {
  var o=opts||{};
  if (_cancelled) throw new Error("Migration cancelled");
  var maxRetries=o.retries!==undefined?o.retries:0;
  var timeout=o.timeout||60000; // 60s default — no call should hang
  for (var attempt=0;attempt<=maxRetries;attempt++) {
    if (_cancelled) throw new Error("Migration cancelled");
    var controller=new AbortController();
    _activeController=controller; // expose so cancel button can abort
    var timer=setTimeout(function(){controller.abort()},timeout);
    try {
      var r = await fetch("/api/claude",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:mid||"claude-sonnet-4-20250514",max_tokens:mt||4000,system:sys,messages:[{role:"user",content:usr}]}),
        signal:controller.signal
      });
      clearTimeout(timer);
      _activeController=null;
      if (_cancelled) throw new Error("Migration cancelled");
      if (r.status===529||r.status===503) { if(attempt<maxRetries){await new Promise(function(ok){setTimeout(ok,2000)});continue;} throw new Error("API overloaded ("+r.status+")"); }
      if (!r.ok) throw new Error("API "+r.status);
      var d = await r.json();
      if (d.usage) { _tks.i+=(d.usage.input_tokens||0); _tks.o+=(d.usage.output_tokens||0); _tks.calls++; _tks.last={i:d.usage.input_tokens||0,o:d.usage.output_tokens||0}; }
      return d.content.map(function(b){return b.type==="text"?b.text:""}).filter(Boolean).join("\n");
    } catch(e) {
      clearTimeout(timer);
      _activeController=null;
      if (_cancelled) throw new Error("Migration cancelled");
      if (e.name==="AbortError") {
        if (attempt<maxRetries) continue;
        throw new Error("Timeout after "+Math.round(timeout/1000)+"s");
      }
      if (attempt<maxRetries) continue;
      throw e;
    }
  }
  throw new Error("Max retries exceeded");
}

// ═══ PHASE A: Codebase Analysis — understand the app before touching anything ═══
async function doCodebaseAnalysis(files,sl,sv,tl,tv,mid) {
  var sn=(LANGS[sl]||{}).n||sl, tn=(LANGS[tl]||{}).n||tl;
  var isCross=sl!==tl;
  var manifest=files.map(function(f){return "### "+f.name+(f.path?" ("+f.path+")":"")+"\n```\n"+f.content+"\n```"}).join("\n\n");
  
  var crossBlock="";
  if (isCross) {
    var tgtMod=MODULE_CONVENTIONS[tl]||{};
    crossBlock="\n\nCROSS-LANGUAGE ("+sn+"→"+tn+"): Output uses "+tgtMod.system+", "+tgtMod.naming+". Include 'fileMapping' mapping each source file to its target name/extension.";
  }
  
  var fileMappingSchema=isCross?",\"fileMapping\":[{\"source\":\"original.py\",\"target\":\"original.js\",\"targetPath\":\"path/original.js\",\"notes\":\"module system changes\"}]":"";
  
  var sys="You are a Principal Architect performing pre-migration analysis. Analyze this "+sn+" "+sv+" codebase that will be migrated to "+tn+" "+tv+". Map the ENTIRE system before any code is changed."+crossBlock+"\n\nFor EACH file, provide DETAILED migration notes:\n- List EVERY deprecated API call with its exact modern replacement\n- List EVERY import that needs to change and what it changes to\n- Identify async patterns (callbacks, promises, sync I/O) and the target async model\n- Note error handling patterns and how they map to "+tn+"\n- Identify class/function signatures that will change\n- Flag data structures that cross file boundaries\n\nCRITICAL: For each file, count processing signals in 'processingHints'. These DIRECTLY control the AI processing budget:\n- deprecatedAPIs: count of deprecated/legacy API calls that need replacement\n- asyncChanges: count of async pattern migrations (callbacks→promises, sync→async, etc.)\n- importChanges: count of import/require statements that need to change\n- structuralChanges: count of class/interface/inheritance changes\n- typeChanges: count of type system changes (adding types, changing generics, etc.)\n- errorHandling: count of try/catch/exception pattern changes\n- totalSignals: sum of all above — this determines how much processing power each file gets\n\nBe ACCURATE with counts — overcounting wastes resources, undercounting produces incomplete migrations.\n\nRespond ONLY valid JSON:\n{\"purpose\":\"what this app/service does\",\"architecture\":\"pattern (MVC/layered/microservice/etc)\",\"files\":[{\"name\":\"...\",\"role\":\"what this file does\",\"exports\":[\"public APIs/classes/functions\"],\"imports\":[\"what it depends on\"],\"migrationNotes\":\"DETAILED: every API change, every pattern shift, every import change\",\"complexity\":\"simple|moderate|complex\",\"estimatedChanges\":0,\"processingHints\":{\"deprecatedAPIs\":0,\"asyncChanges\":0,\"importChanges\":0,\"structuralChanges\":0,\"typeChanges\":0,\"errorHandling\":0,\"totalSignals\":0}}],\"dependencies\":[{\"from\":\"file\",\"to\":\"file\",\"type\":\"import|call|inherit|config\",\"detail\":\"...\"}],\"criticalPaths\":[\"sequence of calls that must work together\"],\"risks\":[{\"area\":\"...\",\"detail\":\"...\",\"severity\":\"high|medium|low\"}],\"migrationOrder\":[\"files in optimal migration order\"],\"sharedContracts\":[\"interfaces/types/schemas that span multiple files\"]"+fileMappingSchema+"}";
  var usr="Analyze this "+sn+" "+sv+" codebase ("+files.length+" files, "+files.reduce(function(s,f){return s+f.content.split("\n").length},0)+" total lines):\n\n"+manifest+"\n\nProvide DETAILED per-file migration notes. Each file's migrationNotes should be 3-5 sentences covering every API change, import change, and pattern migration needed.";
  try {
    var txt=await callClaude(sys,usr,mid,4000,{timeout:60000});
    var cl=safeParseJSON(txt);
    if(!cl)throw new Error("Invalid JSON response");
    return {ok:true,analysis:cl,isCross:isCross};
  } catch(e) { return {ok:false,error:e.message,isCross:isCross}; }
}

// ═══ PHASE B: Per-file Migration with codebase + already-migrated context ═══
// ═══ PHASE B (pre-step): Per-file migration plan — deep analysis of ONE file ═══
async function doFilePlan(code,fn,sl,sv,tl,tv,mid,cbCtx,alreadyMigrated,targetFileName,cap) {
  var sn=(LANGS[sl]||{}).n||sl, tn=(LANGS[tl]||{}).n||tl;
  var isCross=sl!==tl;
  var lineCount=code.split("\n").length;

  // Context from codebase analysis
  var archCtx="";
  if (cbCtx&&cbCtx.ok) {
    var a=cbCtx.analysis;
    var fileInfo=(a.files||[]).find(function(f){return fn.indexOf(f.name)>=0});
    archCtx="\nApplication: "+a.purpose+". Architecture: "+a.architecture+".";
    if (fileInfo) archCtx+="\nFile role: "+fileInfo.role+". High-level notes: "+fileInfo.migrationNotes;
    if (a.sharedContracts&&a.sharedContracts.length) archCtx+="\nShared contracts: "+a.sharedContracts.join("; ");
  }

  // Paradigm context for cross-language — inject MORE mappings for complex files
  var paradigmCtx="";
  if (isCross) {
    var pMap=getParadigmMap(sl,tl);
    if (pMap) {
      var mapSlice=cap?cap.paradigmSlice:10;
      paradigmCtx="\n\nParadigm mappings ("+pMap.title+"):";
      paradigmCtx+="\nStdlib: "+pMap.stdlib.slice(0,mapSlice).join("; ");
      paradigmCtx+="\nPatterns: "+pMap.patterns.slice(0,mapSlice).join("; ");
      paradigmCtx+="\nModule system: "+pMap.modules.join("; ");
      if (pMap.async) paradigmCtx+="\nAsync: "+pMap.async.slice(0,Math.min(mapSlice,8)).join("; ");
      if (pMap.versionNotes) paradigmCtx+="\nVersion notes: "+pMap.versionNotes.slice(0,6).join("; ");
    }
  }

  // Already migrated sibling exports (brief)
  var siblingCtx="";
  if (alreadyMigrated&&alreadyMigrated.length) {
    siblingCtx="\n\nAlready migrated siblings:\n"+alreadyMigrated.map(function(m){
      var exports=(m.migrated.match(/^export\s+.*/gm)||m.migrated.match(/^(?:public|module\.exports).*/gm)||[]).slice(0,5);
      return "- "+(m.targetName||m.name)+": "+exports.join("; ");
    }).join("\n");
  }

  var sys="You are a migration planner. Analyze this ONE "+sn+" "+sv+" file ("+lineCount+" lines) and produce a CONCRETE migration recipe for "+tn+" "+tv+". Do NOT write any code — only the plan."+archCtx+paradigmCtx+siblingCtx+"\n\nFor EACH section of the file, list:\n1) Line ranges and what they do\n2) EXACT changes needed (old API call \u2192 new API call, old pattern \u2192 new pattern)\n3) Import changes (what to remove, what to add)\n4) Async model changes (callbacks \u2192 promises \u2192 async/await)\n5) Error handling changes\n6) Data structure changes\n7) Any cross-file dependency considerations\n\nBe SPECIFIC: 'line 5: urllib2.urlopen(url) \u2192 const resp = await fetch(url)' not 'update HTTP calls'\n\nRespond ONLY JSON:\n{\"complexity\":\"simple|moderate|complex\",\"totalChanges\":0,\"sections\":[{\"lines\":\"1-10\",\"purpose\":\"imports\",\"changes\":[\"specific change 1\",\"specific change 2\"]},{\"lines\":\"12-25\",\"purpose\":\"class definition\",\"changes\":[\"...\"]}],\"importPlan\":{\"remove\":[\"old imports\"],\"add\":[\"new imports\"]},\"asyncPlan\":\"description of async model migration\",\"riskAreas\":[\"specific risks\"],\"estimatedOutputLines\":0}";

  var usr="Plan the migration of this "+sn+" "+sv+" file to "+tn+" "+tv+":\n\nFile: "+fn+(targetFileName?" \u2192 "+targetFileName:"")+"\n```\n"+code+"\n```\n\nProduce a line-by-line migration recipe. Be specific — exact API replacements, exact import changes. JSON only.";

  try {
    // Use capacity-driven tokens/timeout, fallback to line-based
    var planTk=cap?cap.planTokens:Math.min(3000,Math.max(1500,lineCount*30));
    var planTo=cap?cap.planTimeout:45000;
    var txt=await callClaude(sys,usr,mid,planTk,{timeout:planTo,retries:0});
    var parsed=safeParseJSON(txt);
    if(!parsed)throw new Error("Invalid JSON response");
    return {ok:true,plan:parsed};
  } catch(e) { return {ok:false,error:e.message}; }
}

async function doMigrate(code,fn,sl,sv,tl,tv,mid,pr,cbCtx,alreadyMigrated,targetFileName,allFileMap,filePlan,cap) {
  var sn=(LANGS[sl]||{}).n||sl, tn=(LANGS[tl]||{}).n||tl;
  var isCross=sl!==tl;

  // Build context from codebase analysis — RICH context for better first-pass quality
  var ctxBlock="";
  var fileComplexity="moderate";
  if (cbCtx&&cbCtx.ok) {
    var a=cbCtx.analysis;
    var fileInfo=(a.files||[]).find(function(f){return fn.indexOf(f.name)>=0});
    ctxBlock="\n\n=== CODEBASE CONTEXT ===\nApplication: "+a.purpose+"\nArchitecture: "+a.architecture;
    if (fileInfo) {
      ctxBlock+="\nThis file's role: "+fileInfo.role;
      ctxBlock+="\nExports: "+(fileInfo.exports||[]).join(", ");
      ctxBlock+="\nDependencies: "+(fileInfo.imports||[]).join(", ");
      fileComplexity=fileInfo.complexity||"moderate";
    }
    if (a.sharedContracts&&a.sharedContracts.length) ctxBlock+="\nShared contracts to preserve: "+a.sharedContracts.join("; ");
    var deps=(a.dependencies||[]).filter(function(d){return fn.indexOf(d.from)>=0||fn.indexOf(d.to)>=0});
    if (deps.length) ctxBlock+="\nDependency connections: "+deps.map(function(d){return d.from+" depends on "+d.to+" ("+d.type+": "+d.detail+")"}).join("; ");
    if (a.criticalPaths&&a.criticalPaths.length) {
      var relevantPaths=a.criticalPaths.filter(function(cp){return cp.indexOf(fn.replace(/\.[^.]+$/,""))>=0});
      if (relevantPaths.length) ctxBlock+="\nCritical paths involving this file: "+relevantPaths.join("; ");
    }
    ctxBlock+="\n=== END CONTEXT ===";
  }

  // Inject per-file migration plan (from doFilePlan) — this is the KEY quality driver
  var planBlock="";
  if (filePlan&&filePlan.ok&&filePlan.plan) {
    var fp=filePlan.plan;
    fileComplexity=fp.complexity||fileComplexity;
    planBlock="\n\n=== MIGRATION RECIPE FOR THIS FILE ("+fp.totalChanges+" changes planned) ===";
    if (fp.importPlan) {
      planBlock+="\nIMPORTS: Remove: "+(fp.importPlan.remove||[]).join(", ")+". Add: "+(fp.importPlan.add||[]).join(", ");
    }
    if (fp.asyncPlan) planBlock+="\nASYNC MODEL: "+fp.asyncPlan;
    if (fp.sections&&fp.sections.length) {
      planBlock+="\n\nSECTION-BY-SECTION PLAN:";
      fp.sections.forEach(function(sec){
        planBlock+="\n[Lines "+sec.lines+" — "+sec.purpose+"]:";
        (sec.changes||[]).forEach(function(ch){planBlock+="\n  • "+ch});
      });
    }
    if (fp.riskAreas&&fp.riskAreas.length) planBlock+="\n\nRISK AREAS: "+fp.riskAreas.join("; ");
    planBlock+="\n=== END RECIPE ===";
    planBlock+="\n\nEXECUTE THIS RECIPE PRECISELY. Apply EVERY change listed above. Do not skip any section.";
  }

  // Cross-language: add file mapping, module system, AND paradigm mapping instructions
  var crossBlock="";
  if (isCross&&allFileMap) {
    var tgtMod=MODULE_CONVENTIONS[tl]||{};
    crossBlock="\n\nCROSS-LANGUAGE: Output file: "+targetFileName+". Files: "+allFileMap.map(function(m){return m.source+"→"+m.target}).join(", ")+". Use "+tn+" module system ("+tgtMod.system+"). Imports MUST use "+TARGET_EXT[tl]+" filenames.";
    // Add concrete paradigm mapping — scale depth by capacity profile
    var pMap=getParadigmMap(sl,tl);
    if (pMap) {
      var mapDepth=cap?cap.paradigmSlice:12;
      if (cap&&cap.tier>=3) mapDepth=999; // complex: inject ALL mappings
      crossBlock+="\n\n=== PARADIGM MAPPING ("+pMap.title+") ===";
      crossBlock+="\nSTDLIB TRANSLATIONS:\n"+pMap.stdlib.slice(0,mapDepth).map(function(s){return "\u2022 "+s}).join("\n");
      crossBlock+="\nPATTERN TRANSLATIONS:\n"+pMap.patterns.slice(0,mapDepth).map(function(s){return "\u2022 "+s}).join("\n");
      crossBlock+="\nMODULE SYSTEM:\n"+pMap.modules.map(function(s){return "\u2022 "+s}).join("\n");
      if (pMap.async) crossBlock+="\nASYNC MODEL:\n"+pMap.async.map(function(s){return "\u2022 "+s}).join("\n");
      if (pMap.types) crossBlock+="\nTYPE SYSTEM:\n"+pMap.types.map(function(s){return "\u2022 "+s}).join("\n");
      if (pMap.versionNotes) crossBlock+="\nVERSION-SPECIFIC ("+tv+"):\n"+pMap.versionNotes.map(function(s){return "\u2022 "+s}).join("\n");
      crossBlock+="\n=== END PARADIGM MAPPING ===";
      crossBlock+="\n\nAPPLY THESE MAPPINGS CONCRETELY. Do NOT leave any "+sn+" patterns \u2014 translate EVERYTHING to idiomatic "+tn+" "+tv+".";
    }
  }

  // Pass already-migrated sibling files — use TARGET filenames in cross-language
  var siblingBlock="";
  if (alreadyMigrated&&alreadyMigrated.length) {
    var summaries=alreadyMigrated.map(function(m){
      var code=m.migrated;
      var lines=code.split("\n");
      var keyLines=[];
      lines.forEach(function(ln){
        var t=ln.trim();
        if (!t||t.startsWith("//")||t.startsWith("#")||t.startsWith("*")) return;
        if (/^(import |from |require|using |package )/.test(t)) { keyLines.push(ln); return; }
        if (/^(export |module\.exports|exports\.)/.test(t)) { keyLines.push(ln); return; }
        if (/^(public |private |protected |class |def |function |async |const |let |var |interface |enum |record |sealed )/.test(t)) {
          keyLines.push(ln);
        }
      });
      var displayName=m.targetName||m.name;
      return "### "+displayName+" [ALREADY MIGRATED — key signatures]\n```\n"+keyLines.join("\n")+"\n```";
    });
    siblingBlock="\n\n=== ALREADY MIGRATED FILES — match these exports/signatures ===\n"+summaries.join("\n\n")+"\n=== END ===\n\nYour imports and calls MUST match the actual function/class names above."+(isCross?" Reference files by their TARGET names ("+TARGET_EXT[tl]+" extensions).":"");
  }

  var sys=pr.mig.sys.replace("{TARGET}",tn).replace("{TARGET_VER}",tv).replace("{SOURCE}",sn).replace("{SOURCE_VER}",sv);
  if (pr.mig.guide.length) sys+="\n\nGuidelines:\n"+pr.mig.guide.map(function(g){return "- "+g.replace(/\{TARGET\}/g,tn).replace(/\{TARGET_VER\}/g,tv).replace(/\{SOURCE\}/g,sn).replace(/\{SOURCE_VER\}/g,sv)}).join("\n");
  if (isCross) {
    sys+="\n\nCRITICAL CROSS-LANGUAGE RULES:\n- Output MUST be valid, runnable "+tn+" "+tv+" code\n- Translate EVERY construct — do not leave ANY "+sn+" syntax\n- Use "+tn+" standard library equivalents for ALL "+sn+" stdlib calls\n- Module system: use "+tn+" imports/exports (not "+sn+"'s)\n- Naming: follow "+tn+" conventions ("+((MODULE_CONVENTIONS[tl]||{}).naming||"target conventions")+")\n- Error handling: use "+tn+" try/catch patterns\n- The output must be a COMPLETE, self-contained "+tn+" file that could run as-is";
  }
  var usr="Migrate "+sn+" "+sv+" to "+tn+" "+tv+".\nSource file: "+fn+(targetFileName&&targetFileName!==fn?" Target file: "+targetFileName:"")+ctxBlock+planBlock+crossBlock+siblingBlock+"\n\nSOURCE:\n"+code;
  try {
    // Scale tokens by file complexity: larger/more complex files need more output space
    var lineCount=code.split("\n").length;
    // Token/timeout from adaptive capacity (or fallback)
    var maxMigTokens=cap?cap.migTokens:Math.min(8192,Math.round((isCross?5120:4096)*1.2));
    var migTimeout=cap?cap.migTimeout:60000;
    var txt=await callClaude(sys,usr,mid,maxMigTokens,{timeout:migTimeout});
    var m=txt.replace(/^```[\w]*\n?/gm,"").replace(/\n?```$/gm,"").trim();
    var ch=(m.match(/(?:\/\/|#)\s*MIGRATED:.*/g)||[]).map(function(c){return c.replace(/(?:\/\/|#)\s*MIGRATED:\s*/,"").trim()});
    if (!ch.length) ch.push(sn+" "+sv+" → "+tn+" "+tv);
    return {migrated:m,changes:ch,engine:"claude-ai"};
  } catch(e) {
    return {migrated:"// Error: "+e.message+"\n\n"+code,changes:["Error: "+e.message],engine:"fallback"};
  }
}

// ═══ PHASE B2a: Dependency Audit — map every cross-file connection before touching code ═══
async function doDependencyAudit(origFiles,migratedResults,sl,sv,tl,tv,mid) {
  var sn=(LANGS[sl]||{}).n||sl, tn=(LANGS[tl]||{}).n||tl;
  var isCross=sl!==tl;
  var migManifest=migratedResults.map(function(r){var dn=r.targetName||r.name;return "### "+dn+"\n```\n"+r.migrated+"\n```"}).join("\n\n");

  var crossCtx="";
  if (isCross) {
    crossCtx="\n\nCROSS-LANGUAGE ("+sn+" to "+tn+"): "+migratedResults.map(function(r){return r.name+" renamed to "+(r.targetName||r.name)}).join(", ")+".";
    var pMap=getParadigmMap(sl,tl);
    if (pMap) {
      crossCtx+="\nExpected module system: "+pMap.modules.join("; ");
    }
  }

  var sys="You are a dependency auditor. Analyze "+migratedResults.length+" migrated files ("+tn+" "+tv+") and map EVERY cross-file connection."+crossCtx+"\n\nFor each file, extract:\n1) What it EXPORTS (functions, classes, constants, default export)\n2) What it IMPORTS (from which file, what names)\n3) Function signatures at boundaries (params, return types)\n4) Shared data structures / contracts\n\nThen verify:\n- Every import resolves to a real export in a sibling file\n- Function call signatures match the definition\n- Data types are compatible at boundaries\n- Module system is consistent (all ESM or all CommonJS)\n- Naming conventions are consistent\n\nRespond ONLY JSON:\n{\"files\":[{\"name\":\"...\",\"exports\":[{\"name\":\"...\",\"type\":\"function|class|const|default\",\"signature\":\"params and return\"}],\"imports\":[{\"from\":\"...\",\"names\":[\"...\"],\"resolved\":true/false}]}],\"connections\":[{\"from\":\"file\",\"to\":\"file\",\"type\":\"imports|calls|extends\",\"fromSignature\":\"...\",\"toSignature\":\"...\",\"compatible\":true/false,\"issue\":\"description if incompatible\"}],\"issues\":[{\"files\":[\"...\"],\"type\":\"unresolved_import|signature_mismatch|missing_export|inconsistent_module|naming\",\"detail\":\"...\",\"fix\":\"suggested fix\"}],\"moduleSystem\":\"ESM|CommonJS|mixed\",\"summary\":\"2-3 sentences\"}";

  var usr="MIGRATED CODEBASE ("+tn+" "+tv+") — "+migratedResults.length+" files migrated independently:\n\n"+migManifest+"\n\nMap ALL cross-file connections. Find every unresolved import, signature mismatch, and naming inconsistency. JSON only.";

  try {
    var txt=await callClaude(sys,usr,mid,3000,{timeout:60000});
    var parsed=safeParseJSON(txt);
    if(!parsed)throw new Error("Invalid JSON response");
    return {ok:true,audit:parsed};
  } catch(e) { return {ok:false,error:e.message}; }
}

// ═══ PHASE B2b: Consolidation Fix — use audit results to fix all cross-file issues ═══
async function doConsolidation(origFiles,migratedResults,sl,sv,tl,tv,mid,depAudit) {
  var sn=(LANGS[sl]||{}).n||sl, tn=(LANGS[tl]||{}).n||tl;
  var isCross=sl!==tl;
  var origManifest=origFiles.map(function(f){return "### "+f.name+"\n```\n"+f.content+"\n```"}).join("\n\n");
  var migManifest=migratedResults.map(function(r){var dn=r.targetName||r.name;return "### "+dn+"\n```\n"+r.migrated+"\n```"}).join("\n\n");

  var crossInstr="";
  if (isCross) {
    crossInstr="\nCROSS-LANGUAGE: "+migratedResults.map(function(r){return r.name+" to "+(r.targetName||r.name)}).join(", ")+". Use "+TARGET_EXT[tl]+" filenames as JSON keys.";
    var pMap=getParadigmMap(sl,tl);
    if (pMap) {
      crossInstr+="\nModule system: "+pMap.modules.join("; ");
      crossInstr+="\nAsync model: "+pMap.async.join("; ");
    }
  }

  // Build audit context if available
  var auditCtx="";
  if (depAudit&&depAudit.ok&&depAudit.audit) {
    var a=depAudit.audit;
    if (a.issues&&a.issues.length) {
      auditCtx="\n\n=== DEPENDENCY AUDIT RESULTS ("+a.issues.length+" issues found) ===\n";
      auditCtx+=a.issues.map(function(is,i){return (i+1)+". ["+is.type+"] "+((is.files||[]).join(","))+": "+is.detail+(is.fix?" → FIX: "+is.fix:"")}).join("\n");
      auditCtx+="\n=== END AUDIT ===";
    }
    if (a.connections&&a.connections.length) {
      var broken=a.connections.filter(function(c){return !c.compatible});
      if (broken.length) {
        auditCtx+="\n\nBROKEN CONNECTIONS:\n"+broken.map(function(c){return c.from+" calls "+c.to+": "+c.fromSignature+" vs "+c.toSignature+" — "+c.issue}).join("\n");
      }
    }
    if (a.moduleSystem==="mixed") {
      auditCtx+="\n\nWARNING: Mixed module system detected. Standardize to "+tn+" default.";
    }
  }

  var sys="Consolidation engineer: "+migratedResults.length+" files migrated independently "+sn+" "+sv+" to "+tn+" "+tv+"."+crossInstr+auditCtx+"\n\nFix ALL cross-file issues found by the dependency audit:\n1) Resolve every unresolved import — match exact export names\n2) Fix signature mismatches at call boundaries\n3) Standardize module system (all ESM or all CommonJS for "+tn+")\n4) Ensure consistent naming conventions\n5) Fix data type compatibility at boundaries\n6) Ensure consistent async model (no mixing callbacks with promises)\n\nReturn ALL files (unchanged ones copied as-is). Return COMPLETE file contents.\n\nReturn JSON: {\"files\":{\"filename\":\"full source code\",...},\"fixes\":[\"description of each fix\"]}";

  var usr="ORIGINAL ("+sn+" "+sv+"):\n"+origManifest+"\n\n===\n\nMIGRATED INDEPENDENTLY ("+tn+" "+tv+"):\n"+migManifest+"\n\nFix ALL cross-file issues"+(auditCtx?" identified in the audit":"")+" . Return ALL "+migratedResults.length+" files with complete source code. JSON only.";

  try {
    var txt=await callClaude(sys,usr,mid,10000,{timeout:75000});
    var parsed=safeParseJSON(txt);
    if(!parsed)throw new Error("Invalid JSON response");
    return {ok:true,files:parsed.files||{},fixes:parsed.fixes||[]};
  } catch(e) { return {ok:false,error:e.message}; }
}

// ═══ Unified scoring rubric (shared across all evaluators) ═══
var SCORING_RUBRIC="MANDATORY SCORING PROTOCOL:\n1) Score EACH of the 8 layers independently 0-100\n2) Final score = WEIGHTED AVERAGE: imports×10 + architecture×15 + async×15 + security×20 + errors×10 + types×10 + dataflow×10 + idiomatic×10, divided by 100\n3) Show math: (layer1×weight + layer2×weight + ...) / 100 = final\n\nLAYER SCORING GUIDE — be honest, not generous OR harsh:\n- 90-100: Excellent. Production-ready. Zero critical issues, minor style issues at most.\n- 75-89: Good. Functional with some quality gaps (incomplete validation, some legacy patterns).\n- 55-74: Acceptable. Works but real problems exist (security gaps, mixed paradigms, weak error handling).\n- 30-54: Poor. Significant issues but code structure is recognizable and partially functional.\n- 10-29: Broken. Syntax errors, unresolved imports, fundamentally non-functional.\n- 0-9: Empty or completely unrelated code.\n\nCALIBRATION: Even a naive literal translation that compiles should score 30-50. A decent automated migration typically scores 60-80. 90+ requires genuinely excellent, production-quality code.";

// ═══ PHASE C: Integration Validation — comprehensive, regression-aware ═══
async function doIntegrationCheck(origFiles,migratedResults,sl,sv,tl,tv,mid,lang,prevContext) {
  var sn=(LANGS[sl]||{}).n||sl, tn=(LANGS[tl]||{}).n||tl;
  var isCross=sl!==tl;
  var lnames={es:"Español",en:"English",pt:"Português"}; var ln=lnames[lang]||"Español";
  var origManifest=origFiles.map(function(f){return "### "+f.name+(f.path?" ("+f.path+")":"")+"\n```\n"+f.content+"\n```"}).join("\n\n");
  var migManifest=migratedResults.map(function(r){var dn=r.targetName||r.name;var dp=r.targetPath||r.path||dn;return "### "+dn+(dp?" ("+dp+")":"")+"\n```\n"+r.migrated+"\n```"}).join("\n\n");

  var crossBlock="";
  if (isCross) {
    var tgtMod=MODULE_CONVENTIONS[tl]||{};
    crossBlock="\n\nCROSS-LANGUAGE ("+sn+"→"+tn+"): Files renamed: "+migratedResults.map(function(r){return r.name+"→"+(r.targetName||r.name)}).join(", ")+". Imports must use "+TARGET_EXT[tl]+" filenames. Use target names in issue 'files' arrays.";
  }

  var regressionBlock="";
  if (prevContext) {
    regressionBlock="\n\nREGRESSION CHECK: Previously working: "+prevContext.verified.slice(0,5).join("; ")+". Fixed last iteration: "+prevContext.fixedIssues.slice(0,5).join("; ")+". If something previously working broke → severity=critical.";
  }

  var sys="You are a senior code reviewer evaluating a "+sn+" "+sv+" → "+tn+" "+tv+" migration ("+migratedResults.length+" files). Respond in "+ln+"."+crossBlock+"\n\nBe thorough and fair. Find real issues but also acknowledge what works well.\n\nEvaluate ALL 8 layers INDEPENDENTLY. For each layer, examine every file:\n1) IMPORTS (weight 10%): All imports resolve to real exports? Correct paths and extensions?\n2) ARCHITECTURE (weight 15%): Module structure preserved? Separation of concerns maintained?\n3) ASYNC (weight 15%): Async model fully migrated? No mixed callback+promise patterns?\n4) SECURITY (weight 20%): SQL injection? XSS? Resource leaks? Input validation?\n5) ERRORS (weight 10%): All error paths covered? Proper propagation?\n6) TYPES (weight 10%): Function signatures match across files? Types correct at boundaries?\n7) DATAFLOW (weight 10%): Data transformation preserved? No silent data loss?\n8) IDIOMATIC (weight 10%): Modern "+tv+" patterns used? No legacy "+sv+" holdovers?"+(isCross?"\n\nCROSS-LANGUAGE CALIBRATION: In cross-language migrations, evaluate whether the code was translated to GENUINE "+tn+" idioms. A literal translation that works but uses "+sn+" patterns in "+tn+" syntax should score 50-65 in idiomatic. Code that is genuinely idiomatic "+tn+" scores 80+. Even imperfect cross-language migrations that compile and run correctly should get 40-60 overall.":"")+"\n\n"+SCORING_RUBRIC+regressionBlock+"\n\nScore each layer FIRST with specific justification. Then compute final = weighted average.\n\nRespond ONLY JSON:\n{\"layers\":[{\"name\":\"imports\",\"score\":0-100,\"status\":\"pass|warn|fail\",\"detail\":\"what you found\"},{\"name\":\"architecture\",\"score\":...},...all 8],\"score\":0-100,\"scoreBreakdown\":\"imports:X×10 + architecture:X×15 + ... = N/100 = final\",\"pass\":true/false,\"issues\":[{\"severity\":\"critical|major|moderate|minor\",\"files\":[\"file.ext\"],\"category\":\"imports|architecture|async|security|errors|types|dataflow|idiomatic\",\"msg\":\"specific problem\",\"fix\":\"specific code fix\"}],\"verified\":[\"what works\"],\"summary\":\"2-3 sentences\"}";
  var usr="ORIGINAL CODEBASE ("+sn+" "+sv+"):\n"+origManifest+"\n\n===\n\nMIGRATED CODEBASE ("+tn+" "+tv+"):\n"+migManifest+"\n\nThorough review. Score each layer independently (0-100), then compute weighted average. Show your math. ALL text in "+ln+". Respond ONLY JSON.";
  try {
    // Scale tokens: more files need more detailed layer analysis (8 layers × N files)
    var intCheckTokens=Math.min(6000,4000+migratedResults.length*400);
    var txt=await callClaude(sys,usr,mid,intCheckTokens);
    var parsed=safeParseJSON(txt);
    if(!parsed)throw new Error("Invalid JSON response");
    if (parsed.layers&&parsed.layers.length>=6) {
      var weights={imports:10,architecture:15,async:15,security:20,errors:10,types:10,dataflow:10,idiomatic:10};
      var wSum=0, wTotal=0;
      parsed.layers.forEach(function(ly){
        var key=(ly.name||"").toLowerCase().replace(/[^a-z]/g,"");
        // Fuzzy match layer names to weight keys
        var w=weights[key]||0;
        if(!w){Object.keys(weights).forEach(function(k){if(key.indexOf(k)>=0||k.indexOf(key)>=0)w=weights[k]})}
        if(!w)w=10; // fallback
        wSum+=(ly.score||0)*w;
        wTotal+=w;
      });
      var derived=wTotal>0?Math.round(wSum/wTotal):parsed.score;
      if (Math.abs(derived-(parsed.score||0))>8) {
        parsed.scoreBreakdown=(parsed.scoreBreakdown||"")+" [Recalculated: model said "+parsed.score+", layers give "+derived+"]";
        parsed.score=derived;
      }
      // Ensure pass reflects the recalculated score
      parsed.pass=parsed.score>=90&&(parsed.issues||[]).filter(function(is){return is.severity==="critical"||is.severity==="major"}).length===0;
    }
    // ═══ SCORING FLOOR: if there's actual migrated code, minimum score is 10 ═══
    // A score of 0 means "no code at all" — even terrible code with syntax errors gets 10-20
    if ((parsed.score||0)<10) {
      var hasCode=migratedResults.some(function(r){return r.migrated&&r.migrated.trim().length>50&&!r.migrated.startsWith("// Error:")});
      if (hasCode) {
        parsed.scoreBreakdown=(parsed.scoreBreakdown||"")+" [Floor applied: original="+parsed.score+", migrated code exists → min 10]";
        parsed.score=Math.max(parsed.score||0,10);
      }
    }
    return {ok:true,result:parsed};
  } catch(e) { return {ok:false,error:e.message}; }
}

// ═══ PHASE D: Integration Fix — holistic, escalating strategies ═══
async function doIntegrationFix(origFiles,migratedResults,issues,sl,sv,tl,tv,mid,iteration,prevIssues) {
  var sn=(LANGS[sl]||{}).n||sl, tn=(LANGS[tl]||{}).n||tl;
  var isCross=sl!==tl;
  var origManifest=origFiles.map(function(f){return "### "+f.name+"\n```\n"+f.content+"\n```"}).join("\n\n");
  var migManifest=migratedResults.map(function(r){var dn=r.targetName||r.name;return "### "+dn+"\n```\n"+r.migrated+"\n```"}).join("\n\n");
  // Sort issues by severity for priority fixing
  var sevOrder={critical:0,major:1,moderate:2,minor:3};
  var sortedIssues=issues.slice().sort(function(a,b){return (sevOrder[a.severity]||3)-(sevOrder[b.severity]||3)});
  var issueList=sortedIssues.map(function(is,idx){return (idx+1)+". ["+is.severity.toUpperCase()+"] "+(is.files||[]).join(" ↔ ")+" ("+is.category+"): "+is.msg+(is.fix?"\n   FIX: "+is.fix:"")}).join("\n");

  var crossInstr="";
  if (isCross) {
    var tgtMod=MODULE_CONVENTIONS[tl]||{};
    crossInstr="\n\nCROSS-LANGUAGE CONTEXT:\nFile mapping: "+migratedResults.map(function(r){return r.name+" → "+(r.targetName||r.name)}).join(", ")+"\nTarget module system: "+tgtMod.system+"\nUse TARGET filenames as keys in your response JSON.";
    var pMap=getParadigmMap(sl,tl);
    if (pMap) {
      crossInstr+="\n\nKEY API TRANSLATIONS ("+pMap.title+"):\n"+pMap.stdlib.slice(0,8).map(function(s){return "• "+s}).join("\n");
      crossInstr+="\n"+pMap.patterns.slice(0,6).map(function(s){return "• "+s}).join("\n");
    }
  }

  var escalation="";
  if (iteration>=2 && prevIssues) {
    escalation="\n\nESCALATION: Previous fix failed. Try DIFFERENT approach — rewrite affected functions/classes instead of patching. Still broken: "+prevIssues.slice(0,5).map(function(is){return (is.files||[]).join("↔")+": "+is.msg}).join("; ");
  }

  var fileListStr=migratedResults.map(function(r){return r.targetName||r.name}).join(", ");
  var sys="Fix ALL "+issues.length+" issues in "+sn+" "+sv+" to "+tn+" "+tv+" migration ("+fileListStr+")."+escalation+crossInstr+"\n\nCRITICAL ANTI-REGRESSION RULES:\n- DO NOT break anything that currently works. Fix issues ONLY — do not rewrite unrelated code.\n- If a file has no issues, return it UNCHANGED (copy it exactly as-is).\n- Preserve ALL existing imports, exports, function signatures unless an issue specifically requires changing them.\n- After fixing, mentally verify: would the fixed code compile? Do all imports still resolve?\n\nPriority: fix critical/major first, then moderate (non-idiomatic code, incomplete async migration, weak typing, missing validation). Return ALL "+migratedResults.length+" files (unchanged files copied as-is). Valid runnable "+tn+" "+tv+" with MODERN idiomatic patterns. "+SCORING_RUBRIC+"\n\nReturn ONLY JSON: {\"files\":{\"filename\":\"full source code\",...},\"fixed\":[\"fix descriptions\"]}";

  var usr="ORIGINAL ("+sn+" "+sv+"):\n"+origManifest+"\n\n===\n\nCURRENT MIGRATED ("+tn+" "+tv+") — has "+issues.length+" issues:\n"+migManifest+"\n\n===\n\nALL ISSUES ("+issues.length+") sorted by severity:\n"+issueList+"\n\nFix ALL issues including moderate quality gaps. Return ALL "+migratedResults.length+" files. JSON only.";

  try {
    var txt=await callClaude(sys,usr,mid,10000,{timeout:75000});
    var parsed=safeParseJSON(txt);
    if(!parsed)throw new Error("Invalid JSON response");
    var fixedFiles=parsed.files||parsed;
    var fixed=parsed.fixed||[];
    return {ok:true,files:fixedFiles,fixed:fixed};
  } catch(e) { return {ok:false,error:e.message}; }
}

async function doReview(origFiles,migratedResults,sl,sv,tl,tv,mid,pr,lang) {
  var sn=(LANGS[sl]||{}).n||sl, tn=(LANGS[tl]||{}).n||tl;
  var lnames={es:"Español",en:"English",pt:"Português"};
  var ln=lnames[lang]||"Español";
  var origManifest=origFiles.map(function(f){return "### "+f.name+"\n```\n"+f.content+"\n```"}).join("\n\n");
  var migManifest=migratedResults.map(function(r){var dn=r.targetName||r.name;return "### "+dn+"\n```\n"+r.migrated+"\n```"}).join("\n\n");
  var sys="You are a STRICT QA reviewer: "+sn+" "+sv+"→"+tn+" "+tv+" ("+migratedResults.length+" files). Respond in "+ln+".\n\nScore each dimension independently FIRST, then compute weighted average:\n- Functional(25%): Does migrated code produce same outputs for same inputs? Test with empty, null, error cases.\n- Syntax(15%): Valid compilable "+tv+"? All imports resolve? All types correct?\n- Idiomatic(15%): Genuine modern "+tv+" patterns? No legacy "+sv+" holdovers? Proper stdlib usage?\n- Async(10%): Async model fully migrated and consistent? No mixed paradigms?\n- Security(15%): SQL injection, XSS, resource leaks, input validation, hardcoded secrets?\n- Errors(8%): All error paths covered? No swallowed exceptions? Resource cleanup?\n- Contracts(7%): Public API surface preserved? Function signatures compatible for callers?\n- Docs(5%): MIGRATED comments present? Clear naming? Self-documenting code?\n\n"+SCORING_RUBRIC+"\n\nFinal score = weighted average of dimensions. Verdict: aprobado(90+), con_observaciones(70-89), rechazado(<70).\n\nRespond ONLY JSON:\n{\"score\":0-100,\"scoreBreakdown\":\"func:X×25 + syn:X×15 + idi:X×15 + async:X×10 + sec:X×15 + err:X×8 + con:X×7 + doc:X×5 = N/100\",\"verdict\":\"aprobado|con_observaciones|rechazado\",\"dimensions\":{\"functional\":0-100,\"syntax\":0-100,\"idiomatic\":0-100,\"async\":0-100,\"security\":0-100,\"errors\":0-100,\"contracts\":0-100,\"docs\":0-100},\"errors\":[{\"file\":\"...\",\"line\":0,\"severity\":\"critical|major|minor\",\"dimension\":\"functional|syntax|idiomatic|async|security|errors|contracts|docs\",\"msg\":\"in "+ln+"\"}],\"warnings\":[{\"file\":\"...\",\"line\":0,\"dimension\":\"...\",\"msg\":\"in "+ln+"\"}],\"good\":[\"in "+ln+"\"],\"summary\":\"2-3 sentences in "+ln+"\"}";
  var usr="ORIGINAL CODEBASE ("+sn+" "+sv+"):\n"+origManifest+"\n\n===\n\nMIGRATED CODEBASE ("+tn+" "+tv+"):\n"+migManifest+"\n\nStrict review. Score each dimension independently. Compute weighted average. Typical migration: 65-80. ALL text in "+ln+". Respond ONLY JSON.";
  try {
    var txt=await callClaude(sys,usr,mid,4000);
    var cl=safeParseJSON(txt);
    if(!cl)throw new Error("Invalid JSON response");
    // JS-side recalculation from dimensions
    if (cl.dimensions) {
      var dw={functional:25,syntax:15,idiomatic:15,async:10,security:15,errors:8,contracts:7,docs:5};
      var dSum=0;
      Object.keys(dw).forEach(function(k){dSum+=((cl.dimensions[k]||0)*dw[k])});
      var derived=Math.round(dSum/100);
      if (Math.abs(derived-(cl.score||0))>8) {
        cl.scoreBreakdown=(cl.scoreBreakdown||"")+" [Recalc: model="+cl.score+", dims="+derived+"]";
        cl.score=derived;
      }
      cl.verdict=cl.score>=90?"aprobado":cl.score>=70?"con_observaciones":"rechazado";
    }
    // Scoring floor: valid code never gets 0
    if ((cl.score||0)<10 && cl.dimensions) {
      var anyDim=Object.values(cl.dimensions).some(function(v){return v>0});
      if (anyDim) { cl.score=Math.max(cl.score||0,10); cl.verdict=cl.score>=90?"aprobado":cl.score>=70?"con_observaciones":"rechazado"; }
    }
    return {ok:true,review:cl};
  } catch(e) { return {ok:false,error:e.message}; }
}

async function doFixPlan(origFiles,migratedResults,review,sl,sv,tl,tv,mid,lang) {
  var sn=(LANGS[sl]||{}).n||sl, tn=(LANGS[tl]||{}).n||tl;
  var lnames={es:"Español",en:"English",pt:"Português"};
  var ln=lnames[lang]||"Español";
  var origManifest=origFiles.map(function(f){return "### "+f.name+"\n```\n"+f.content+"\n```"}).join("\n\n");
  var migManifest=migratedResults.map(function(r){return "### "+r.name+"\n```\n"+r.migrated+"\n```"}).join("\n\n");
  var errList=(review.errors||[]).map(function(e){return "["+((e.file||"?"))+"] "+(e.line?"Ln "+e.line+": ":"")+e.msg}).join("\n");
  var warnList=(review.warnings||[]).map(function(w){return "["+((w.file||"?"))+"] "+w.msg}).join("\n");
  var sys="Fix "+migratedResults.length+" files: "+sn+" "+sv+"→"+tn+" "+tv+" migration. Respond in "+ln+".\n\nFormat:\n---ACTION_PLAN---\n(numbered steps in "+ln+")\n---CORRECTED_FILES---\nJSON: {\"files\":{\"filename\":\"full source\",...}}\n---CHECKLIST---\n(verification items in "+ln+")";
  var usr="ORIGINAL CODEBASE ("+sn+" "+sv+"):\n"+origManifest+"\n\n===\n\nMIGRATED CODEBASE ("+tn+" "+tv+"):\n"+migManifest+"\n\nSCORE: "+review.score+"/100\n\nERRORS:\n"+errList+"\n\nWARNINGS:\n"+warnList+"\n\nGenerate fix plan in "+ln+". Return ALL "+migratedResults.length+" files.";
  try {
    var txt=await callClaude(sys,usr,mid,10000,{timeout:75000});
    var plan="",filesJson=null,checklist="";
    var parts=txt.split(/---(?:ACTION_PLAN|CORRECTED_FILES|CHECKLIST)---/);
    if (parts.length>=4) {
      plan=parts[1].trim();
      var codeBlock=parts[2].replace(/^```json?\n?/gm,"").replace(/\n?```$/gm,"").trim();
      try { filesJson=JSON.parse(codeBlock); filesJson=filesJson.files||filesJson; } catch(e){ filesJson=null; }
      checklist=parts[3].trim();
    } else if (parts.length>=2) {
      plan=parts[1]?parts[1].trim():"";
      checklist=parts[3]?parts[3].trim():"";
    } else { plan=txt; }
    return {ok:true,plan:plan,files:filesJson,checklist:checklist};
  } catch(e) { return {ok:false,error:e.message}; }
}

// Safe JSON parse — returns null instead of throwing
function safeParseJSON(str) {
  try { return JSON.parse(str.replace(/^```json?\n?/gm,"").replace(/\n?```$/gm,"").trim()); }
  catch(e) { return null; }
}

function mkDiff(a,b) {
  var ol=a.split("\n"),nl=b.split("\n"),d=[];
  var oi=0,ni=0;
  while(oi<ol.length||ni<nl.length) {
    if (oi<ol.length&&ni<nl.length) {
      if (ol[oi]===nl[ni]) { d.push({t:"same",o:ol[oi],n:nl[ni],oN:oi+1,nN:ni+1}); oi++; ni++; }
      else { d.push({t:"mod",o:ol[oi],n:nl[ni],oN:oi+1,nN:ni+1}); oi++; ni++; }
    } else if (oi<ol.length) { d.push({t:"del",o:ol[oi],n:"",oN:oi+1,nN:null}); oi++; }
    else { d.push({t:"add",o:"",n:nl[ni],oN:null,nN:ni+1}); ni++; }
  }
  return d;
}

function mkRisks(sl,tl) {
  var r=[];
  if (sl!==tl) r.push({lv:"high",cat:"Cross-Language",msg:"Cambios arquitectónicos"});
  if (sl==="javascript") r.push({lv:"medium",cat:"Async",msg:"Callbacks a async/await"});
  if (sl==="java") r.push({lv:"medium",cat:"APIs",msg:"APIs legacy"});
  if (sl==="csharp") r.push({lv:"high",cat:"Framework",msg:"System.Web, ConfigMgr"});
  if (sl==="python") r.push({lv:"medium",cat:"Sintaxis",msg:"print, urllib2"});
  return r;
}

// Minimal syntax highlighting — returns array of {text,color} segments
function syntaxHL(line,lang) {
  if (!line) return [{text:"",color:null}];
  var segs=[],i=0,s=line;
  // Comment detection
  var cc=lang==="python"||lang==="ruby"?"#":"//";
  var ci=s.indexOf(cc);
  // Skip if inside a string
  var inStr=false;
  if (ci>=0) {
    for(var j=0;j<ci;j++){if(s[j]==="'"||s[j]==='"')inStr=!inStr}
    if (!inStr) return [{text:s.slice(0,ci),color:null},{text:s.slice(ci),color:"#6a9955"}];
  }
  // Keywords per language group
  var kw;
  if (lang==="python"||lang==="ruby") kw=/\b(def|class|import|from|return|if|else|elif|for|while|try|except|finally|with|as|in|not|and|or|is|None|True|False|self|yield|async|await|raise|lambda|pass|break|continue|require|do|end|module|begin|rescue|puts|attr_accessor)\b/g;
  else if (lang==="java"||lang==="kotlin"||lang==="csharp") kw=/\b(public|private|protected|class|interface|enum|extends|implements|return|if|else|for|while|switch|case|break|try|catch|finally|throw|throws|new|import|package|static|final|void|int|String|boolean|double|float|long|var|val|fun|override|abstract|sealed|record|using|namespace|async|await|null|true|false|this|super|readonly|const|get|set)\b/g;
  else kw=/\b(var|let|const|function|class|return|if|else|for|while|switch|case|break|try|catch|finally|throw|new|import|export|from|require|module|async|await|yield|null|undefined|true|false|this|super|typeof|instanceof|default|extends|of|in)\b/g;
  // Tokenize: strings, keywords, numbers, rest
  var re=/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d+(?:\.\d+)?\b)/g;
  var parts=[],lastIdx=0,m;
  while((m=re.exec(s))!==null){
    if(m.index>lastIdx)parts.push({t:s.slice(lastIdx,m.index),k:"code"});
    if(m[1])parts.push({t:m[1],k:"str"});
    else if(m[2])parts.push({t:m[2],k:"num"});
    lastIdx=re.lastIndex;
  }
  if(lastIdx<s.length)parts.push({t:s.slice(lastIdx),k:"code"});
  // Apply keywords to "code" parts
  var result=[];
  parts.forEach(function(p){
    if(p.k==="str"){result.push({text:p.t,color:"#ce9178"});return;}
    if(p.k==="num"){result.push({text:p.t,color:"#b5cea8"});return;}
    // Split by keywords
    var last=0;kw.lastIndex=0;
    var km;
    while((km=kw.exec(p.t))!==null){
      if(km.index>last)result.push({text:p.t.slice(last,km.index),color:null});
      result.push({text:km[0],color:"#569cd6"});
      last=kw.lastIndex;
    }
    if(last<p.t.length)result.push({text:p.t.slice(last),color:null});
  });
  return result.length?result:[{text:s,color:null}];
}

var THEMES={
  light:{bg:"#f0f4f8",w:"#fff",nv:"#0a2463",nvL:"#1e3a6e",bl:"#1d4ed8",blP:"#dbeafe",blM:"#eff6ff",bd:"#cbd5e1",bdL:"#e2e8f0",tx:"#0f172a",txM:"#475569",txD:"#94a3b8",g:"#059669",r:"#dc2626",y:"#d97706",cBg:"#f8fafc",f:"'JetBrains Mono',monospace",ui:"'DM Sans',system-ui,sans-serif",
    addBg:"#f0fdf4",addBd:"#a7f3d0",delBg:"#fef2f2",delBd:"#fecaca",modBg:"#fffbeb",modBd:"#fde68a",
    okBg:"#f0fdf4",okBd:"#a7f3d0",warnBg:"#fffbeb",warnBd:"#fde68a",warnTx:"#92400e",errBg:"#fef2f2",errBd:"#fecaca",
    hdrBg:"#fff",gradA:"#0a2463",gradB:"#1d4ed8",inputBg:"#fff",hoverBg:"#f1f5f9",selBg:"#eff6ff",
    scoreLow:"#fef2f2",scoreMed:"#fffbeb",scoreHi:"#f0fdf4",tagBg:"#f1f5f9",
    modalBg:"rgba(0,0,0,.4)",shadowSm:"0 1px 3px rgba(0,0,0,.04)",shadowLg:"0 25px 50px rgba(0,0,0,.2)"},
  dark:{bg:"#0f1117",w:"#1a1d27",nv:"#93b4ff",nvL:"#7ba3ff",bl:"#60a5fa",blP:"#1e3a5f",blM:"#141824",bd:"#2d3348",bdL:"#232839",tx:"#e2e8f0",txM:"#94a3b8",txD:"#64748b",g:"#34d399",r:"#f87171",y:"#fbbf24",cBg:"#161924",f:"'JetBrains Mono',monospace",ui:"'DM Sans',system-ui,sans-serif",
    addBg:"#0d2818",addBd:"#166534",delBg:"#2d1215",delBd:"#991b1b",modBg:"#2d2305",modBd:"#92400e",
    okBg:"#0d2818",okBd:"#166534",warnBg:"#2d2305",warnBd:"#92400e",warnTx:"#d97706",errBg:"#2d1215",errBd:"#991b1b",
    hdrBg:"#161924",gradA:"#60a5fa",gradB:"#818cf8",inputBg:"#1e2235",hoverBg:"#1e2235",selBg:"#1e3a5f",
    scoreLow:"#2d1215",scoreMed:"#2d2305",scoreHi:"#0d2818",tagBg:"#232839",
    modalBg:"rgba(0,0,0,.7)",shadowSm:"0 1px 3px rgba(0,0,0,.2)",shadowLg:"0 25px 50px rgba(0,0,0,.5)"}
};

function AppInner() {
  var [dark,setDark]=useState(false);
  var [uiL,setUiL]=useState("es");
  var T=dark?THEMES.dark:THEMES.light;

  // Sub-components (memoized — recreate only when theme changes)
  var hlCache=useRef(new Map());
  var Dots=useMemo(function(){return function(p){return <span style={{display:"inline-flex",gap:2}}>{[0,1,2,3,4].map(function(i){return <span key={i} style={{width:6,height:6,borderRadius:"50%",background:i<p.n?T.bl:T.bdL}} />})}</span>}},[T.bl,T.bdL]);
  var CodeLine=useMemo(function(){return function(p){
    var key=(p.lang||"")+":|:"+p.text;
    var cached=hlCache.current.get(key);
    if(!cached){cached=syntaxHL(p.text||"",p.lang||"");hlCache.current.set(key,cached);if(hlCache.current.size>2000)hlCache.current.clear()}
    return <span>{cached.map(function(s,i){return s.color?<span key={i} style={{color:s.color}}>{s.text}</span>:<span key={i}>{s.text}</span>})}</span>
  }},[]);

  // Persistent storage: load dark mode + language preference on mount
  useEffect(function(){
    (async function(){
      try {
        var dkr=await window.storage.get("migraops:dark");
        if(dkr&&dkr.value==="true")setDark(true);
      } catch(e){}
      try {
        var lng=await window.storage.get("migraops:lang");
        if(lng&&lng.value)setUiL(lng.value);
      } catch(e){}
    })();
  },[]);
  // Persist dark mode changes
  var toggleDark=function(){
    setDark(function(d){var nv=!d;try{window.storage.set("migraops:dark",String(nv))}catch(e){};return nv});
  };
  // Persist language changes  
  var changeUiL=function(code){
    setUiL(code);try{window.storage.set("migraops:lang",code)}catch(e){}
  };

  // History search (debounced)
  var [histSearch,setHistSearch]=useState("");
  var [histQ,setHistQ]=useState("");
  var histTimer=useRef(null);
  var onHistSearch=function(v){setHistSearch(v);clearTimeout(histTimer.current);histTimer.current=setTimeout(function(){setHistQ(v)},200)};

  // Responsive
  var [isMobile,setIsMobile]=useState(window.innerWidth<768);
  useEffect(function(){
    var h=function(){setIsMobile(window.innerWidth<768)};
    window.addEventListener("resize",h);return function(){window.removeEventListener("resize",h)};
  },[]);
  var t=i18n[uiL];
  var [vw,setVw]=useState("upload");
  var [files,setFiles]=useState([]);
  var [selF,setSelF]=useState(null);
  var [sL,setSL]=useState("");
  var [sV,setSV]=useState("");
  var [det,setDet]=useState(null);
  var [man,setMan]=useState(false);
  var [tL,setTL]=useState("");
  var [tV,setTV]=useState("");
  var [mt,setMt]=useState("version");
  var [mod,setMod]=useState("claude-sonnet-4-5-20250929");
  var [res,setRes]=useState([]);
  var [prog,setProg]=useState(0);
  var [hist,setHist]=useState([]);
  var [actR,setActR]=useState(0);
  var [dm,setDm]=useState("split");
  var [rsk,setRsk]=useState([]);
  var [shR,setShR]=useState(false);
  var [logs,setLogs]=useState([]);
  var [tOut,setTOut]=useState(null);
  var [deepR,setDeepR]=useState(null);
  var [deepLd,setDeepLd]=useState(false);
  var [tTab,setTTab]=useState("mig");
  var [aiR,setAiR]=useState(null);
  var [aiLd,setAiLd]=useState(false);
  var [fixR,setFixR]=useState(null);
  var [fixLd,setFixLd]=useState(false);
  var [fixTab,setFixTab]=useState("plan");
  var [migPhase,setMigPhase]=useState("");
  var [intR,setIntR]=useState(null);
  var [cbA,setCbA]=useState(null);
  var [shCfg,setShCfg]=useState(false);
  var [cfgTab,setCfgTab]=useState("prompts");
  var [pMapEdit,setPMapEdit]=useState(null);
  var [pr,setPr]=useState(JSON.parse(JSON.stringify(DPROMPTS)));
  var [drg,setDrg]=useState(false);
  var [shTP,setShTP]=useState(false);
  var [pdfLd,setPdfLd]=useState(false);
  var [audTab,setAudTab]=useState("pipeline"); // pipeline | charts | detail
  var [audExpand,setAudExpand]=useState({});
  var [tick,setTick]=useState(0);
  var [andReport,setAndReport]=useState(null);
  var [andReportLd,setAndReportLd]=useState(false);
  var [shAndReport,setShAndReport]=useState(false);
  var [auditTrail,setAuditTrail]=useState(null);
  var [migStartTs,setMigStartTs]=useState(0);
  var fr=useRef(null);
  var tickRef=useRef(null);
  var cancelRef=useRef(false);
  var activeAbortRef=useRef(null); // holds the current fetch's AbortController so cancel can kill it
  var globalTimerRef=useRef(null); // global 8-min timeout

  // Heartbeat: tick every 1s when migrating so UI always shows movement
  useEffect(function(){
    if (vw==="migrating") {
      tickRef.current=setInterval(function(){setTick(function(t){return t+1})},1000);
      return function(){clearInterval(tickRef.current)};
    } else {
      if (tickRef.current) clearInterval(tickRef.current);
      setTick(0);
    }
  },[vw]);

  // Keyboard shortcuts
  useEffect(function(){
    var handler=function(e){
      // Escape: close modals
      if (e.key==="Escape") {
        if (shCfg) { setShCfg(false); e.preventDefault(); return; }
      }
      // Only when not in input/textarea
      if (e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA"||e.target.tagName==="SELECT") return;
      // Arrow keys: navigate files in results
      if (vw==="results"&&res.length>0) {
        if (e.key==="ArrowUp"||e.key==="k") { setActR(function(p){return Math.max(0,p-1)}); e.preventDefault(); }
        if (e.key==="ArrowDown"||e.key==="j") { setActR(function(p){return Math.min(res.length-1,p+1)}); e.preventDefault(); }
      }
      // D: toggle dark mode
      if (e.key==="d"&&!e.ctrlKey&&!e.metaKey) { toggleDark(); }
      // 1-4: switch views
      if (e.key==="1") setVw("upload");
      if (e.key==="2"&&files.length>0) setVw("configure");
      if (e.key==="3"&&res.length>0) setVw("results");
      if (e.key==="4") setVw("history");
    };
    window.addEventListener("keydown",handler);
    return function(){window.removeEventListener("keydown",handler)};
  },[vw,res.length,files.length,shCfg]);

  useEffect(function(){
    if (files.length&&sL&&!det) {
      var code=files.filter(function(f){return f.lang===sL}).map(function(f){return f.content}).join("\n");
      var d=detectVer(sL,code);
      setDet(d);
      if (d.v&&!man) setSV(d.v);
    }
  },[files,sL]);

  var addF=useCallback(function(nf){
    var arr=Array.from(nf),loaded=0,pend=[];
    arr.forEach(function(f){
      var rd=new FileReader();
      rd.onload=function(e){
        var lang=detectLang(f.name);
        pend.push({name:f.name,content:e.target.result,size:f.size,lang:lang,langN:lang?LANGS[lang].n:"?"});
        loaded++;
        if (loaded===arr.length){
          setFiles(function(p){return p.concat(pend)});
          if (!sL){var d=pend.find(function(x){return x.lang});if(d)setSL(d.lang);}
        }
      };
      rd.readAsText(f);
    });
  },[sL]);

  var loadProj=function(proj){
    var nf=proj.files.map(function(f){return{name:f.name,path:f.path,content:f.content,size:f.content.length,lang:proj.lang,langN:(LANGS[proj.lang]||{}).n||"?",project:proj.name}});
    setFiles(function(p){var ex=p.map(function(x){return x.name});return p.concat(nf.filter(function(x){return ex.indexOf(x.name)===-1}))});
    if (!sL) setSL(proj.lang);
    setDet(null);
  };

  var dlF=function(content,name){
    var b=new Blob([content],{type:"text/plain;charset=utf-8"});
    var u=URL.createObjectURL(b);
    var a=document.createElement("a");
    a.href=u;a.download=name;a.style.display="none";
    document.body.appendChild(a);a.click();
    setTimeout(function(){document.body.removeChild(a);URL.revokeObjectURL(u)},200);
  };

  var dlN=function(n,tgtName){
    // For cross-language: use the target name directly if provided
    var fileName=tgtName||n;
    var base=fileName.replace(/\.[^.]+$/,"");
    var extMap={typescript:"ts",python:"py",javascript:"js",java:"java",csharp:"cs",go:"go",rust:"rs",php:"php",ruby:"rb",kotlin:"kt"};
    var ext=extMap[tL]||fileName.split(".").pop();
    return "migraops_"+base+"_"+tV.replace(/[^a-zA-Z0-9]/g,"").toLowerCase()+"."+ext;
  };

  // ═══ Timing helper ═══
  var fmtMs=function(ms){if(ms<1000)return ms+"ms";var s=Math.round(ms/1000);if(s<60)return s+"s";return Math.floor(s/60)+"m "+s%60+"s"};

  var go=async function(){
    if (!files.length||!tL||!tV) return;
    setVw("migrating");setProg(0);setRes([]);setLogs([]);setTOut(null);setAiR(null);setDeepR(null);setFixR(null);setIntR(null);setCbA(null);setMigPhase("analysis");setAuditTrail(null);setMigStartTs(Date.now());cancelRef.current=false;
    _tks={i:0,o:0,calls:0,last:{i:0,o:0}};
    _cancelled=false;_activeController=null;
    // ═══ GLOBAL TIMEOUT: 8 minutes max — auto-cancel if pipeline hangs ═══
    var GLOBAL_TIMEOUT=8*60*1000;
    if(globalTimerRef.current)clearTimeout(globalTimerRef.current);
    globalTimerRef.current=setTimeout(function(){
      if(cancelRef.current)return; // already cancelled
      _cancelled=true;cancelRef.current=true;
      if(_activeController)try{_activeController.abort()}catch(e){}
      setLogs(function(p){return p.concat([{type:"phase",phase:"global_timeout",st:"done",ts:Date.now(),detail:"Auto-cancelled: exceeded 8 min limit"}])});
      setMigPhase("done");
      setTimeout(function(){if(res.length)setVw("results");else setVw("upload")},1000);
    },GLOBAL_TIMEOUT);
    try { // ═══ PIPELINE TRY — catches cancellations and timeouts gracefully ═══
    var rr=mkRisks(sL,tL);setRsk(rr);
    var W={a:8,b:30,b2:12,c:35,d:15};
    var ml=MODELS.find(function(m){return m.id===mod});

    // ═══ AUDIT TRAIL — tracks every phase/sub-phase with timestamps ═══
    var migStart=Date.now();
    var audit={
      id:"MIG-"+migStart,
      startedAt:new Date(migStart).toISOString(),
      completedAt:null,
      totalDurationMs:0,
      config:{
        source:(LANGS[sL]||{}).n+" "+sV,
        target:(LANGS[tL]||{}).n+" "+tV,
        model:ml?ml.n:mod,
        modelId:mod,
        fileCount:files.length,
        fileNames:files.map(function(f){return f.name}),
        uiLanguage:uiL
      },
      phases:[],
      apiCalls:0
    };

    var phaseStart=function(id,name,meta){
      var entry={id:id,name:name,startedAt:new Date().toISOString(),startMs:Date.now(),completedAt:null,durationMs:0,status:"running"};
      if(meta)Object.keys(meta).forEach(function(k){entry[k]=meta[k]});
      audit.phases.push(entry);
      return entry;
    };
    var phaseEnd=function(entry,status,meta){
      entry.completedAt=new Date().toISOString();
      entry.durationMs=Date.now()-entry.startMs;
      entry.status=status||"done";
      if(meta)Object.keys(meta).forEach(function(k){entry[k]=meta[k]});
    };

    // ═══ PHASE A: Codebase Analysis (0-10%) ═══
    setMigPhase("analysis");
    setLogs([{type:"phase",phase:"analysis",st:"run",ts:Date.now()}]);
    setProg(2);
    var phA=phaseStart("A","Codebase Analysis");
    audit.apiCalls++;
    var cbCtx=await doCodebaseAnalysis(files,sL,sV,tL,tV,mod);
    phaseEnd(phA,cbCtx.ok?"done":"error",{detail:cbCtx.ok?(cbCtx.analysis.purpose||"OK"):"Error",ok:cbCtx.ok});
    setCbA(cbCtx);
    setLogs(function(p){return p.map(function(l){return l.phase==="analysis"?Object.assign({},l,{st:"done",detail:cbCtx.ok?(cbCtx.analysis.purpose||""):"Error",durationMs:Date.now()-l.ts}):l})});
    setProg(W.a);

    // ═══ PHASE B: Migrate files in dependency order, passing already-migrated context ═══
    setMigPhase("migration");
    var phB=phaseStart("B","File Migration",{fileCount:files.length,files:[]});
    var rs=[];
    var fc=files.length;
    var isCross=sL!==tL;

    // Sort files by dependency order from Phase A (leaves first, orchestrators last)
    var orderedFiles=files.slice();
    if (cbCtx&&cbCtx.ok&&cbCtx.analysis.migrationOrder) {
      var order=cbCtx.analysis.migrationOrder;
      orderedFiles.sort(function(a,b){
        var ai=order.findIndex(function(o){return a.name.indexOf(o)>=0||o.indexOf(a.name)>=0});
        var bi=order.findIndex(function(o){return b.name.indexOf(o)>=0||o.indexOf(b.name)>=0});
        if(ai<0)ai=999;if(bi<0)bi=999;
        return ai-bi;
      });
    }

    // ═══ Build cross-language file mapping (Phase A may also have suggested mappings) ═══
    var fileMap=[];
    if (isCross) {
      var aiMapping=(cbCtx&&cbCtx.ok&&cbCtx.analysis.fileMapping)||[];
      orderedFiles.forEach(function(f){
        // Try AI-suggested mapping first, then use automatic mapping
        var aiMap=aiMapping.find(function(m){return m.source===f.name||(f.path&&m.source===f.path)});
        if (aiMap) {
          fileMap.push({source:f.name,sourcePath:f.path||f.name,target:aiMap.target,targetPath:aiMap.targetPath||aiMap.target});
        } else {
          var mapped=mapTargetFile(f.name,f.path,sL,tL);
          fileMap.push({source:f.name,sourcePath:f.path||f.name,target:mapped.name,targetPath:mapped.path||mapped.name});
        }
      });
    }

    // Use function scope to avoid var closure bug with React batching
    // Per-file timeouts: plan 45s (0 retries) + migrate 60s (1 retry) = max ~2.75 min per file
    var migrateOneFile=async function(fileIdx){
      var f=orderedFiles[fileIdx];
      var thisName=f.name;
      // Get target filename for cross-language
      var mapping=isCross?fileMap.find(function(m){return m.source===f.name}):null;
      var targetFN=mapping?mapping.target:f.name;
      var targetPath=mapping?mapping.targetPath:(f.path||f.name);
      var lineCount=f.content.split("\n").length;

      // ═══ Adaptive Capacity: determine processing budget from codebase analysis ═══
      var fileComplexity="moderate", estChanges=0, procHints=null;
      if (cbCtx&&cbCtx.ok&&cbCtx.analysis.files) {
        var fi=cbCtx.analysis.files.find(function(af){return thisName.indexOf(af.name)>=0});
        if (fi) { fileComplexity=fi.complexity||"moderate"; estChanges=fi.estimatedChanges||0; procHints=fi.processingHints||null; }
      }
      var cap=calcCapacity(fileComplexity,lineCount,isCross,estChanges,procHints);

      var fileEntry={name:thisName,targetName:targetFN,startedAt:new Date().toISOString(),startMs:Date.now(),completedAt:null,durationMs:0,status:"running",changes:0,capacity:cap.label};
      phB.files.push(fileEntry);

      // Step 1: Plan — deep per-file analysis (timeout/tokens from capacity)
      setLogs(function(p){return p.concat([{type:"file",file:thisName,targetFile:targetFN,st:"planning",ts:Date.now(),capacity:cap}])});
      audit.apiCalls++;
      var filePlan={ok:false};
      try {
        filePlan=await doFilePlan(f.content,thisName,sL,sV,tL,tV,mod,cbCtx,rs,targetFN,cap);
      } catch(planErr) {
        filePlan={ok:false,error:planErr.message};
      }
      var planChanges=filePlan.ok&&filePlan.plan?filePlan.plan.totalChanges||0:0;
      var planComplexity=filePlan.ok&&filePlan.plan?filePlan.plan.complexity||fileComplexity:fileComplexity;

      // Recalculate capacity if plan revealed different complexity
      if (planComplexity!==fileComplexity) {
        cap=calcCapacity(planComplexity,lineCount,isCross,planChanges||estChanges,procHints);
      }

      setLogs(function(p){return p.map(function(l){
        if(l.file!==thisName||l.type!=="file")return l;
        return Object.assign({},l,{st:"migrating",planChanges:planChanges,planComplexity:planComplexity,planOk:filePlan.ok,capacity:cap});
      })});

      // Step 2: Migrate — execute the plan (tokens/timeout from capacity)
      audit.apiCalls++;
      var r=await doMigrate(f.content,thisName,sL,sV,tL,tV,mod,pr,cbCtx,rs,targetFN,isCross?fileMap:null,filePlan,cap);
      var d=mkDiff(f.content,r.migrated);
      rs.push(Object.assign({},f,r,{diff:d,targetName:targetFN,targetPath:targetPath,isCross:isCross}));
      var thisChanges=r.changes.length;
      fileEntry.completedAt=new Date().toISOString();
      fileEntry.durationMs=Date.now()-fileEntry.startMs;
      fileEntry.status=r.engine==="fallback"?"error":"done";
      fileEntry.changes=thisChanges;
      fileEntry.engine=r.engine;
      setLogs(function(p){return p.map(function(l){
        if(l.file!==thisName||l.type!=="file")return l;
        var preview=r.changes.slice(0,3);
        var linesOrig=f.content.split("\n").length;
        var linesMig=r.migrated.split("\n").length;
        return Object.assign({},l,{st:"done",ch:thisChanges,durationMs:Date.now()-l.ts,preview:preview,linesOrig:linesOrig,linesMig:linesMig,tkI:_tks.last.i,tkO:_tks.last.o,capacity:cap});
      })});
      setProg(Math.round(W.a+W.b*((fileIdx+1)/fc)));
      setRes(rs.slice());
    };
    for (var i=0;i<fc;i++) { if (cancelRef.current) break; await migrateOneFile(i); }
    // Safety: ensure ALL file logs are marked done (handles any remaining closure edge cases)
    setLogs(function(p){return p.map(function(l){return l.type==="file"&&l.st!=="done"?Object.assign({},l,{st:"done",ch:l.ch||0}):l})});
    phaseEnd(phB,"done",{fileCount:fc});

    // ═══ PHASE B2: Consolidation — 2-phase: audit dependencies then fix ═══
    if (fc>1 && !cancelRef.current) {
      setMigPhase("consolidation");
      var isCross=sL!==tL;

      // B2a: Dependency Audit — map every connection before touching code
      var phB2a=phaseStart("B2a","Dependency Audit",{fileCount:fc});
      setLogs(function(p){return p.concat([{type:"phase",phase:"consolidation",subPhase:"audit",st:"run",ts:Date.now(),label:"Auditing cross-file dependencies..."}])});
      setProg(W.a+W.b+1);
      audit.apiCalls++;
      var depAudit=await doDependencyAudit(orderedFiles,rs,sL,sV,tL,tV,mod);
      var auditIssues=depAudit.ok&&depAudit.audit?(depAudit.audit.issues||[]).length:0;
      var auditConns=depAudit.ok&&depAudit.audit?(depAudit.audit.connections||[]).length:0;
      var auditBroken=depAudit.ok&&depAudit.audit?(depAudit.audit.connections||[]).filter(function(c){return !c.compatible}).length:0;
      phaseEnd(phB2a,"done",{issues:auditIssues,connections:auditConns,broken:auditBroken});
      setLogs(function(p){return p.map(function(l){return l.subPhase==="audit"&&l.type==="phase"?Object.assign({},l,{st:"done",issues:auditIssues,connections:auditConns,broken:auditBroken,durationMs:Date.now()-l.ts}):l})});

      // B2b: Consolidation Fix — use audit results to fix all issues
      var phB2b=phaseStart("B2b","Consolidation Fix",{fileCount:fc,auditIssues:auditIssues});
      setLogs(function(p){return p.concat([{type:"phase",phase:"consolidation",subPhase:"fix",st:"run",ts:Date.now(),label:"Fixing "+auditIssues+" issues across "+fc+" files..."}])});
      setProg(W.a+W.b+3);
      audit.apiCalls++;
      var consResult=await doConsolidation(orderedFiles,rs,sL,sV,tL,tV,mod,depAudit);
      if (consResult.ok&&consResult.files) {
        var consFixed=0;
        rs=rs.map(function(r){
          var consolidated=consResult.files[r.targetName||r.name]||consResult.files[r.name];
          if (consolidated&&consolidated!==r.migrated) {
            consFixed++;
            return Object.assign({},r,{migrated:consolidated,diff:mkDiff(r.content,consolidated),changes:r.changes.concat(["Cross-file consolidation"])});
          }
          return r;
        });
        setRes(rs.slice());
        phaseEnd(phB2b,"done",{fixedFiles:consFixed,totalFixes:(consResult.fixes||[]).length});
        setLogs(function(p){return p.map(function(l){return l.subPhase==="fix"&&l.type==="phase"?Object.assign({},l,{st:"done",fixed:consFixed,fixes:(consResult.fixes||[]).length,durationMs:Date.now()-l.ts}):l})});
      } else {
        phaseEnd(phB2b,"error",{error:consResult.error||"parse error"});
        setLogs(function(p){return p.map(function(l){return l.subPhase==="fix"&&l.type==="phase"?Object.assign({},l,{st:"error"}):l})});
      }
      setProg(W.a+W.b+W.b2);
    }

    // ═══ PHASE C+D LOOP: Check → Fix → Re-check (up to 2 iterations, stall detection) ═══
    // With strict 8-layer scoring, 90+ means production-ready
    var INT_PASS=90, INT_MAX=2;
    setMigPhase("integration");
    var intCheck=null, intIter=0, prevCtx=null, prevIssues=null, lastScore=-1;
    var bestScore=-1, bestRs=null; // Track best results for rollback
    for (var ii=0;ii<INT_MAX;ii++){
      if (cancelRef.current) break;
      intIter=ii+1;

      // C: Validate integration
      var phC=phaseStart("C"+intIter,"Integration Check #"+intIter,{iteration:intIter});
      setLogs(function(p){
        var existing=p.filter(function(l){return !(l.phase==="integration"&&l.type==="phase"&&l.st==="run")});
        return existing.concat([{type:"phase",phase:"integration",st:"run",iter:intIter,ts:Date.now()}]);
      });
      var progC=W.a+W.b+W.b2+Math.round((W.c+W.d)*(ii/(INT_MAX)))+2;
      setProg(progC);
      audit.apiCalls++;
      intCheck=await doIntegrationCheck(files,rs,sL,sV,tL,tV,mod,uiL,prevCtx);
      var intScore=intCheck.ok?(intCheck.result.score||0):0;
      var intIssues=intCheck.ok?(intCheck.result.issues||[]):[];
      var intAllIssues=intIssues.length;
      var critCount=intIssues.filter(function(x){return x.severity==="critical"}).length;
      var majorCount=intIssues.filter(function(x){return x.severity==="major"}).length;
      var modCount=intIssues.filter(function(x){return x.severity==="moderate"}).length;
      phaseEnd(phC,intCheck.ok?"done":"error",{score:intScore,issueCount:intAllIssues,criticalCount:critCount,majorCount:majorCount,moderateCount:modCount});

      setLogs(function(p){return p.map(function(l){return l.phase==="integration"&&l.type==="phase"&&l.st==="run"?Object.assign({},l,{st:"checked",score:intScore,issues:intAllIssues,iter:intIter,durationMs:Date.now()-l.ts}):l})});

      // ═══ REGRESSION GUARD: if score dropped after a fix, rollback to best version ═══
      if (ii>0 && bestScore>0 && intScore<bestScore-2) {
        // Score regressed — rollback to the best version we had
        rs=bestRs.map(function(r){return Object.assign({},r)});
        setRes(rs.slice());
        // Mark the audit phase as rolled back
        phC.rolledBack=true;
        phC.rolledBackScore=intScore;
        phC.score=bestScore;
        // Mark the current check log as rolled back (so chart excludes it)
        setLogs(function(p){
          var updated=p.map(function(l){
            if(l.phase==="integration"&&l.type==="phase"&&l.iter===intIter&&l.st==="checked")
              return Object.assign({},l,{st:"rolled_back",rolledBackScore:intScore});
            return l;
          });
          return updated.concat([{type:"phase",phase:"rollback",st:"done",iter:intIter,score:bestScore,prevScore:intScore,ts:Date.now(),detail:"Score dropped "+bestScore+" → "+intScore+", rolled back to best"}]);
        });
        // Restore best score for final audit
        intCheck=Object.assign({},intCheck,{result:Object.assign({},intCheck.result,{score:bestScore})});
        intScore=bestScore;
        break;
      }

      // Track best results
      if (intScore>bestScore) {
        bestScore=intScore;
        bestRs=rs.map(function(r){return Object.assign({},r)});
      }

      // Pass if score >= 90 with no critical/major issues
      var blockingIssues=intIssues.filter(function(is){return is.severity==="critical"||is.severity==="major"});
      if (intScore>=INT_PASS && blockingIssues.length===0) {
        setLogs(function(p){return p.map(function(l){return l.phase==="integration"&&l.type==="phase"?Object.assign({},l,{st:"done",score:intScore,issues:intAllIssues,iter:intIter,pass:true,durationMs:Date.now()-(l.ts||Date.now())}):l})});
        break;
      }

      // ═══ STALL DETECTION: if score didn't improve by >=3 pts after a fix, stop ═══
      if (ii>0 && lastScore>=0 && intScore<=lastScore+2) {
        setLogs(function(p){return p.concat([{type:"phase",phase:"stall",st:"done",iter:intIter,score:intScore,prevScore:lastScore,ts:Date.now()}])});
        break;
      }
      lastScore=intScore;

      // D: Fix — iteration 1 fixes all (including quality gaps), later iterations focus critical+major
      var fixableIssues=intIter<=2?intIssues:intIssues.filter(function(is){return is.severity==="critical"||is.severity==="major"||is.severity==="moderate"});
      if (fixableIssues.length===0) fixableIssues=intIssues; // fallback to all if filter is empty
      var phD=phaseStart("D"+intIter,"Integration Fix #"+intIter,{iteration:intIter,issueCount:fixableIssues.length});
      setMigPhase("qa");
      setLogs(function(p){return p.concat([{type:"phase",phase:"qa",st:"run",iter:intIter,issues:fixableIssues.length,ts:Date.now()}])});
      setProg(progC+Math.round((W.c+W.d)/(INT_MAX*2)));
      audit.apiCalls++;
      var fixResult=await doIntegrationFix(files,rs,fixableIssues,sL,sV,tL,tV,mod,intIter,prevIssues);
      var fixedFileCount=0;
      if (fixResult.ok&&fixResult.files) {
        rs=rs.map(function(r){
          var fixedCode=fixResult.files[r.targetName||r.name]||fixResult.files[r.name];
          if (fixedCode && fixedCode!==r.migrated) {
            fixedFileCount++;
            return Object.assign({},r,{migrated:fixedCode,diff:mkDiff(r.content,fixedCode),changes:r.changes.concat(["Integration fix #"+intIter]),intFixed:true});
          }
          return r;
        });
        setRes(rs.slice());
      }
      phaseEnd(phD,fixResult.ok?"done":"error",{fixedFiles:fixedFileCount,ok:fixResult.ok});
      setLogs(function(p){return p.map(function(l){return l.phase==="qa"&&l.type==="phase"&&l.st==="run"?Object.assign({},l,{st:"done",fixed:fixResult.ok,fixedFiles:fixedFileCount,iter:intIter,durationMs:Date.now()-l.ts}):l})});

      // Save current issues for escalation on next iteration
      prevIssues=intIssues;
      prevCtx={
        verified:(intCheck.ok?(intCheck.result.verified||[]):[]),
        fixedIssues:intIssues.map(function(is){return (is.files||[]).join("↔")+": "+is.msg}),
        modifiedFiles:rs.filter(function(r){var k=r.targetName||r.name;return fixResult.files&&(fixResult.files[k]||fixResult.files[r.name])}).map(function(r){return r.targetName||r.name}),
        untouchedFiles:rs.filter(function(r){var k=r.targetName||r.name;return !fixResult.files||(!(fixResult.files[k]||fixResult.files[r.name]))}).map(function(r){return r.targetName||r.name})
      };

      setLogs(function(p){return p.map(function(l){return l.phase==="integration"&&l.type==="phase"?Object.assign({},l,{st:"fixed",score:intScore,iter:intIter}):l})});
      setMigPhase("integration");
    }
    // Final integration status
    if (intCheck&&intCheck.ok&&intCheck.result.score<INT_PASS) {
      setLogs(function(p){return p.map(function(l){return l.phase==="integration"&&l.type==="phase"?Object.assign({},l,{st:"done",score:intCheck.result.score,iter:intIter,pass:false,durationMs:Date.now()-(l.ts||Date.now())}):l})});
    }
    setProg(100);
    if(globalTimerRef.current){clearTimeout(globalTimerRef.current);globalTimerRef.current=null;}
    _cancelled=false;_activeController=null;
    setMigPhase("done");
    setIntR(intCheck);

    // ═══ Finalize audit trail ═══
    audit.completedAt=new Date().toISOString();
    audit.totalDurationMs=Date.now()-migStart;
    audit.finalScore=intCheck&&intCheck.ok?intCheck.result.score:null;
    audit.finalPass=intCheck&&intCheck.ok?intCheck.result.pass:false;
    // Clean startMs from output (internal only)
    audit.phases.forEach(function(ph){delete ph.startMs;if(ph.files)ph.files.forEach(function(f){delete f.startMs})});
    setAuditTrail(audit);

    setHist(function(p){return [{id:Date.now(),date:new Date().toLocaleString(),from:(LANGS[sL]||{}).n+" "+sV,to:(LANGS[tL]||{}).n+" "+tV,ml:ml?ml.n:"",fc:files.length,results:rs,risks:rr,integration:intCheck,codebaseAnalysis:cbCtx,audit:audit}].concat(p)});
    // Notify user if tab is not focused
    if (document.hidden) { document.title="✅ Migración completada — "+APP.n; setTimeout(function(){document.title=APP.n},10000); }
    // Migration done — stay on migrating view to show Report Card
    // User clicks "→ Results" button in the Report Card to proceed
    } catch(pipeErr) { // ═══ PIPELINE CATCH — handle cancellations, timeouts, API errors ═══
      if(globalTimerRef.current){clearTimeout(globalTimerRef.current);globalTimerRef.current=null;}
      _cancelled=false;_activeController=null;
      var isCancelled=pipeErr&&(pipeErr.message||"").indexOf("cancelled")>=0;
      var isTimeout=pipeErr&&(pipeErr.message||"").indexOf("Timeout")>=0;
      if(!isCancelled){
        setLogs(function(p){return p.concat([{type:"phase",phase:"error",st:"done",ts:Date.now(),detail:(isTimeout?"⏱ ":"❌ ")+(pipeErr.message||"Unknown error")}])});
      }
      setMigPhase("done");
      // If we have partial results, show them
      if(res.length>0){
        setTimeout(function(){setVw("results")},1500);
      }
    }
  };

  var rst=function(){setVw("upload");setFiles([]);setSL("");setSV("");setTL("");setTV("");setRes([]);setRsk([]);setShR(false);setSelF(null);setLogs([]);setDet(null);setMan(false);setTOut(null);setDeepR(null);setDeepLd(false);setAiR(null);setFixR(null);setFixLd(false);setIntR(null);setCbA(null);setMigPhase("");setAuditTrail(null);setAudTab("pipeline");setAudExpand({});setAndReport(null);setAndReportLd(false);setShAndReport(false)};

  // ═══ PDF REPORT GENERATOR ═══
  var generatePDF=async function(){
    setPdfLd(true);
    try {
      // Load jspdf from CDN
      if (!window.jspdf) {
        await new Promise(function(resolve,reject){
          var s=document.createElement("script");
          s.src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.2/jspdf.umd.min.js";
          s.onload=resolve;s.onerror=reject;
          document.head.appendChild(s);
        });
      }
      var jsPDF=window.jspdf.jsPDF;
      var doc=new jsPDF({orientation:"portrait",unit:"mm",format:"a4"});
      var W=210,H=297,M=18,CW=W-2*M;
      var y=0;
      var navy="#0a2463",blue="#1d4ed8",green="#059669",red="#dc2626",orange="#d97706",gray="#64748b",ltgray="#94a3b8";

      // Helper functions
      var addPage=function(){doc.addPage();y=M;drawFooter()};
      var checkPage=function(need){if(y+need>H-22){addPage();return true}return false};
      var drawFooter=function(){
        doc.setDrawColor(200);doc.line(M,H-14,W-M,H-14);
        doc.setFontSize(6);doc.setTextColor(160);
        doc.text(APP.n+" v"+APP.v+" — "+APP.co,M,H-9);
        doc.text(t.pdfConfidential,W-M,H-9,{align:"right"});
        doc.text(""+doc.getNumberOfPages(),W/2,H-9,{align:"center"});
      };
      var section=function(title,icon){
        checkPage(18);
        doc.setFillColor(240,244,248);doc.rect(M,y,CW,10,"F");
        doc.setDrawColor(29,78,216);doc.line(M,y+10,M+CW,y+10);
        doc.setFontSize(11);doc.setFont("helvetica","bold");doc.setTextColor(10,36,99);
        doc.text(icon+" "+title,M+4,y+7);
        y+=14;
      };
      var kv=function(key,val,indent){
        checkPage(6);
        var x=M+(indent||0);
        doc.setFontSize(8);doc.setFont("helvetica","bold");doc.setTextColor(100);
        doc.text(key+":",x,y);
        doc.setFont("helvetica","normal");doc.setTextColor(40);
        doc.text(String(val),x+doc.getTextWidth(key+": ")+1,y);
        y+=5;
      };
      var para=function(text,sz,maxW){
        checkPage(10);
        doc.setFontSize(sz||8);doc.setFont("helvetica","normal");doc.setTextColor(60);
        var lines=doc.splitTextToSize(String(text),maxW||CW);
        lines.forEach(function(ln){checkPage(4);doc.text(ln,M,y);y+=3.5});
        y+=2;
      };
      var scoreCircle=function(score,cx,cy,r){
        var clr=score>=90?green:score>=70?orange:red;
        doc.setDrawColor(clr);doc.setLineWidth(1);
        doc.circle(cx,cy,r);
        doc.setFontSize(r*1.4);doc.setFont("helvetica","bold");doc.setTextColor(clr);
        doc.text(String(score),cx,cy+r*0.4,{align:"center"});
      };
      var tableRow=function(cols,widths,bold,bgColor){
        checkPage(7);
        var x=M;
        if(bgColor){doc.setFillColor(bgColor[0],bgColor[1],bgColor[2]);doc.rect(M,y-3.5,CW,6,"F")}
        cols.forEach(function(col,i){
          doc.setFontSize(7);doc.setFont("helvetica",bold?"bold":"normal");
          doc.setTextColor(bold?10:60,bold?36:60,bold?99:60);
          var txt=String(col||"").slice(0,Math.floor(widths[i]/1.8));
          doc.text(txt,x+1,y);
          x+=widths[i];
        });
        y+=5;
      };

      // ═══ PAGE 1: COVER ═══
      // Navy header band
      doc.setFillColor(10,36,99);doc.rect(0,0,W,90,"F");
      // Blue accent bar
      doc.setFillColor(29,78,216);doc.rect(0,90,W,4,"F");

      // Title
      doc.setFontSize(32);doc.setFont("helvetica","bold");doc.setTextColor(255);
      doc.text(APP.n,W/2,40,{align:"center"});
      doc.setFontSize(12);doc.setFont("helvetica","normal");
      doc.text(t.pdfTitle,W/2,52,{align:"center"});

      // Migration arrow
      var srcN=(LANGS[sL]||{}).n||sL,tgtN=(LANGS[tL]||{}).n||tL;
      doc.setFontSize(16);doc.setFont("helvetica","bold");
      doc.text(srcN+" "+sV+"  →  "+tgtN+" "+tV,W/2,72,{align:"center"});
      doc.setFontSize(9);doc.setFont("helvetica","normal");
      doc.text(res.length+" "+t.files+" · "+(MODELS.find(function(m){return m.id===mod})||{n:"?"}).n,W/2,82,{align:"center"});

      // Info block below cover
      y=104;
      doc.setFillColor(248,250,252);doc.rect(M,96,CW,40,"F");
      doc.setDrawColor(226);doc.rect(M,96,CW,40);
      kv(t.pdfDate,new Date().toLocaleString(),4);
      kv(t.pdfGenBy,APP.n+" v"+APP.v+" — "+APP.co,4);
      kv(t.pdfModel,(MODELS.find(function(m){return m.id===mod})||{n:"?"}).n+" ("+mod+")",4);
      kv(t.origin,srcN+" "+sV,4);
      kv(t.dest,tgtN+" "+tV,4);
      if(auditTrail){kv(t.pdfTotalTime,fmtMs(auditTrail.totalDurationMs),4);kv(t.pdfApiCalls,String(auditTrail.apiCalls),4)}

      // Score badge if available
      if(intR&&intR.ok&&intR.result.score!=null){
        scoreCircle(intR.result.score,W-M-12,110,10);
      }

      y=144;
      drawFooter();

      // ═══ PAGE 2: EXECUTIVE SUMMARY + INTEGRATION ═══
      addPage();
      section(t.pdfExecSum,"📋");

      // Migration summary
      kv(t.type,mt==="version"?t.updVer:t.chgLang);
      kv(t.filesLbl,res.length+" "+t.files);
      kv(t.pdfChanges,res.reduce(function(s,r){return s+r.changes.length},0)+" total");
      if(rsk.length>0)kv(t.risks,rsk.length+" "+t.issuesFound);
      y+=4;

      // Per-file summary table
      tableRow([t.filesLbl,t.pdfChanges,"Lines +","-","Engine"],[50,40,22,22,40],true,[240,244,248]);
      res.forEach(function(r){
        var d=r.diff||[];
        var ad=d.filter(function(x){return x.t==="add"}).length;
        var rm=d.filter(function(x){return x.t==="del"}).length;
        tableRow([(r.targetName?r.name+" → "+r.targetName:(r.path||r.name)),r.changes.length+" "+t.changes,"+"+ad,"-"+rm,r.engine||"claude-ai"],[50,40,22,22,40]);
      });
      y+=6;

      // ═══ INTEGRATION REPORT ═══
      if(intR&&intR.ok){
        section(t.pdfIntReport,"🔗");
        var ir=intR.result;

        // Score + verdict
        scoreCircle(ir.score,M+8,y+4,7);
        doc.setFontSize(10);doc.setFont("helvetica","bold");doc.setTextColor(10,36,99);
        doc.text(t.pdfScore+": "+ir.score+"/100",M+20,y+2);
        doc.setFontSize(8);doc.setFont("helvetica","normal");doc.setTextColor(ir.pass?5:220,ir.pass?150:38,ir.pass?105:38);
        doc.text(ir.pass?t.intPass:t.intFail,M+20,y+7);
        y+=14;

        // Summary
        if(ir.summary){para(ir.summary,8)}
        if(ir.scoreBreakdown){
          doc.setFontSize(7);doc.setFont("courier","normal");doc.setTextColor(120);
          doc.text(ir.scoreBreakdown,M,y);y+=5;
        }

        // Issues
        if(ir.issues&&ir.issues.length>0){
          y+=2;
          doc.setFontSize(9);doc.setFont("helvetica","bold");doc.setTextColor(220,38,38);
          doc.text(t.pdfIssues+" ("+ir.issues.length+")",M,y);y+=5;
          ir.issues.forEach(function(is){
            checkPage(12);
            doc.setFillColor(is.severity==="critical"?254:255,is.severity==="critical"?242:251,is.severity==="critical"?242:235);
            doc.rect(M,y-3,CW,is.fix?10:6,"F");
            doc.setFontSize(6);doc.setFont("helvetica","bold");
            doc.setTextColor(is.severity==="critical"?220:217,is.severity==="critical"?38:119,is.severity==="critical"?38:6);
            doc.text("["+is.severity.toUpperCase()+"] "+(is.files||[]).join(" ↔ ")+" ("+is.category+")",M+2,y);
            y+=3.5;
            doc.setFont("helvetica","normal");doc.setFontSize(7);doc.setTextColor(80);
            var issueLines=doc.splitTextToSize(is.msg,CW-4);
            issueLines.slice(0,2).forEach(function(ln){doc.text(ln,M+2,y);y+=3});
            if(is.fix){doc.setFont("courier","normal");doc.setFontSize(6);doc.setTextColor(100);doc.text("Fix: "+is.fix.slice(0,120),M+2,y);y+=3}
            y+=2;
          });
        }

        // Verified items
        if(ir.verified&&ir.verified.length>0){
          y+=2;
          doc.setFontSize(9);doc.setFont("helvetica","bold");doc.setTextColor(5,150,105);
          doc.text(t.pdfVerified+" ("+ir.verified.length+")",M,y);y+=5;
          ir.verified.forEach(function(v){
            checkPage(5);
            doc.setFontSize(7);doc.setFont("helvetica","normal");doc.setTextColor(5,150,105);
            doc.text("✓ "+v.slice(0,120),M+2,y);y+=4;
          });
        }
      }

      // ═══ AUDIT TRAIL ═══
      if(auditTrail){
        checkPage(40);
        section(t.pdfAuditTrail,"⏱️");

        // Summary metrics
        doc.setFillColor(240,244,248);doc.rect(M,y-2,CW,14,"F");
        doc.setFontSize(14);doc.setFont("helvetica","bold");doc.setTextColor(10,36,99);
        doc.text(fmtMs(auditTrail.totalDurationMs),M+4,y+6);
        doc.setFontSize(7);doc.setTextColor(120);
        doc.text(t.pdfTotalTime,M+4,y+10);

        doc.setFontSize(12);doc.setFont("helvetica","bold");doc.setTextColor(29,78,216);
        doc.text(String(auditTrail.apiCalls),M+50,y+6);
        doc.setFontSize(7);doc.setTextColor(120);
        doc.text(t.pdfApiCalls,M+50,y+10);

        doc.setFontSize(12);doc.setFont("helvetica","bold");doc.setTextColor(10,36,99);
        doc.text(String(auditTrail.config.fileCount),M+90,y+6);
        doc.setFontSize(7);doc.setTextColor(120);
        doc.text(t.filesLbl,M+90,y+10);

        if(auditTrail.finalScore!=null){
          scoreCircle(auditTrail.finalScore,W-M-12,y+4,7);
        }
        y+=18;

        // Phase table
        tableRow([t.pdfPhase,"",t.pdfDuration,t.auditStatus],[70,40,34,30],true,[240,244,248]);
        auditTrail.phases.forEach(function(ph){
          checkPage(6);
          tableRow([ph.id+" — "+ph.name,ph.detail||"",fmtMs(ph.durationMs),ph.status],[70,40,34,30]);
          // Sub-rows for file details
          if(ph.files){
            ph.files.forEach(function(fl){
              checkPage(5);
              doc.setFontSize(6);doc.setFont("helvetica","normal");doc.setTextColor(120);
              doc.text("    └ "+fl.name+" — "+fl.changes+" "+t.changes+" — "+fmtMs(fl.durationMs),M+2,y);
              y+=4;
            });
          }
        });

        // Timeline bar chart
        y+=4;checkPage(20);
        doc.setFontSize(7);doc.setFont("helvetica","bold");doc.setTextColor(100);
        doc.text(t.auditTimeline,M,y);y+=5;
        var barH=5,barW=CW-30;
        auditTrail.phases.forEach(function(ph){
          checkPage(8);
          var pct=auditTrail.totalDurationMs>0?Math.max(2,Math.round((ph.durationMs/auditTrail.totalDurationMs)*100)):0;
          doc.setFontSize(5);doc.setFont("helvetica","bold");doc.setTextColor(100);
          doc.text(ph.id,M,y+3);
          doc.setFillColor(230);doc.rect(M+12,y,barW,barH,"F");
          var colors={A:[99,102,241],B:[29,78,216],C1:[5,150,105],C2:[5,150,105],D1:[217,119,6],D2:[217,119,6]};
          var rgb=colors[ph.id]||[29,78,216];
          doc.setFillColor(rgb[0],rgb[1],rgb[2]);doc.rect(M+12,y,barW*pct/100,barH,"F");
          doc.setFontSize(5);doc.setTextColor(80);
          doc.text(fmtMs(ph.durationMs),M+12+barW+2,y+3.5);
          y+=7;
        });
      }

      // ═══ RISKS ═══
      if(rsk.length>0){
        checkPage(20);
        section(t.pdfRisks,"⚠️");
        rsk.forEach(function(r){
          checkPage(8);
          var clr=r.lv==="high"?[220,38,38]:r.lv==="medium"?[217,119,6]:[5,150,105];
          doc.setFillColor(r.lv==="high"?254:r.lv==="medium"?255:240,r.lv==="high"?242:r.lv==="medium"?251:253,r.lv==="high"?242:r.lv==="medium"?235:244);
          doc.rect(M,y-3,CW,7,"F");
          doc.setFontSize(6);doc.setFont("helvetica","bold");doc.setTextColor(clr[0],clr[1],clr[2]);
          doc.text("["+r.lv.toUpperCase()+"]",M+2,y);
          doc.setFontSize(7);doc.setFont("helvetica","bold");doc.setTextColor(40);
          doc.text(r.cat,M+22,y);
          doc.setFont("helvetica","normal");doc.setTextColor(80);
          doc.text("— "+r.msg,M+22+doc.getTextWidth(r.cat+" "),y);
          y+=6;
        });
      }

      // ═══ PER-FILE DETAILS ═══
      section(t.pdfFiles,"📁");
      res.forEach(function(r,idx){
        checkPage(20);
        // File header
        doc.setFillColor(29,78,216);doc.rect(M,y-3,CW,8,"F");
        doc.setFontSize(9);doc.setFont("helvetica","bold");doc.setTextColor(255);
        doc.text((idx+1)+". "+(r.targetName||(r.path||r.name))+(r.isCross?" ← "+r.name:""),M+3,y+2);
        y+=8;

        // Changes list
        if(r.changes&&r.changes.length>0){
          doc.setFontSize(7);doc.setFont("helvetica","bold");doc.setTextColor(10,36,99);
          doc.text(t.pdfChanges+" ("+r.changes.length+"):",M,y);y+=4;
          r.changes.forEach(function(ch){
            checkPage(5);
            doc.setFontSize(6);doc.setFont("helvetica","normal");doc.setTextColor(80);
            doc.text("• "+ch.slice(0,130),M+3,y);y+=3.5;
          });
          y+=2;
        }

        // Diff stats
        var d=r.diff||[];
        var ad=d.filter(function(x){return x.t==="add"}).length;
        var rm=d.filter(function(x){return x.t==="del"}).length;
        var md=d.filter(function(x){return x.t==="mod"}).length;
        doc.setFontSize(7);doc.setTextColor(80);
        doc.text("+"+ad+" added  -"+rm+" removed  ~"+md+" modified  ("+d.length+" total lines)",M,y);
        y+=6;

        // Code preview (first 30 lines of migrated code)
        checkPage(15);
        doc.setFillColor(248,250,252);doc.rect(M,y-2,CW,Math.min(50,6+r.migrated.split("\n").slice(0,20).length*2.8),"F");
        doc.setDrawColor(200);doc.rect(M,y-2,CW,Math.min(50,6+r.migrated.split("\n").slice(0,20).length*2.8));
        doc.setFontSize(4.5);doc.setFont("courier","normal");doc.setTextColor(60);
        var codeLines=r.migrated.split("\n").slice(0,20);
        codeLines.forEach(function(ln,li){
          if(y>H-24){return}
          doc.setTextColor(180);doc.text(String(li+1).padStart(3," "),M+1,y);
          doc.setTextColor(50);doc.text(ln.slice(0,130),M+10,y);
          y+=2.8;
        });
        if(r.migrated.split("\n").length>20){
          doc.setTextColor(140);doc.text("... ("+(r.migrated.split("\n").length-20)+" more lines)",M+10,y);y+=3;
        }
        y+=6;
      });

      // ═══ FINAL PAGE: STAMP ═══
      checkPage(30);
      y+=10;
      doc.setDrawColor(200);doc.line(M,y,W-M,y);y+=8;
      doc.setFontSize(8);doc.setFont("helvetica","italic");doc.setTextColor(140);
      doc.text(t.pdfGenBy+" "+APP.n+" v"+APP.v,W/2,y,{align:"center"});y+=4;
      doc.text(new Date().toISOString(),W/2,y,{align:"center"});y+=4;
      doc.text(t.pdfConfidential,W/2,y,{align:"center"});

      // Save
      var fname="MigraOps_Report_"+srcN.replace(/\s/g,"")+"_to_"+tgtN.replace(/\s/g,"")+"_"+new Date().toISOString().slice(0,10)+".pdf";
      doc.save(fname);
    } catch(e) {
      console.error("PDF generation error:",e);
      alert("Error generating PDF: "+e.message);
    }
    setPdfLd(false);
  };

  var S={
    card:{background:T.w,border:"1px solid "+T.bdL,borderRadius:14,overflow:"hidden",boxShadow:T.shadowSm},
    cH:{padding:"12px 20px",borderBottom:"1px solid "+T.bdL,display:"flex",alignItems:"center",justifyContent:"space-between",background:T.blM},
    btn:function(v){
      var b={padding:"8px 18px",borderRadius:10,border:"none",cursor:"pointer",fontSize:11,fontWeight:700,fontFamily:T.ui,display:"inline-flex",alignItems:"center",gap:6,transition:"all .15s"};
      if(v==="p")return Object.assign({},b,{background:"linear-gradient(135deg,"+T.gradA+","+T.gradB+")",color:"#fff"});
      if(v==="g")return Object.assign({},b,{background:T.g,color:"#fff"});
      if(v==="ai")return Object.assign({},b,{background:"#7c3aed",color:"#fff"});
      if(v==="r")return Object.assign({},b,{background:T.errBg,color:T.r,border:"1px solid "+T.errBd});
      return Object.assign({},b,{background:"transparent",color:T.txM,border:"1px solid "+T.bd});
    },
    sel:{padding:"8px 12px",borderRadius:10,border:"1px solid "+T.bd,background:T.inputBg,color:T.tx,fontSize:12,fontFamily:T.ui,outline:"none",cursor:"pointer",width:"100%"},
    input:{padding:"8px 12px",borderRadius:10,border:"1px solid "+T.bd,background:T.inputBg,color:T.tx,fontSize:12,fontFamily:T.ui,outline:"none",width:"100%",boxSizing:"border-box"}
  };

  var bR=function(lv){var m={high:{bg:T.errBg,c:T.r,l:t.hi},medium:{bg:T.warnBg,c:T.y,l:t.med},low:{bg:T.okBg,c:T.g,l:t.lo}};var x=m[lv]||m.low;return <span style={{padding:"2px 8px",borderRadius:16,fontSize:9,fontWeight:700,background:x.bg,color:x.c}}>{x.l}</span>};

  return (
    <div style={{minHeight:"100vh",background:T.bg,color:T.tx,fontFamily:T.ui,transition:"background .3s,color .3s"}}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700;800&display=swap" rel="stylesheet"/>
      <style dangerouslySetInnerHTML={{__html:"@keyframes pulse{0%,100%{opacity:.4;transform:translateX(-30%)}50%{opacity:1;transform:translateX(30%)}}@keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}@keyframes scaleIn{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}*{scrollbar-width:thin;scrollbar-color:"+T.bd+" transparent}::-webkit-scrollbar{width:6px}::-webkit-scrollbar-thumb{background:"+T.bd+";border-radius:3px}"}} />

      {/* CONFIG MODAL */}
      {shCfg && (function(){
        var pKeys=Object.keys(PARADIGM_MAPS);
        var activePMap=pMapEdit?PARADIGM_MAPS[pMapEdit]:null;
        var pSections=activePMap?[
          {k:"stdlib",l:t.pStdlib,ic:"📚",items:activePMap.stdlib},
          {k:"patterns",l:t.pPatterns,ic:"🔄",items:activePMap.patterns},
          {k:"modules",l:t.pModules,ic:"📦",items:activePMap.modules},
          {k:"async",l:t.pAsync,ic:"⚡",items:activePMap.async}
        ].concat(activePMap.types?[{k:"types",l:t.pTypes,ic:"🔷",items:activePMap.types}]:[]):[];

        return <div style={{position:"fixed",inset:0,zIndex:100,display:"flex",alignItems:"center",justifyContent:"center",background:T.modalBg}} onClick={function(){setShCfg(false)}}>
        <div role="dialog" aria-modal="true" aria-label={t.aiCfg} style={{background:T.w,borderRadius:16,width:isMobile?"95vw":860,maxHeight:"90vh",overflow:"hidden",boxShadow:T.shadowLg,display:"flex",flexDirection:"column"}} onClick={function(e){e.stopPropagation()}}>

          {/* Modal header */}
          <div style={{padding:"16px 24px",borderBottom:"1px solid "+T.bdL,display:"flex",justifyContent:"space-between",alignItems:"center",background:"linear-gradient(135deg,#0a2463,#1e3a6e)",flexShrink:0}}>
            <div><div style={{fontSize:16,fontWeight:800,color:"#fff"}}>{"🧠 "+t.aiCfg}</div><div style={{fontSize:11,color:"#93c5fd"}}>{t.aiDesc2}</div></div>
            <button onClick={function(){setShCfg(false)}} style={{background:"rgba(255,255,255,.15)",border:"none",fontSize:14,cursor:"pointer",color:"#fff",width:28,height:28,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center"}}>{"✕"}</button>
          </div>

          {/* Tab bar */}
          <div style={{display:"flex",gap:0,borderBottom:"1px solid "+T.bdL,background:T.cBg,flexShrink:0}}>
            {[{k:"prompts",l:"Prompts",ic:"📝"},{k:"paradigm",l:t.pMaps,ic:"🗺️"}].map(function(tb){
              return <button key={tb.k} onClick={function(){setCfgTab(tb.k)}} style={{flex:1,padding:"10px 16px",border:"none",borderBottom:cfgTab===tb.k?"3px solid "+T.bl:"3px solid transparent",cursor:"pointer",fontSize:11,fontWeight:700,fontFamily:T.ui,background:cfgTab===tb.k?T.w:"transparent",color:cfgTab===tb.k?T.nv:T.txD,display:"flex",alignItems:"center",justifyContent:"center",gap:6,transition:"all .15s"}}>{tb.ic+" "+tb.l}</button>
            })}
          </div>

          {/* Tab content — scrollable */}
          <div style={{flex:1,overflow:"auto",padding:20}}>

            {/* PROMPTS TAB */}
            {cfgTab==="prompts"&&<div style={{display:"flex",flexDirection:"column",gap:16}}>
              <div style={S.card}><div style={S.cH}><span style={{fontWeight:700,color:T.nv}}>{"🔄 "+t.migP}</span><button onClick={function(){setPr(function(p){return Object.assign({},p,{mig:JSON.parse(JSON.stringify(DPROMPTS.mig))})})}} style={S.btn()}>{t.reset}</button></div>
                <div style={{padding:14,display:"flex",flexDirection:"column",gap:10}}>
                  <div><label style={{fontSize:10,fontWeight:700,color:T.txD}}>{t.sysP}</label><div style={{fontSize:8,color:T.txD,marginTop:2,marginBottom:4}}>{"Variables: {SOURCE}, {SOURCE_VER}, {TARGET}, {TARGET_VER}"}</div><textarea value={pr.mig.sys} onChange={function(e){setPr(function(p){return Object.assign({},p,{mig:Object.assign({},p.mig,{sys:e.target.value})})})}} style={{width:"100%",minHeight:200,padding:10,borderRadius:8,border:"1px solid "+T.bd,fontFamily:T.f,fontSize:10,lineHeight:1.5,resize:"vertical",boxSizing:"border-box"}}/></div>
                  <div><label style={{fontSize:10,fontWeight:700,color:T.txD}}>{t.guide}</label><div style={{fontSize:8,color:T.txD,marginTop:2,marginBottom:4}}>{"10 directivas Staff-level — inventario, contratos, APIs, async, tipos, errores, seguridad, módulos, idiomas, completitud"}</div><textarea value={pr.mig.guide.join("\n")} onChange={function(e){setPr(function(p){return Object.assign({},p,{mig:Object.assign({},p.mig,{guide:e.target.value.split("\n").filter(Boolean)})})})}} style={{width:"100%",minHeight:160,padding:10,borderRadius:8,border:"1px solid "+T.bd,fontFamily:T.f,fontSize:10,lineHeight:1.5,resize:"vertical",boxSizing:"border-box"}}/></div>
                </div></div>
              <div style={S.card}><div style={S.cH}><span style={{fontWeight:700,color:T.nv}}>{"🤖 "+t.revP}</span><button onClick={function(){setPr(function(p){return Object.assign({},p,{rev:JSON.parse(JSON.stringify(DPROMPTS.rev))})})}} style={S.btn()}>{t.reset}</button></div>
                <div style={{padding:14,display:"flex",flexDirection:"column",gap:10}}>
                  <div><label style={{fontSize:10,fontWeight:700,color:T.txD}}>{t.sysP}</label><div style={{fontSize:8,color:T.txD,marginTop:2,marginBottom:4}}>{"Framework de evaluación en 5 dimensiones con scoring ponderado"}</div><textarea value={pr.rev.sys} onChange={function(e){setPr(function(p){return Object.assign({},p,{rev:Object.assign({},p.rev,{sys:e.target.value})})})}} style={{width:"100%",minHeight:200,padding:10,borderRadius:8,border:"1px solid "+T.bd,fontFamily:T.f,fontSize:10,lineHeight:1.5,resize:"vertical",boxSizing:"border-box"}}/></div>
                  <div><label style={{fontSize:10,fontWeight:700,color:T.txD}}>{t.crit}</label><div style={{fontSize:8,color:T.txD,marginTop:2,marginBottom:4}}>{"12 criterios Principal-level — funcional, sintaxis, idiomática, async, seguridad, errores, contratos, dependencias, tipos, performance, recursos, completitud"}</div><textarea value={pr.rev.crit.join("\n")} onChange={function(e){setPr(function(p){return Object.assign({},p,{rev:Object.assign({},p.rev,{crit:e.target.value.split("\n").filter(Boolean)})})})}} style={{width:"100%",minHeight:160,padding:10,borderRadius:8,border:"1px solid "+T.bd,fontFamily:T.f,fontSize:10,lineHeight:1.5,resize:"vertical",boxSizing:"border-box"}}/></div>
                </div></div>
            </div>}

            {/* PARADIGM MAPS TAB */}
            {cfgTab==="paradigm"&&<div style={{display:"flex",flexDirection:"column",gap:16}}>

              {/* Description */}
              <div style={{padding:"12px 16px",borderRadius:10,background:"linear-gradient(135deg,"+T.blM+",#ede9fe30)",border:"1px solid "+T.bdL}}>
                <div style={{fontSize:12,fontWeight:700,color:T.nv,marginBottom:4}}>{"🗺️ "+t.pMaps}</div>
                <div style={{fontSize:10,color:T.txM,lineHeight:1.6}}>{t.pMapsDesc+". These mappings are injected into migration prompts, consolidation, and integration fix phases for cross-language migrations. Each mapping provides concrete stdlib translations, code patterns, module system rules, and async model conversions."}</div>
              </div>

              {/* Map selector */}
              <div style={{display:"grid",gridTemplateColumns:"repeat("+Math.min(pKeys.length,3)+",1fr)",gap:8}}>
                {pKeys.map(function(k){
                  var m=PARADIGM_MAPS[k];
                  var isActive=pMapEdit===k;
                  var parts=k.split("\u2192");
                  var fromL=parts[0],toL=parts[1]||"";
                  var fromLang=Object.keys(LANGS).find(function(lk){return lk===fromL})||fromL;
                  var toLang=Object.keys(LANGS).find(function(lk){return lk===toL})||toL;
                  return <div key={k} onClick={function(){setPMapEdit(isActive?null:k)}} style={{padding:12,borderRadius:10,cursor:"pointer",border:"2px solid "+(isActive?T.bl:T.bdL),background:isActive?T.blM:T.w,transition:"all .15s"}}>
                    <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:6}}>
                      <span style={{fontSize:16}}>{(LANGS[fromLang]||{i:"?"}).i}</span>
                      <span style={{fontSize:10,color:T.txD}}>{"→"}</span>
                      <span style={{fontSize:16}}>{(LANGS[toLang]||{i:"?"}).i}</span>
                    </div>
                    <div style={{fontSize:11,fontWeight:700,color:T.nv}}>{m.title}</div>
                    <div style={{fontSize:9,color:T.txD,marginTop:2}}>{m.stdlib.length+" stdlib + "+m.patterns.length+" patterns"+(m.types?" + "+m.types.length+" types":"")}</div>
                    {isActive&&<div style={{marginTop:4,fontSize:8,fontWeight:700,color:T.bl}}>{"▼ EXPANDED"}</div>}
                  </div>
                })}
              </div>

              {/* Active map detail */}
              {activePMap&&<div style={Object.assign({},S.card,{overflow:"hidden"})}>
                <div style={{padding:"10px 16px",background:"linear-gradient(135deg,#0a2463,#1e3a6e)",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <span style={{fontSize:14,color:"#fff"}}>{activePMap.title}</span>
                    <span style={{fontSize:8,padding:"2px 8px",borderRadius:10,background:"rgba(255,255,255,.2)",color:"#93c5fd",fontWeight:700}}>{t.pMapsActive}</span>
                  </div>
                  <span style={{fontSize:9,color:"#93c5fd",fontFamily:T.f}}>{pSections.reduce(function(s,sec){return s+sec.items.length},0)+" rules"}</span>
                </div>

                {pSections.map(function(sec){
                  return <div key={sec.k} style={{borderBottom:"1px solid "+T.bdL}}>
                    <div style={{padding:"8px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",background:T.cBg}}>
                      <div style={{display:"flex",alignItems:"center",gap:6}}>
                        <span style={{fontSize:12}}>{sec.ic}</span>
                        <span style={{fontSize:10,fontWeight:700,color:T.nv}}>{sec.l}</span>
                        <span style={{fontSize:8,color:T.txD,fontFamily:T.f}}>{sec.items.length+" rules"}</span>
                      </div>
                    </div>
                    <div style={{padding:"6px 16px 8px"}}>
                      {sec.items.map(function(item,i){
                        var parts=item.split("\u2192");
                        var hasArrow=parts.length>1;
                        return <div key={i} style={{padding:"3px 0",fontSize:9,fontFamily:T.f,lineHeight:1.5,display:"flex",alignItems:"flex-start",gap:4,borderBottom:i<sec.items.length-1?"1px solid "+T.bdL+"50":"none"}}>
                          <span style={{color:T.txD,fontSize:8,flexShrink:0,marginTop:1}}>{"\u2022"}</span>
                          {hasArrow
                            ? <span><span style={{color:T.r,fontWeight:600}}>{parts[0].trim()}</span><span style={{color:T.txD}}>{" \u2192 "}</span><span style={{color:T.g,fontWeight:600}}>{parts.slice(1).join("\u2192").trim()}</span></span>
                            : <span style={{color:T.txM}}>{item}</span>}
                        </div>
                      })}
                    </div>
                  </div>
                })}
              </div>}

              {/* No maps message */}
              {pKeys.length===0&&<div style={{textAlign:"center",padding:30,color:T.txD,fontSize:11}}>{t.pMapsNone}</div>}

            </div>}
          </div>
        </div>
      </div>
      })()}

      {/* HEADER */}
      <header style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 24px",borderBottom:"1px solid "+T.bdL,background:T.hdrBg,position:"sticky",top:0,zIndex:50}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:26,height:26,borderRadius:6,background:"linear-gradient(135deg,"+T.nv+","+T.bl+")",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:10,fontWeight:900}}>MO</div>
          <span style={{fontSize:14,fontWeight:800,color:T.nv}}>{APP.n}</span>
          <span style={{fontSize:8,color:T.txD}}>{APP.co}</span>
        </div>
        <nav role="navigation" aria-label="Main navigation" style={{display:"flex",gap:2,background:T.cBg,borderRadius:8,padding:2,border:"1px solid "+T.bdL}}>
          {[{k:"upload",l:t.upload,s:true,sc:"1"},{k:"configure",l:t.config,s:files.length>0,sc:"2"},{k:"results",l:t.results,s:res.length>0,sc:"3"},{k:"history",l:t.history,s:true,sc:"4"}].filter(function(n){return n.s}).map(function(n){
            return <button key={n.k} onClick={function(){setVw(n.k)}} title={n.l+" ("+n.sc+")"} style={{padding:"4px 12px",borderRadius:6,border:"none",cursor:"pointer",fontSize:9,fontWeight:600,fontFamily:T.ui,background:vw===n.k?T.gradA:"transparent",color:vw===n.k?"#fff":T.txD,transition:"all .15s"}}>{n.l}</button>
          })}
        </nav>
        <div style={{display:"flex",gap:4}}>
          {UILANGS.map(function(lg){
            return <button key={lg.code} onClick={function(){changeUiL(lg.code)}} title={lg.label} style={{padding:"2px 6px",borderRadius:6,border:uiL===lg.code?"2px solid "+T.bl:"1px solid "+T.bdL,background:uiL===lg.code?T.blP:T.w,cursor:"pointer",fontSize:12}}>{lg.flag}</button>
          })}
          <button onClick={toggleDark} title={dark?"Light mode":"Dark mode"} style={{padding:"2px 8px",borderRadius:6,border:"1px solid "+T.bdL,background:T.w,cursor:"pointer",fontSize:12}}>{dark?"☀️":"🌙"}</button>
        </div>
      </header>

      <main role="main" style={{maxWidth:1200,margin:"0 auto",padding:"20px 24px"}}>

      {/* UPLOAD */}
      {vw==="upload" && <div style={{display:"flex",flexDirection:"column",gap:16}}>

        {/* ── Hero drop zone ── */}
        <div onDragOver={function(e){e.preventDefault();setDrg(true)}} onDragLeave={function(){setDrg(false)}} onDrop={function(e){e.preventDefault();setDrg(false);if(e.dataTransfer.files.length)addF(e.dataTransfer.files)}} onClick={function(){if(fr.current)fr.current.click()}} style={{position:"relative",borderRadius:16,cursor:"pointer",overflow:"hidden",background:drg?"linear-gradient(135deg,#dbeafe,#ede9fe)":T.w,border:"2px dashed "+(drg?T.bl:T.bd),padding:files.length>0?"24px 24px 18px":"40px 24px 32px",textAlign:"center",transition:"all .25s ease"}}>
          <input ref={fr} type="file" multiple accept=".py,.js,.mjs,.ts,.tsx,.java,.cs,.go,.rs,.php,.rb,.kt,.kts" style={{display:"none"}} onChange={function(e){addF(e.target.files)}}/>
          {/* Animated corner accents */}
          <div style={{position:"absolute",top:0,left:0,width:32,height:32,borderTop:"3px solid "+T.bl,borderLeft:"3px solid "+T.bl,borderRadius:"16px 0 0 0",opacity:drg?1:.3,transition:"opacity .2s"}}/>
          <div style={{position:"absolute",top:0,right:0,width:32,height:32,borderTop:"3px solid "+T.bl,borderRight:"3px solid "+T.bl,borderRadius:"0 16px 0 0",opacity:drg?1:.3,transition:"opacity .2s"}}/>
          <div style={{position:"absolute",bottom:0,left:0,width:32,height:32,borderBottom:"3px solid "+T.bl,borderLeft:"3px solid "+T.bl,borderRadius:"0 0 0 16px",opacity:drg?1:.3,transition:"opacity .2s"}}/>
          <div style={{position:"absolute",bottom:0,right:0,width:32,height:32,borderBottom:"3px solid "+T.bl,borderRight:"3px solid "+T.bl,borderRadius:"0 0 16px 0",opacity:drg?1:.3,transition:"opacity .2s"}}/>

          {files.length===0 ? <div>
            <div style={{width:56,height:56,borderRadius:16,background:"linear-gradient(135deg,"+T.nv+","+T.bl+")",display:"inline-flex",alignItems:"center",justifyContent:"center",marginBottom:12}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            </div>
            <div style={{fontSize:18,fontWeight:800,color:T.nv,marginBottom:4,letterSpacing:"-.02em"}}>{t.dropTitle}</div>
            <div style={{fontSize:12,color:T.txM}}>{t.orBrowse}</div>
            <div style={{marginTop:14,display:"flex",justifyContent:"center",gap:6,flexWrap:"wrap"}}>
              {Object.keys(LANGS).map(function(k){return <span key={k} style={{padding:"3px 10px",borderRadius:20,fontSize:9,fontWeight:600,background:LANGS[k].c+"12",color:LANGS[k].c,border:"1px solid "+LANGS[k].c+"25"}}>{LANGS[k].i+" "+LANGS[k].n}</span>})}
            </div>
          </div> : <div>
            <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginBottom:2}}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={T.bl} strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              <span style={{fontSize:11,fontWeight:600,color:T.bl}}>{t.orBrowse}</span>
            </div>
          </div>}
        </div>

        {/* ── Loaded files ── */}
        {files.length>0 && <div style={{display:"flex",flexDirection:"column",gap:12}}>

          {/* File count + stats bar */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 2px"}}>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <div style={{display:"flex",alignItems:"baseline",gap:4}}>
                <span style={{fontSize:24,fontWeight:900,fontFamily:T.f,color:T.nv}}>{files.length}</span>
                <span style={{fontSize:11,fontWeight:600,color:T.txM}}>{t.filesSel}</span>
              </div>
              <span style={{width:1,height:16,background:T.bdL}}/>
              <span style={{fontSize:10,color:T.txD,fontFamily:T.f}}>{files.reduce(function(s,f){return s+f.content.split("\n").length},0)+" "+t.linesCode}</span>
            </div>
            <button onClick={function(){setFiles([]);setSL("");setDet(null);setSelF(null)}} style={Object.assign({},S.btn(),{padding:"4px 12px",fontSize:9})}>{"✕ "+t.clean}</button>
          </div>

          {/* File list — compact table */}
          <div style={Object.assign({},S.card,{overflow:"hidden"})}>
            <div style={{maxHeight:220,overflowY:"auto"}}>
              {files.map(function(f,i){
                var lc=f.content.split("\n").length;
                return <div key={i} onClick={function(){setSelF(selF===i?null:i)}} style={{padding:"8px 16px",display:"flex",alignItems:"center",gap:10,borderBottom:"1px solid "+T.bdL,cursor:"pointer",background:selF===i?T.blM:"transparent",transition:"background .15s"}}>
                  <span style={{width:8,height:8,borderRadius:2,background:f.lang?(LANGS[f.lang].c||T.txD):T.txD,flexShrink:0}}/>
                  <span style={{fontFamily:T.f,fontSize:10,fontWeight:600,color:T.tx,flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{f.path||f.name}</span>
                  {f.project&&<span style={{fontSize:7,padding:"2px 6px",borderRadius:4,background:T.blP,color:T.bl,fontWeight:700,flexShrink:0}}>{f.project}</span>}
                  <span style={{fontSize:9,color:T.txD,fontFamily:T.f,flexShrink:0}}>{lc+" ln"}</span>
                  <span style={{fontSize:9,fontWeight:700,color:(LANGS[f.lang]||{}).c||T.txD,flexShrink:0}}>{f.langN}</span>
                </div>
              })}
            </div>
            {selF!==null&&files[selF]&&<pre style={{padding:12,margin:0,maxHeight:150,overflowY:"auto",fontFamily:T.f,fontSize:10,lineHeight:1.6,color:T.txM,background:"#0f172a",borderTop:"1px solid "+T.bdL,whiteSpace:"pre-wrap"}}><code style={{color:"#e2e8f0"}}>{files[selF].content.slice(0,2000)}</code></pre>}
          </div>

          {/* Auto-detection card */}
          {det&&sL&&<div style={{borderRadius:12,overflow:"hidden",border:"1px solid "+(det.c>=70?"#a7f3d0":"#fde68a")}}>
            <div style={{padding:"10px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",background:det.c>=70?"#f0fdf420":"#fffbeb40"}}>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:36,height:36,borderRadius:10,background:(LANGS[sL]||{}).c+"15",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>{(LANGS[sL]||{}).i}</div>
                <div>
                  <div style={{fontSize:13,fontWeight:800,color:T.nv}}>{(LANGS[sL]||{}).n+" "}<span style={{color:T.bl,fontFamily:T.f}}>{sV}</span></div>
                  <div style={{fontSize:9,color:T.txM,fontWeight:500}}>{det.c>=70?"✓ "+t.detected+" ("+det.c+"%)":"⚠ "+t.lowConf+" ("+det.c+"%)"}</div>
                </div>
              </div>
              <button onClick={function(){setMan(!man)}} style={Object.assign({},S.btn(),{padding:"4px 10px",fontSize:9})}>{man?t.auto:"✏️"}</button>
            </div>
            {det.s.length>0&&<div style={{padding:"5px 16px 8px",display:"flex",flexWrap:"wrap",gap:3,background:"transparent"}}>{det.s.slice(0,6).map(function(s,i){return <span key={i} style={{padding:"2px 6px",borderRadius:4,fontSize:8,background:T.cBg,color:T.txM,border:"1px solid "+T.bdL,fontFamily:T.f}}>{s.i+" "+s.t}</span>})}</div>}
            {man&&<div style={{padding:12,display:"flex",gap:10,background:T.blM,borderTop:"1px solid "+T.bdL}}>
              <select value={sL} onChange={function(e){setSL(e.target.value);setDet(null)}} style={Object.assign({},S.sel,{width:130})}>{Object.keys(LANGS).map(function(k){return <option key={k} value={k}>{LANGS[k].n}</option>})}</select>
              <select value={sV} onChange={function(e){setSV(e.target.value)}} style={Object.assign({},S.sel,{width:130})}>{(LANGS[sL]||{v:[]}).v.map(function(v){return <option key={v} value={v}>{v}</option>})}</select>
            </div>}
          </div>}

          {/* Configure button — prominent */}
          <button onClick={function(){setVw("configure")}} style={{width:"100%",padding:"14px 24px",borderRadius:12,border:"none",cursor:"pointer",fontSize:14,fontWeight:800,fontFamily:T.ui,background:"linear-gradient(135deg,"+T.nv+","+T.bl+")",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",gap:8,letterSpacing:"-.01em",boxShadow:"0 4px 14px rgba(10,36,99,.25)"}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>
            {t.readyCfg+" →"}
          </button>
        </div>}

        {/* ── Sample projects — collapsible, secondary ── */}
        <div style={{borderRadius:12,border:"1px solid "+T.bdL,overflow:"hidden",background:T.w}}>
          <div onClick={function(){setShTP(!shTP)}} style={{padding:"10px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",cursor:"pointer",background:T.cBg}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <span style={{fontSize:13}}>{shTP?"▾":"▸"}</span>
              <span style={{fontSize:11,fontWeight:700,color:T.txM}}>{t.samples}</span>
              <span style={{fontSize:9,color:T.txD}}>{"— "+t.samplesDesc}</span>
            </div>
            <span style={{fontSize:9,color:T.txD,fontFamily:T.f}}>{PROJECTS.length+" projects"}</span>
          </div>
          {shTP&&<div style={{padding:12,display:"grid",gridTemplateColumns:isMobile?"1fr":"repeat(2,1fr)",gap:8}}>
            {PROJECTS.map(function(p){
              var ld=files.some(function(f){return f.project===p.name});
              return <div key={p.id} onClick={function(){if(!ld)loadProj(p)}} style={{padding:10,borderRadius:10,border:"1px solid "+(ld?T.okBd:T.bdL),background:ld?"#f0fdf408":T.w,cursor:ld?"default":"pointer",display:"flex",alignItems:"center",gap:10,transition:"border-color .15s"}}>
                <span style={{fontSize:20,flexShrink:0}}>{p.icon}</span>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:11,fontWeight:700,color:T.nv,marginBottom:2}}>{p.name}</div>
                  <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
                    <span style={{padding:"1px 5px",borderRadius:4,fontSize:8,fontWeight:700,background:((LANGS[p.lang]||{}).c||"#999")+"15",color:(LANGS[p.lang]||{}).c}}>{(LANGS[p.lang]||{}).n}</span>
                    <span style={{fontSize:8,color:T.txD}}>{p.files.length+" files"}</span>
                    {p.suggest&&<span style={{padding:"1px 5px",borderRadius:4,fontSize:7,fontWeight:700,background:T.blP,color:T.bl}}>{"→ "+p.suggest.to}</span>}
                  </div>
                </div>
                {ld?<span style={{color:T.g,fontSize:14,flexShrink:0}}>{"✓"}</span>:<span style={{color:T.txD,fontSize:10}}>{"+"}</span>}
              </div>
            })}
          </div>}
        </div>

      </div>}

      {/* CONFIGURE */}
      {vw==="configure" && <div style={{display:"flex",flexDirection:"column",gap:18}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}><button onClick={function(){setVw("upload")}} style={S.btn()}>{"←"}</button><h2 style={{fontSize:18,fontWeight:800,color:T.nv}}>{t.cfg}</h2></div>
          <button onClick={function(){setShCfg(true)}} style={S.btn("ai")}>{"🧠 "+t.aiCfg}</button>
        </div>
        <div style={S.card}><div style={S.cH}><span style={{fontWeight:700,color:T.nv}}>{"🔄 "+t.type}</span></div>
          <div style={{padding:14,display:"flex",gap:10}}>{[{k:"version",i:"📦",l:t.updVer},{k:"cross",i:"🔀",l:t.chgLang}].map(function(o){return <div key={o.k} onClick={function(){setMt(o.k);setTL(o.k==="version"?sL:"");setTV("")}} style={{flex:1,padding:12,borderRadius:10,cursor:"pointer",border:"2px solid "+(mt===o.k?T.bl:T.bdL),background:mt===o.k?T.blM:T.w}}><div style={{fontSize:20,marginBottom:2}}>{o.i}</div><div style={{fontWeight:700,fontSize:12,color:T.nv}}>{o.l}</div></div>})}</div></div>

        <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"1fr auto 1fr",gap:12,alignItems:"start"}}>
          <div style={S.card}><div style={S.cH}><span style={{fontWeight:700,color:T.nv}}>{"📤 "+t.origin}</span></div><div style={{padding:16,textAlign:"center"}}><span style={{fontSize:26}}>{(LANGS[sL]||{}).i}</span><div style={{fontSize:15,fontWeight:800,color:T.nv}}>{(LANGS[sL]||{}).n}</div><div style={{fontSize:18,fontWeight:900,color:T.bl}}>{sV}</div></div></div>
          <div style={{alignSelf:"center",marginTop:24,width:36,height:36,borderRadius:"50%",background:"linear-gradient(135deg,"+T.nv+","+T.bl+")",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,color:"#fff"}}>{"→"}</div>
          <div style={S.card}><div style={S.cH}><span style={{fontWeight:700,color:T.nv}}>{"📥 "+t.dest}</span></div>
            <div style={{padding:14,display:"flex",flexDirection:"column",gap:8}}>
              {mt==="version"
                ? <select value={tV} onChange={function(e){setTL(sL);setTV(e.target.value)}} style={S.sel}><option value="">{t.selVer}</option>{(LANGS[sL]||{v:[]}).v.filter(function(v){return v!==sV}).map(function(v){return <option key={v} value={v}>{v}</option>})}</select>
                : <div style={{display:"flex",flexDirection:"column",gap:8}}>
                    <select value={tL} onChange={function(e){setTL(e.target.value);var lv=(LANGS[e.target.value]||{v:[]}).v;setTV(lv.length?lv[lv.length-1]:"")}} style={S.sel}><option value="">{t.selLang}</option>{Object.keys(LANGS).filter(function(k){return k!==sL}).map(function(k){return <option key={k} value={k}>{LANGS[k].n}</option>})}</select>
                    {tL&&<select value={tV} onChange={function(e){setTV(e.target.value)}} style={S.sel}>{(LANGS[tL]||{v:[]}).v.map(function(v){return <option key={v} value={v}>{v}</option>})}</select>}
                  </div>}
            </div></div>
        </div>

        <div style={S.card}><div style={S.cH}><span style={{fontWeight:700,color:T.nv}}>{"🤖 "+t.model}</span></div>
          <div style={{padding:14,display:"grid",gridTemplateColumns:isMobile?"1fr":"repeat(3,1fr)",gap:8}}>{MODELS.map(function(m){var iS=mod===m.id;return <div key={m.id} onClick={function(){setMod(m.id)}} style={{padding:12,borderRadius:10,cursor:"pointer",position:"relative",border:"2px solid "+(iS?T.bl:T.bdL),background:iS?T.blM:T.w}}>
            <span style={{padding:"1px 6px",borderRadius:8,fontSize:8,fontWeight:800,background:m.bc+"15",color:m.bc}}>{m.badge}</span>
            <div style={{fontSize:12,fontWeight:800,color:T.nv,marginTop:6,marginBottom:3}}>{m.n}</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:4,fontSize:9}}><div><span style={{color:T.txD,fontSize:7,fontWeight:700}}>{t.qual}</span><br/><Dots n={m.q}/></div><div><span style={{color:T.txD,fontSize:7,fontWeight:700}}>{t.spd}</span><br/><b style={{color:T.nv}}>{m.spd}</b></div></div>
            {iS&&<div style={{position:"absolute",top:5,right:5,width:16,height:16,borderRadius:"50%",background:T.bl,color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10}}>{"✓"}</div>}
          </div>})}</div>
          {mod.indexOf("haiku")>=0&&(files.length>=3||mt==="cross")&&<div style={{margin:"0 14px 10px",padding:"6px 10px",borderRadius:8,background:T.warnBg,border:"1px solid #fde68a",fontSize:9,color:T.warnTx}}>{"⚠️ Haiku es rápido pero puede producir resultados de menor calidad en migraciones complejas ("+(files.length>=3?files.length+" archivos":"cross-language")+"). Considera Sonnet para mejor calidad."}</div>}
        </div>

        {sL&&tL&&tV&&<div style={Object.assign({},S.card,{padding:16,background:"linear-gradient(135deg,"+T.blM+","+T.w+")"})}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
            <div><div style={{fontSize:12,fontWeight:700,color:T.nv}}>{"📋 "+t.summary}</div><div style={{fontSize:11,color:T.txM}}>{files.length+" arch. · "}<b style={{color:(LANGS[sL]||{}).c}}>{(LANGS[sL]||{}).n+" "+sV}</b>{" → "}<b style={{color:(LANGS[tL]||{}).c}}>{(LANGS[tL]||{}).n+" "+tV}</b></div></div>
            <div style={{display:"flex",gap:6}}>
              {(sL==="java"||sL==="kotlin"||tL==="kotlin")&&<button disabled={andReportLd} onClick={async function(){setAndReportLd(true);setAndReport(null);var rv=await generateAndroidReport(files,sL,sV,tL,tV,mod,uiL);setAndReport(rv);setAndReportLd(false);if(rv.ok)setShAndReport(true)}} style={Object.assign({},S.btn("ai"),{padding:"12px 18px",fontSize:12,opacity:andReportLd?.6:1})}>{andReportLd?"⏳ ...":"📱 "+t.andGenReport}</button>}
              <button onClick={go} aria-label={t.migrate} style={Object.assign({},S.btn("p"),{padding:"12px 24px",fontSize:13})}>{"🤖 "+t.migrate}</button>
            </div>
          </div></div>}

        {/* Android Pre-Migration Report Panel */}
        {andReport&&andReport.ok&&shAndReport&&(function(){
          var rp=andReport.report;
          var impBg=function(imp){return imp==="critical"?"#fef2f2":imp==="major"?"#fffbeb":"#f0fdf4"};
          var impC=function(imp){return imp==="critical"?"#dc2626":imp==="major"?"#d97706":"#059669"};
          return <div style={Object.assign({},S.card,{border:"2px solid #7F52FF"})}>
            <div style={Object.assign({},S.cH,{background:"linear-gradient(135deg,#f5f3ff,#ede9fe)"})}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <span style={{fontSize:20}}>{"📱"}</span>
                <div><div style={{fontSize:14,fontWeight:800,color:"#7F52FF"}}>{t.andReport}</div>
                  <div style={{fontSize:10,color:T.txM}}>{(LANGS[sL]||{}).n+" "+sV+" → "+(LANGS[tL]||{}).n+" "+tV}</div></div>
              </div>
              <div style={{display:"flex",gap:4}}>
                <button onClick={function(){
                  var html=generateReportHTML(rp,files,sL,sV,tL,tV,t);
                  var blob=new Blob([html],{type:"text/html;charset=utf-8"});
                  var url=URL.createObjectURL(blob);
                  var a=document.createElement("a");a.href=url;a.download="migraops_android_report.html";document.body.appendChild(a);a.click();
                  setTimeout(function(){document.body.removeChild(a);URL.revokeObjectURL(url)},200);
                }} style={Object.assign({},S.btn("g"),{padding:"4px 12px",fontSize:10})}>{"⬇ "+t.andExportHtml}</button>
                <button onClick={function(){setShAndReport(false)}} style={Object.assign({},S.btn(),{padding:"4px 8px",fontSize:12})}>{"✕"}</button>
              </div>
            </div>
            <div style={{padding:14,display:"flex",flexDirection:"column",gap:12}}>
              {/* Scores */}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                <div style={{padding:12,borderRadius:10,background:rp.riskScore>70?"#fef2f2":rp.riskScore>40?"#fffbeb":"#f0fdf4",textAlign:"center"}}>
                  <div style={{fontSize:9,fontWeight:700,color:T.txD}}>{"RISK SCORE"}</div>
                  <div style={{fontSize:28,fontWeight:900,color:rp.riskScore>70?"#dc2626":rp.riskScore>40?"#d97706":"#059669"}}>{rp.riskScore||0}</div>
                </div>
                <div style={{padding:12,borderRadius:10,background:rp.readinessScore>=70?"#f0fdf4":rp.readinessScore>=40?"#fffbeb":"#fef2f2",textAlign:"center"}}>
                  <div style={{fontSize:9,fontWeight:700,color:T.txD}}>{"READINESS"}</div>
                  <div style={{fontSize:28,fontWeight:900,color:rp.readinessScore>=70?"#059669":rp.readinessScore>=40?"#d97706":"#dc2626"}}>{rp.readinessScore||0}</div>
                </div>
              </div>

              {/* Summary */}
              {rp.summary&&<div style={{padding:10,borderRadius:8,background:T.blM,fontSize:11,lineHeight:1.6,color:T.txM}}>{rp.summary}</div>}

              {/* Architecture */}
              {rp.architecture&&<div style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",gap:8,alignItems:"center"}}>
                <div style={{padding:10,borderRadius:8,background:"#fef2f2",textAlign:"center"}}><div style={{fontSize:8,fontWeight:700,color:T.txD}}>{t.andPattern}</div><div style={{fontSize:12,fontWeight:800,color:"#dc2626"}}>{rp.architecture.current}</div></div>
                <span style={{fontSize:16}}>{"→"}</span>
                <div style={{padding:10,borderRadius:8,background:"#f0fdf4",textAlign:"center"}}><div style={{fontSize:8,fontWeight:700,color:T.txD}}>{t.andTarget}</div><div style={{fontSize:12,fontWeight:800,color:"#059669"}}>{rp.architecture.target}</div></div>
              </div>}

              {/* Breaches */}
              {rp.breaches&&rp.breaches.length>0&&<div>
                <div style={{fontSize:11,fontWeight:800,color:T.nv,marginBottom:6}}>{t.andBreach+" ("+rp.breaches.length+")"}</div>
                <div style={{maxHeight:200,overflowY:"auto",border:"1px solid "+T.bdL,borderRadius:8}}>
                  {rp.breaches.map(function(b,i){return <div key={i} style={{padding:"6px 10px",borderBottom:"1px solid "+T.bdL,display:"flex",alignItems:"center",gap:6,background:i%2===0?"transparent":T.cBg}}>
                    <span style={{padding:"1px 6px",borderRadius:10,fontSize:8,fontWeight:700,background:impBg(b.impact),color:impC(b.impact)}}>{b.impact}</span>
                    <span style={{fontFamily:T.f,fontSize:9,color:T.bl}}>{b.file}{b.line?":"+b.line:""}</span>
                    <span style={{fontSize:9,color:T.txM,flex:1}}>{b.current+" → "+b.target}</span>
                    <span style={{fontSize:8,color:T.txD}}>{b.effort}</span>
                  </div>})}
                </div>
              </div>}

              {/* Refactor Plan */}
              {rp.refactorPlan&&rp.refactorPlan.length>0&&<div>
                <div style={{fontSize:11,fontWeight:800,color:T.nv,marginBottom:6}}>{t.andRefactor}</div>
                {rp.refactorPlan.map(function(p,i){return <div key={i} style={{padding:"8px 12px",borderLeft:"3px solid #7F52FF",marginBottom:6,background:T.cBg,borderRadius:"0 8px 8px 0"}}>
                  <div style={{fontSize:11,fontWeight:800,color:"#7F52FF"}}>{"Fase "+p.phase+": "+p.name}</div>
                  <div style={{fontSize:10,color:T.txM,marginTop:2}}>{p.description}</div>
                  {p.tasks&&<div style={{marginTop:4}}>{p.tasks.map(function(tk,j){return <div key={j} style={{fontSize:9,color:T.tx,padding:"1px 0"}}>{"• "+tk}</div>})}</div>}
                  <div style={{fontSize:8,color:T.txD,marginTop:3}}>{t.andEffort+": "+p.estimatedEffort}</div>
                </div>})}
              </div>}

              {/* Library Updates */}
              {rp.libraryUpdates&&rp.libraryUpdates.length>0&&<div>
                <div style={{fontSize:11,fontWeight:800,color:T.nv,marginBottom:6}}>{t.andLibs}</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                  {rp.libraryUpdates.map(function(l,i){return <div key={i} style={{padding:"3px 8px",borderRadius:6,fontSize:9,border:"1px solid "+(l.breaking?"#fecaca":"#a7f3d0"),background:l.breaking?"#fef2f2":"#f0fdf4"}}>
                    <span style={{color:T.txD}}>{l.current}</span>{" → "}<b style={{color:l.breaking?"#dc2626":"#059669"}}>{l.recommended}</b>
                  </div>})}
                </div>
              </div>}

              {/* Modularization */}
              {rp.modularization&&rp.modularization.recommended&&<div>
                <div style={{fontSize:11,fontWeight:800,color:T.nv,marginBottom:6}}>{t.andModular}</div>
                <div style={{fontSize:9,color:T.txM,marginBottom:4}}>{"Actual: "+rp.modularization.current}</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))",gap:6}}>
                  {rp.modularization.recommended.map(function(m,i){return <div key={i} style={{padding:8,borderRadius:8,background:T.blM,border:"1px solid "+T.bdL}}>
                    <div style={{fontSize:10,fontWeight:700,color:T.nv}}>{m.module}</div>
                    {m.contents&&<div style={{fontSize:8,color:T.txD,marginTop:2}}>{m.contents.join(", ")}</div>}
                  </div>})}
                </div>
              </div>}
            </div>
          </div>
        })()}
        {andReport&&!andReport.ok&&<div style={Object.assign({},S.card,{padding:12,background:"#fef2f2",textAlign:"center",fontSize:11,color:T.r})}>{"Error: "+(andReport.error||"?")}</div>}
      </div>}

      {/* MIGRATING — Professional Progress Dashboard */}
      {vw==="migrating" && (function(){
        void tick; // force re-render every 1s for live timers
        var now=Date.now();
        var elapsed=migStartTs>0?now-migStartTs:0;
        var elS=Math.floor(elapsed/1000);
        var elStr=(elS>=3600?Math.floor(elS/3600)+"h ":"")+String(Math.floor((elS%3600)/60)).padStart(2,"0")+"m "+String(elS%60).padStart(2,"0")+"s";
        var fc=files.length||1;
        var fileLogs=logs.filter(function(l){return l.type==="file"});
        var doneFiles=fileLogs.filter(function(l){return l.st==="done"});
        var activeFile=fileLogs.find(function(l){return l.st!=="done"});
        var pendingCount=Math.max(0,fc-doneFiles.length-(activeFile?1:0));
        var phaseLogs=logs.filter(function(l){return l.type==="phase"});
        // Throughput
        var totalDoneMs=doneFiles.reduce(function(s,l){return s+(l.durationMs||0)},0);
        var avgFileMs=doneFiles.length>0?Math.round(totalDoneMs/doneFiles.length):0;
        var fpm=elapsed>10000&&doneFiles.length>0?Math.round(doneFiles.length/(elapsed/60000)*10)/10:0;
        // Lines processed
        var linesProc=doneFiles.reduce(function(s,l){return s+(l.linesMig||l.lines||0)},0);
        if (!linesProc) linesProc=res.reduce(function(s,r){return s+(r.migrated?r.migrated.split("\n").length:0)},0);
        // ETA — smoothed
        var etaMs=0;
        if (prog>3&&prog<100) {
          var linearEta=Math.round(elapsed*((100-prog)/Math.max(prog,1)));
          etaMs=Math.min(linearEta,fc*90*1000);
          if(prog<20) etaMs=Math.min(etaMs,fc*60*1000);
        }
        var etaS=etaMs>0?Math.max(5,Math.round(etaMs/1000)):0;
        var etaStr=etaS>0?((etaS>=60?"~"+Math.ceil(etaS/60)+"m":"~"+etaS+"s")):"";
        // Phase info
        var phDefs=[
          {k:"analysis",ic:"🧠",l:t.gPhA,d:t.gPhAd,c:"#6366f1"},
          {k:"migration",ic:"⚡",l:t.gPhB,d:t.gPhBd,c:T.bl},
          {k:"consolidation",ic:"🔗",l:t.gPhB2,d:t.gPhB2,c:"#0ea5e9"},
          {k:"integration",ic:"🔍",l:t.gPhC,d:t.gPhCd,c:"#059669"},
          {k:"qa",ic:"🛡️",l:t.gPhD,d:t.gPhDd,c:"#d97706"}
        ];
        var curPhDef=phDefs.find(function(p){return p.k===migPhase})||phDefs[0];
        var mlObj=MODELS.find(function(m){return m.id===mod});
        // API call count
        var apiCount=phaseLogs.length+doneFiles.length+(activeFile?1:0);

        return <div style={{display:"flex",flexDirection:"column",gap:10,maxWidth:700,margin:"0 auto",paddingTop:8}}>

          {/* ═══ HEADER — Dark gradient bar with context + live clock ═══ */}
          <div style={{background:"linear-gradient(135deg,"+T.nv+","+T.nvL+")",borderRadius:14,padding:"14px 20px",color:"#fff"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
              <div>
                <div style={{fontSize:14,fontWeight:800,display:"flex",alignItems:"center",gap:6}}>
                  <span style={{fontSize:16}}>{"⚡"}</span>{t.mgHdr}
                </div>
                <div style={{fontSize:10,opacity:.8,marginTop:2}}>
                  <span style={{fontWeight:700}}>{(LANGS[sL]||{}).n+" "+sV}</span>
                  {" → "}
                  <span style={{fontWeight:700}}>{(LANGS[tL]||{}).n+" "+tV}</span>
                  {" · "+fc+" "+t.files+" · "+(mlObj?mlObj.n:"")}
                  {sL!==tL?<span style={{marginLeft:4,padding:"1px 6px",borderRadius:4,fontSize:7,fontWeight:800,background:"rgba(251,191,36,.25)",color:"#fbbf24"}}>{"🔀 "+t.crossLang}</span>
                          :<span style={{marginLeft:4,padding:"1px 6px",borderRadius:4,fontSize:7,fontWeight:800,background:"rgba(96,165,250,.25)",color:"#93c5fd"}}>{"📦 "+t.verUpg}</span>}
                </div>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:14}}>
                {/* Live elapsed — monospaced clock */}
                <div style={{textAlign:"right"}}>
                  <div style={{fontFamily:T.f,fontSize:24,fontWeight:900,letterSpacing:1,lineHeight:1,color:elS>420?"#fca5a5":elS>360?"#fde68a":"inherit"}}>{elStr}</div>
                  <div style={{fontSize:7,opacity:.6,textTransform:"uppercase",letterSpacing:1}}>{t.mgElapsed+" · "+t.timeLimit}</div>
                </div>
                {migPhase!=="done"&&<button onClick={function(){cancelRef.current=true;_cancelled=true;if(_activeController)try{_activeController.abort()}catch(e){}_activeController=null;if(globalTimerRef.current){clearTimeout(globalTimerRef.current);globalTimerRef.current=null;}setMigPhase("done");setLogs(function(p){return p.concat([{type:"phase",phase:"cancelled",st:"done",ts:Date.now()}])});setTimeout(function(){if(res.length)setVw("results");else setVw("upload")},500)}} style={{padding:"5px 12px",borderRadius:8,border:"1px solid rgba(255,255,255,.25)",background:"rgba(255,255,255,.08)",color:"rgba(255,255,255,.9)",fontSize:10,fontWeight:700,cursor:"pointer",fontFamily:T.ui}}>{"✕ "+t.cancel}</button>}
              </div>
            </div>
            {/* Sub-bar: overall progress thin line */}
            <div style={{marginTop:10,height:4,borderRadius:2,background:"rgba(255,255,255,.15)",overflow:"hidden"}}>
              <div style={{height:"100%",borderRadius:2,background:"rgba(255,255,255,.8)",width:prog+"%",transition:"width .6s ease"}}/>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:3}}>
              <span style={{fontSize:8,opacity:.6}}>{prog+"%"}</span>
              {etaStr&&<span style={{fontSize:8,opacity:.6}}>{"ETA "+etaStr}</span>}
            </div>
          </div>

          {/* ═══ CROSS-LANGUAGE CONTEXT — Module system mapping (only for cross-lang) ═══ */}
          {sL!==tL&&(function(){
            var srcMod=MODULE_CONVENTIONS[sL]||{};
            var tgtMod=MODULE_CONVENTIONS[tL]||{};
            return <div style={{display:"flex",gap:6,fontSize:9}}>
              <div style={{flex:1,padding:"8px 10px",borderRadius:10,background:T.w,border:"1px solid "+T.bdL}}>
                <div style={{display:"flex",alignItems:"center",gap:4,marginBottom:3}}>
                  <span style={{fontSize:11}}>{(LANGS[sL]||{}).i}</span>
                  <span style={{fontWeight:700,color:T.nv}}>{(LANGS[sL]||{}).n}</span>
                </div>
                <div style={{fontSize:8,color:T.txM,lineHeight:1.3}}>{srcMod.system||"—"}</div>
                <div style={{fontSize:7,color:T.txD,marginTop:2}}>{srcMod.naming||""}</div>
              </div>
              <div style={{alignSelf:"center",fontSize:14,color:T.bl}}>{"→"}</div>
              <div style={{flex:1,padding:"8px 10px",borderRadius:10,background:T.blM,border:"1px solid "+T.blP}}>
                <div style={{display:"flex",alignItems:"center",gap:4,marginBottom:3}}>
                  <span style={{fontSize:11}}>{(LANGS[tL]||{}).i}</span>
                  <span style={{fontWeight:700,color:T.nv}}>{(LANGS[tL]||{}).n}</span>
                </div>
                <div style={{fontSize:8,color:T.txM,lineHeight:1.3}}>{tgtMod.system||"—"}</div>
                <div style={{fontSize:7,color:T.txD,marginTop:2}}>{tgtMod.naming||""}</div>
              </div>
            </div>
          })()}

          {/* ═══ PROGRESS RING + ACTIVE PHASE CARD ═══ */}
          <div style={Object.assign({},S.card,{padding:"16px 20px"})}>
            <div style={{display:"flex",alignItems:"center",gap:20}}>
              {/* Ring */}
              <div style={{position:"relative",width:88,height:88,flexShrink:0}}>
                <svg width="88" height="88" viewBox="0 0 88 88">
                  <circle cx="44" cy="44" r="38" fill="none" stroke={dark?"#2d3348":"#e8ecf0"} strokeWidth="5"/>
                  <circle cx="44" cy="44" r="38" fill="none" stroke={curPhDef.c} strokeWidth="5" strokeDasharray={prog*2.39+" 239"} strokeLinecap="round" transform="rotate(-90 44 44)" style={{transition:"stroke-dasharray .6s ease"}}/>
                </svg>
                <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
                  <div style={{fontSize:20,fontWeight:900,fontFamily:T.f,color:T.nv,lineHeight:1}}>{prog+"%"}</div>
                  <div style={{fontSize:7,color:T.txD,fontWeight:600}}>{doneFiles.length+"/"+fc}</div>
                </div>
              </div>
              {/* Phase info + what's happening now */}
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:6}}>
                  <span style={{fontSize:16}}>{curPhDef.ic}</span>
                  <span style={{fontSize:13,fontWeight:800,color:T.nv}}>{curPhDef.l}</span>
                  {migPhase==="migration"&&<span style={{fontFamily:T.f,fontSize:9,color:T.bl,fontWeight:700}}>{doneFiles.length+"/"+fc}</span>}
                </div>
                <div style={{fontSize:10,color:T.txM,marginBottom:6}}>{curPhDef.d}</div>
                {/* Active file chip — what's being processed RIGHT NOW */}
                {activeFile&&<div style={{display:"flex",alignItems:"center",gap:6,padding:"5px 10px",borderRadius:8,background:activeFile.st==="planning"?"#ede9fe":T.blM,border:"1px solid "+(activeFile.st==="planning"?"#c4b5fd":T.blP)}}>
                  <div style={{width:7,height:7,borderRadius:"50%",background:activeFile.st==="planning"?"#7c3aed":T.bl,animation:"pulse 1.5s infinite",flexShrink:0}}/>
                  <span style={{fontSize:8,fontWeight:700,color:activeFile.st==="planning"?"#7c3aed":T.bl,textTransform:"uppercase",letterSpacing:.5}}>{activeFile.st==="planning"?t.mgPlanning:t.mgActive}</span>
                  <span style={{fontFamily:T.f,fontSize:10,fontWeight:600,color:T.nv,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{activeFile.file}</span>
                  {activeFile.targetFile&&activeFile.targetFile!==activeFile.file&&<span style={{color:T.bl,fontSize:8,flexShrink:0}}>{"→ "+activeFile.targetFile}</span>}
                  {activeFile.st==="migrating"&&activeFile.planOk!==undefined&&<span style={{fontSize:7,padding:"1px 5px",borderRadius:4,background:activeFile.planOk?"#f0fdf4":"#fffbeb",color:activeFile.planOk?T.g:"#92400e",fontWeight:700}}>{activeFile.planOk?(activeFile.planChanges||0)+" changes":"⚡ sin plan"}</span>}
                  {activeFile.capacity&&<span style={{fontSize:6,padding:"1px 4px",borderRadius:3,background:activeFile.capacity.tier>=3?"#fef2f2":activeFile.capacity.tier>=2?"#fffbeb":"#f0fdf4",color:activeFile.capacity.tier>=3?T.r:activeFile.capacity.tier>=2?T.y:T.g,fontWeight:700}}>{(activeFile.capacity.promoted?"↑ ":"")+activeFile.capacity.label+" "+Math.round(activeFile.capacity.migTokens/1000)+"k tk"}</span>}
                  {activeFile.ts&&<span style={{fontFamily:T.f,fontSize:9,color:activeFile.st==="planning"?"#7c3aed":T.bl,fontWeight:700,marginLeft:"auto",flexShrink:0}}>{fmtMs(now-activeFile.ts)}</span>}
                </div>}
                {/* Phase-level activity when no file active */}
                {!activeFile&&(migPhase==="analysis"||migPhase==="consolidation"||migPhase==="integration"||migPhase==="qa")&&<div style={{display:"flex",alignItems:"center",gap:6,padding:"5px 10px",borderRadius:8,background:curPhDef.c+"10",border:"1px solid "+curPhDef.c+"25"}}>
                  <div style={{width:7,height:7,borderRadius:"50%",background:curPhDef.c,animation:"pulse 1.5s infinite",flexShrink:0}}/>
                  <span style={{fontSize:10,fontWeight:600,color:curPhDef.c}}>{curPhDef.d}</span>
                  {(function(){var phLog=phaseLogs.find(function(l){return l.phase===migPhase&&l.st==="run"});return phLog&&phLog.ts?<span style={{fontFamily:T.f,fontSize:9,color:curPhDef.c,fontWeight:700,marginLeft:"auto"}}>{fmtMs(now-phLog.ts)}</span>:null})()}
                </div>}
              </div>
            </div>
          </div>

          {/* ═══ LIVE METRICS — 5 KPI cards ═══ */}
          {(function(){
            var costUsd=mlObj?((_tks.i*(mlObj.pi||0)+_tks.o*(mlObj.po||0))/1000000):0;
            var costStr=costUsd>0?(costUsd<0.01?"<$0.01":"$"+costUsd.toFixed(3)):"--";
            var tkTotal=_tks.i+_tks.o;
            var tkStr=tkTotal>0?(tkTotal>1000?Math.round(tkTotal/1000)+"k":String(tkTotal)):"--";
            return <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:5}}>
              {[
                {l:t.mgFiles,v:doneFiles.length+"/"+fc,ic:"📁",c:T.bl,sub:pendingCount>0?pendingCount+" "+t.mgPending.toLowerCase():""},
                {l:t.mgApiCalls,v:String(_tks.calls||apiCount),ic:"🔌",c:"#6366f1",sub:""},
                {l:t.mgThroughput,v:fpm>0?String(fpm):"--",ic:"⚡",c:"#059669",sub:fpm>0?t.mgFilesPerMin:""},
                {l:t.mgTokens,v:tkStr,ic:"🔤",c:"#d97706",sub:linesProc>0?linesProc.toLocaleString()+" ln":""},
                {l:t.mgCost,v:costStr,ic:"💰",c:"#dc2626",sub:mlObj?mlObj.n:""}
              ].map(function(m,i){
                return <div key={i} style={{padding:"6px 4px",borderRadius:10,background:T.w,border:"1px solid "+T.bdL,textAlign:"center"}}>
                  <div style={{fontSize:10,marginBottom:1}}>{m.ic}</div>
                  <div style={{fontSize:13,fontWeight:900,color:m.c,fontFamily:T.f,lineHeight:1}}>{m.v}</div>
                  <div style={{fontSize:6,color:T.txD,fontWeight:600,textTransform:"uppercase",marginTop:2}}>{m.l}</div>
                  {m.sub&&<div style={{fontSize:6,color:T.txM}}>{m.sub}</div>}
                </div>
              })}
            </div>
          })()}

          {/* ═══ PHASE PIPELINE — Connected stepper ═══ */}
          <div style={Object.assign({},S.card,{padding:"10px 14px"})}>
            <div style={{display:"flex",alignItems:"flex-start",gap:0}}>
              {phDefs.map(function(ph,idx){
                var allPhases=["analysis","migration","consolidation","integration","qa","done"];
                var ci=allPhases.indexOf(migPhase);
                var pi=allPhases.indexOf(ph.k);
                var isDone=ci>pi;
                var isAct=ci===pi;
                var phLog=phaseLogs.find(function(l){return l.phase===ph.k&&(l.st==="done"||l.st==="checked"||l.st==="fixed")});
                var dur=phLog&&phLog.durationMs?fmtMs(phLog.durationMs):"";
                var sc=phLog&&phLog.score!==undefined?phLog.score:null;
                return <div key={ph.k} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",position:"relative"}}>
                  {idx>0&&<div style={{position:"absolute",top:11,right:"50%",width:"100%",height:2,background:isDone?T.g:isAct?"linear-gradient(90deg,"+T.bl+","+T.bdL+")":T.bdL,zIndex:0}}/>}
                  <div style={{width:22,height:22,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:isDone||isAct?9:8,fontWeight:800,position:"relative",zIndex:1,border:"2px solid "+(isDone?T.g:isAct?ph.c:T.bdL),background:isDone?T.g:isAct?ph.c:T.w,color:isDone||isAct?"#fff":T.txD,transition:"all .3s"}}>
                    {isDone?"✓":isAct?ph.ic.slice(0,2):(idx+1)}
                  </div>
                  <div style={{fontSize:7,fontWeight:isAct?800:600,color:isDone?T.g:isAct?T.nv:T.txD,marginTop:3,textAlign:"center",lineHeight:1.1,maxWidth:70}}>{ph.l}</div>
                  {dur&&<div style={{fontSize:7,fontFamily:T.f,color:T.g,fontWeight:700}}>{dur}</div>}
                  {sc!==null&&<div style={{fontSize:7,fontFamily:T.f,fontWeight:700,color:sc>=90?T.g:sc>=70?T.y:T.r}}>{sc+"/100"}</div>}
                </div>
              })}
            </div>
          </div>

          {/* ═══ FILE QUEUE — Detailed file status with expandable change preview ═══ */}
          <div style={S.card}>
            <div style={Object.assign({},S.cH,{padding:"8px 14px"})}>
              <div style={{display:"flex",alignItems:"center",gap:6}}>
                <span style={{fontWeight:700,fontSize:11,color:T.nv}}>{"📁 "+t.mgQueue}</span>
                {doneFiles.length>0&&<span style={{padding:"1px 7px",borderRadius:10,fontSize:8,fontWeight:700,background:T.okBg,color:T.g}}>{doneFiles.length+" ✓"}</span>}
                {activeFile&&<span style={{padding:"1px 7px",borderRadius:10,fontSize:8,fontWeight:700,background:T.blP,color:T.bl}}>{"1 ⟳"}</span>}
                {pendingCount>0&&<span style={{padding:"1px 7px",borderRadius:10,fontSize:8,fontWeight:700,background:T.cBg,color:T.txD}}>{pendingCount+" ○"}</span>}
              </div>
              <div style={{width:80,height:5,borderRadius:3,background:T.bdL,overflow:"hidden"}}>
                <div style={{width:Math.round((doneFiles.length/Math.max(fc,1))*100)+"%",height:"100%",background:T.g,borderRadius:3,transition:"width .5s"}}/>
              </div>
            </div>
            <div style={{maxHeight:280,overflowY:"auto"}}>
              {files.map(function(f,fi){
                var fLog=fileLogs.find(function(l){return l.file===f.name});
                var isDone=fLog&&fLog.st==="done";
                var isActive=fLog&&fLog.st!=="done"&&fLog;
                var isPending=!fLog;
                var dur=isDone&&fLog.durationMs?fmtMs(fLog.durationMs):"";
                var tgtName=fLog&&fLog.targetFile&&fLog.targetFile!==f.name?fLog.targetFile:null;
                var lc=f.content?f.content.split("\n").length:0;
                var langDef=f.lang?LANGS[f.lang]:null;
                var tgtLangDef=tL?LANGS[tL]:null;
                var hasPreview=isDone&&fLog.preview&&fLog.preview.length>0;
                return <div key={fi}>
                  <div style={{padding:"5px 14px",borderBottom:hasPreview?"none":"1px solid "+T.bdL,display:"flex",alignItems:"center",gap:8,background:isActive?T.blM:isDone?T.okBg+"40":"transparent",transition:"background .3s"}}>
                    {/* Status node */}
                    <div style={{width:20,height:20,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,border:"2px solid "+(isDone?T.g:isActive?T.bl:T.bdL),background:isDone?T.g:isActive?"transparent":"transparent",fontSize:8,fontWeight:800,color:isDone?"#fff":isActive?T.bl:T.txD,transition:"all .3s"}}>
                      {isDone?"✓":isActive?"⟳":(fi+1)}
                    </div>
                    {/* File info */}
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:"flex",alignItems:"center",gap:4}}>
                        {langDef&&<span style={{fontSize:9}}>{langDef.i}</span>}
                        <span style={{fontFamily:T.f,fontSize:9,fontWeight:isDone?600:isActive?700:400,color:isDone?T.nv:isActive?T.nv:T.txD,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{f.path||f.name}</span>
                        {tgtName&&tgtLangDef&&<span style={{fontSize:7,color:T.bl}}>{"→ "+tgtLangDef.i+" "+tgtName}</span>}
                      </div>
                      {isPending&&<div style={{fontSize:7,color:T.txD,fontStyle:"italic"}}>{t.mgPending+" · "+lc+" "+t.lines}</div>}
                    </div>
                    {/* Right metrics */}
                    <div style={{display:"flex",alignItems:"center",gap:4,flexShrink:0}}>
                      {isDone&&fLog.planComplexity&&<span title={fLog.capacity?"Plan: "+fLog.capacity.planTokens+"tk, Migrate: "+fLog.capacity.migTokens+"tk"+(fLog.capacity.promoted?" (promoted from "+fLog.capacity.label.replace(fLog.capacity.label,"tier "+fLog.capacity.originalTier+"→"+fLog.capacity.tier)+")":" (tier "+fLog.capacity.tier+")")+(fLog.capacity.multipliers?", combined: x"+fLog.capacity.multipliers.combined.toFixed(2):""):""} style={{fontSize:6,padding:"1px 4px",borderRadius:3,fontWeight:700,background:fLog.planComplexity==="complex"?"#fef2f2":fLog.planComplexity==="moderate"?"#fffbeb":"#f0fdf4",color:fLog.planComplexity==="complex"?T.r:fLog.planComplexity==="moderate"?T.y:T.g}}>{(fLog.capacity&&fLog.capacity.promoted?"↑ ":"")+fLog.planComplexity+(fLog.capacity?" "+Math.round(fLog.capacity.migTokens/1000)+"k":"")}</span>}
                      {isDone&&fLog.linesOrig&&<span style={{fontSize:7,color:T.txD,fontFamily:T.f}}>{fLog.linesOrig+"→"+fLog.linesMig+" ln"}</span>}
                      {isDone&&<span style={{fontSize:8,color:T.txM}}>{(fLog.ch||0)+" "+t.changes}</span>}
                      {isDone&&dur&&<span style={{fontFamily:T.f,fontSize:8,fontWeight:700,color:T.g,padding:"1px 6px",borderRadius:4,background:T.okBg}}>{dur}</span>}
                      {isDone&&fLog.tkI&&<span style={{fontSize:6,color:T.txD,fontFamily:T.f}}>{Math.round((fLog.tkI+fLog.tkO)/1000)+"k tk"}</span>}
                      {isActive&&<span style={{fontFamily:T.f,fontSize:9,fontWeight:700,color:T.bl}}>{fmtMs(now-(isActive.ts||now))}</span>}
                      {isActive&&<div style={{width:20,height:3,borderRadius:2,background:T.bdL,overflow:"hidden"}}><div style={{width:"60%",height:"100%",background:T.bl,borderRadius:2,animation:"pulse 1.5s infinite"}}/></div>}
                    </div>
                  </div>
                  {/* ── Change Preview (inline, always visible for done files) ── */}
                  {hasPreview&&<div style={{padding:"3px 14px 5px 42px",borderBottom:"1px solid "+T.bdL,background:T.cBg}}>
                    {fLog.preview.map(function(ch,ci){
                      return <div key={ci} style={{fontSize:8,color:T.txM,fontFamily:T.f,lineHeight:1.4,display:"flex",gap:4}}>
                        <span style={{color:T.g,flexShrink:0}}>{"+"}</span>
                        <span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{ch}</span>
                      </div>
                    })}
                  </div>}
                </div>
              })}
            </div>
            {avgFileMs>0&&<div style={{padding:"4px 14px",borderTop:"1px solid "+T.bdL,background:T.cBg,display:"flex",justifyContent:"space-between",fontSize:8,color:T.txD}}>
              <span>{"⌀ "+fmtMs(avgFileMs)+" / "+t.files}</span>
              {linesProc>0&&<span>{linesProc.toLocaleString()+" "+t.mgLinesProcessed}</span>}
            </div>}
          </div>

          {/* ═══ ACTIVITY LOG — Phase events (compact, auto-scrolled) ═══ */}
          {phaseLogs.length>0&&<div style={S.card}>
            <div style={Object.assign({},S.cH,{padding:"6px 14px"})}><span style={{fontWeight:700,fontSize:10,color:T.nv}}>{"📋 "+t.mgActivity}</span></div>
            <div style={{maxHeight:110,overflowY:"auto"}}>
              {phaseLogs.map(function(l,i){
                var phI=phDefs.find(function(p){return p.k===l.phase})||{ic:"•",l:l.phase,c:T.txM};
                var isDone=l.st==="done"||l.st==="checked"||l.st==="fixed";
                var isErr=l.phase==="rollback"||l.phase==="stall"||l.phase==="cancelled";
                // Consolidation sub-phase labels
                var subLabel=l.subPhase==="audit"?t.gPhB2a:l.subPhase==="fix"?t.gPhB2b:null;
                var displayLabel=subLabel||phI.l;
                // Consolidation sub-phase metrics
                var subMeta="";
                if (l.subPhase==="audit"&&isDone) subMeta=l.connections+" "+t.pConns+(l.broken>0?" · "+l.broken+" "+t.pBroken:"")+(l.issues>0?" · "+l.issues+" "+t.pIssues:"");
                if (l.subPhase==="fix"&&isDone) subMeta=(l.fixed||0)+" fixed"+(l.fixes?" · "+(l.fixes||0)+" "+t.pIssues:"");
                return <div key={i} style={{padding:"4px 14px",borderBottom:"1px solid "+T.bdL,display:"flex",alignItems:"center",gap:6,fontSize:9,background:isErr?T.errBg+"80":"transparent"}}>
                  <span style={{fontSize:10}}>{isDone?"✅":isErr?"⚠️":l.subPhase?"↳":phI.ic}</span>
                  <span style={{fontWeight:600,color:isErr?T.r:l.subPhase?T.txM:T.nv,flex:1,fontSize:l.subPhase?8:9}}>{displayLabel}{l.iter?" #"+l.iter:""}</span>
                  {subMeta&&<span style={{padding:"0 5px",borderRadius:4,fontSize:7,fontWeight:600,background:T.blP,color:T.bl}}>{subMeta}</span>}
                  {l.score!==undefined&&<span style={{padding:"0 5px",borderRadius:4,fontSize:7,fontWeight:800,background:l.score>=95?T.okBg:l.score>=80?T.warnBg:T.errBg,color:l.score>=95?T.g:l.score>=80?T.y:T.r}}>{l.score+"/100"}</span>}
                  {l.detail&&<span style={{fontSize:7,color:T.txM,maxWidth:130,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{l.detail}</span>}
                  {isDone&&l.durationMs&&<span style={{fontFamily:T.f,fontSize:7,fontWeight:700,color:T.g}}>{fmtMs(l.durationMs)}</span>}
                  {!isDone&&!isErr&&l.ts&&<span style={{fontFamily:T.f,fontSize:8,color:T.bl,fontWeight:700}}>{fmtMs(now-l.ts)}</span>}
                  {!isDone&&!isErr&&<div style={{width:18,height:2,borderRadius:1,background:T.bdL,overflow:"hidden"}}><div style={{width:"50%",height:"100%",background:T.bl,animation:"pulse 1.5s infinite"}}/></div>}
                </div>
              })}
            </div>
          </div>}

          {/* ═══ REPORT CARD — Auto-generated when pipeline finishes (no extra API call) ═══ */}
          {migPhase==="done"&&(function(){
            var finalPhLog=phaseLogs.find(function(l){return l.phase==="integration"&&(l.st==="done"||l.st==="fixed")});
            var finalScore=finalPhLog&&finalPhLog.score!==undefined?finalPhLog.score:null;
            var totalIter=phaseLogs.filter(function(l){return l.phase==="qa"}).length;
            var fixCount=phaseLogs.filter(function(l){return l.phase==="qa"&&l.st==="done"}).length;
            var stallLog=phaseLogs.find(function(l){return l.phase==="stall"});
            var cancelLog=phaseLogs.find(function(l){return l.phase==="cancelled"});
            var costUsd=mlObj?((_tks.i*(mlObj.pi||0)+_tks.o*(mlObj.po||0))/1000000):0;
            var costStr=costUsd>0?(costUsd<0.01?"<$0.01":"$"+costUsd.toFixed(3)):"$0.00";
            // Grade: A(90+ with strict scoring ≈ old 95), B(80+), C(70+), D(50+), F(<50)
            var grade=finalScore===null?"?":(finalScore>=90?"A":finalScore>=80?"B":finalScore>=70?"C":finalScore>=50?"D":"F");
            var gradeClr=grade==="A"||grade==="B"?T.g:grade==="C"?T.y:T.r;
            var totalLines=doneFiles.reduce(function(s,l){return s+(l.linesMig||0)},0);
            return <div style={Object.assign({},S.card,{overflow:"hidden",border:"2px solid "+(finalScore>=95?T.g+"60":finalScore>=70?T.y+"60":T.r+"60")})}>
              {/* Header with grade */}
              <div style={{padding:"14px 20px",background:finalScore>=95?T.okBg:finalScore>=70?T.warnBg:T.errBg,display:"flex",alignItems:"center",gap:14,borderBottom:"1px solid "+T.bdL}}>
                <div style={{width:52,height:52,borderRadius:12,border:"3px solid "+gradeClr,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,fontWeight:900,color:gradeClr,background:T.w}}>{grade}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:14,fontWeight:800,color:T.nv}}>{"📋 "+t.rcTitle}</div>
                  <div style={{fontSize:10,color:T.txM}}>
                    {(LANGS[sL]||{}).n+" "+sV+" → "+(LANGS[tL]||{}).n+" "+tV+" · "+fc+" "+t.files}
                    {sL!==tL&&<span style={{marginLeft:4,fontSize:8,fontWeight:700,color:T.y}}>{"🔀 "+t.crossLang}</span>}
                  </div>
                </div>
                {finalScore!==null&&<div style={{textAlign:"center"}}>
                  <div style={{fontSize:22,fontWeight:900,fontFamily:T.f,color:gradeClr}}>{finalScore}</div>
                  <div style={{fontSize:7,color:T.txD,fontWeight:600}}>{"/ 100"}</div>
                </div>}
              </div>
              {/* Key metrics grid */}
              <div style={{padding:"10px 20px",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
                <div><div style={{fontSize:7,color:T.txD,fontWeight:600,textTransform:"uppercase"}}>{t.rcTime}</div><div style={{fontSize:13,fontWeight:900,fontFamily:T.f,color:T.nv}}>{fmtMs(elapsed)}</div></div>
                <div><div style={{fontSize:7,color:T.txD,fontWeight:600,textTransform:"uppercase"}}>{t.rcIter}</div><div style={{fontSize:13,fontWeight:900,fontFamily:T.f,color:T.bl}}>{totalIter||1}</div></div>
                <div><div style={{fontSize:7,color:T.txD,fontWeight:600,textTransform:"uppercase"}}>{t.mgTokens}</div><div style={{fontSize:13,fontWeight:900,fontFamily:T.f,color:"#d97706"}}>{(_tks.i+_tks.o)>1000?Math.round((_tks.i+_tks.o)/1000)+"k":(_tks.i+_tks.o)}</div></div>
                <div><div style={{fontSize:7,color:T.txD,fontWeight:600,textTransform:"uppercase"}}>{t.mgCost}</div><div style={{fontSize:13,fontWeight:900,fontFamily:T.f,color:"#dc2626"}}>{costStr}</div></div>
              </div>
              {/* 8-layer quality breakdown (from integration check) */}
              {intR&&intR.ok&&intR.result.layers&&intR.result.layers.length>0&&<div style={{padding:"8px 20px 6px",borderTop:"1px solid "+T.bdL}}>
                <div style={{fontSize:8,fontWeight:700,color:T.txD,marginBottom:6,textTransform:"uppercase"}}>{"📊 Quality Layers"}</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"4px 12px"}}>
                  {intR.result.layers.map(function(ly,i){
                    var sc=ly.score||0;
                    var clr=sc>=90?T.g:sc>=70?T.y:T.r;
                    return <div key={i} style={{display:"flex",alignItems:"center",gap:5}}>
                      <span style={{width:7,height:7,borderRadius:"50%",background:clr,flexShrink:0}}/>
                      <span style={{fontSize:7,fontWeight:600,color:T.tx,width:65,flexShrink:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{ly.name}</span>
                      <div style={{flex:1,height:4,borderRadius:2,background:T.bdL,overflow:"hidden"}}><div style={{width:sc+"%",height:"100%",borderRadius:2,background:clr}}/></div>
                      <span style={{fontSize:7,fontWeight:800,fontFamily:T.f,color:clr,width:18,textAlign:"right"}}>{sc}</span>
                    </div>
                  })}
                </div>
                {intR.result.scoreBreakdown&&<div style={{marginTop:4,fontSize:7,fontFamily:T.f,color:T.txD,lineHeight:1.3}}>{"📐 "+intR.result.scoreBreakdown}</div>}
              </div>}
              {/* Pipeline summary — compact phase list */}
              <div style={{padding:"6px 20px 10px",borderTop:"1px solid "+T.bdL}}>
                <div style={{fontSize:8,fontWeight:700,color:T.txD,marginBottom:4,textTransform:"uppercase"}}>{t.rcPipeline}</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                  {phaseLogs.filter(function(l){return l.st==="done"||l.st==="checked"||l.st==="fixed"}).map(function(l,i){
                    var ph=phDefs.find(function(p){return p.k===l.phase})||{ic:"•",l:l.phase};
                    var bg=l.score!==undefined?(l.score>=95?T.okBg:l.score>=70?T.warnBg:T.errBg):T.cBg;
                    var clr=l.score!==undefined?(l.score>=95?T.g:l.score>=70?T.y:T.r):T.txM;
                    return <span key={i} style={{padding:"2px 8px",borderRadius:6,fontSize:7,fontWeight:700,background:bg,color:clr,display:"inline-flex",alignItems:"center",gap:3}}>
                      {ph.ic+" "+ph.l}{l.iter?" #"+l.iter:""}
                      {l.score!==undefined&&<span style={{fontFamily:T.f}}>{l.score}</span>}
                      {l.durationMs&&<span style={{fontFamily:T.f,opacity:.7}}>{fmtMs(l.durationMs)}</span>}
                    </span>
                  })}
                  {stallLog&&<span style={{padding:"2px 8px",borderRadius:6,fontSize:7,fontWeight:700,background:T.warnBg,color:T.y}}>{"⏸ Stall "+stallLog.score+"/100"}</span>}
                  {cancelLog&&<span style={{padding:"2px 8px",borderRadius:6,fontSize:7,fontWeight:700,background:T.errBg,color:T.r}}>{"✕ "+t.cancel}</span>}
                </div>
              </div>
              {/* File summary table */}
              <div style={{padding:"6px 20px 12px",borderTop:"1px solid "+T.bdL}}>
                <div style={{fontSize:8,fontWeight:700,color:T.txD,marginBottom:4,textTransform:"uppercase"}}>{t.mgFiles+" ("+doneFiles.length+")"}</div>
                {doneFiles.map(function(fl,i){
                  var origF=files.find(function(f){return f.name===fl.file});
                  return <div key={i} style={{display:"flex",alignItems:"center",gap:6,padding:"2px 0",fontSize:8}}>
                    <span style={{color:T.g,fontSize:9}}>{"✓"}</span>
                    <span style={{fontFamily:T.f,fontWeight:600,color:T.nv,flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{fl.file}{fl.targetFile&&fl.targetFile!==fl.file?<span style={{color:T.bl}}>{" → "+fl.targetFile}</span>:null}</span>
                    {fl.linesOrig&&<span style={{color:T.txD,fontFamily:T.f,fontSize:7}}>{fl.linesOrig+"→"+fl.linesMig}</span>}
                    <span style={{color:T.txM}}>{(fl.ch||0)+" "+t.changes}</span>
                    {fl.durationMs&&<span style={{fontFamily:T.f,color:T.g,fontWeight:700}}>{fmtMs(fl.durationMs)}</span>}
                  </div>
                })}
                {totalLines>0&&<div style={{marginTop:4,fontSize:7,color:T.txD,textAlign:"right"}}>{totalLines.toLocaleString()+" "+t.mgLinesProcessed+" · "+_tks.calls+" API calls · "+costStr}</div>}
              </div>
              {/* Action button */}
              <div style={{padding:"8px 20px 12px",textAlign:"center"}}>
                <button onClick={function(){setVw("results");setActR(0);setShR(true)}} style={Object.assign({},S.btn("p"),{padding:"10px 24px",fontSize:12})}>{"→ "+t.results}</button>
              </div>
            </div>
          })()}

        </div>
      })()}

      {/* RESULTS */}
      {vw==="results"&&res.length>0&&res[actR]&&(function(){
        var r=res[actR],d=r.diff||[];
        var ad=d.filter(function(x){return x.t==="add"}).length;
        var rm=d.filter(function(x){return x.t==="del"}).length;
        return <div style={{display:"flex",flexDirection:"column",gap:12}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:6}}>
            <h2 style={{fontSize:16,fontWeight:800,color:T.nv}}>{"✅ "+t.done+" ("+res.length+")"}</h2>
            <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
              <button onClick={function(){setShR(!shR)}} style={S.btn()}>{"⚠️"}</button>
              <button disabled={pdfLd} onClick={generatePDF} style={Object.assign({},S.btn("ai"),{opacity:pdfLd?.6:1})}>{"📄 "+(pdfLd?t.pdfGen:t.pdfExport)}</button>
              <button onClick={function(){res.forEach(function(x){dlF(x.migrated,dlN(x.name,x.targetName))})}} style={S.btn("g")}>{"⬇ "+t.dlAll}</button>
              <button onClick={rst} style={S.btn("p")}>{"🔄 "+t.newMig}</button>
            </div></div>

          {shR&&rsk.length>0&&<div style={Object.assign({},S.card,{border:"1px solid #fde68a"})}><div style={Object.assign({},S.cH,{background:T.warnBg})}><span style={{fontWeight:700,color:T.nv}}>{"⚠️ "+t.risks}</span></div><div style={{padding:8}}>{rsk.map(function(x,i){return <div key={i} style={{padding:"5px 8px",borderRadius:6,marginBottom:3,background:T.cBg,display:"flex",alignItems:"center",gap:6,fontSize:10}}>{bR(x.lv)}<b>{x.cat}</b>{" — "+x.msg}</div>})}</div></div>}

          {/* INTEGRATION REPORT */}
          {intR&&intR.ok&&<div style={Object.assign({},S.card,{border:"2px solid "+(intR.result.score>=95?T.okBd:intR.result.score>=70?T.warnBd:T.errBd)})}>
            <div style={{padding:"10px 16px",display:"flex",alignItems:"center",gap:10,background:intR.result.score>=95?T.okBg:intR.result.score>=70?T.warnBg:T.errBg,borderBottom:"1px solid "+T.bdL}}>
              <div style={{width:44,height:44,borderRadius:"50%",border:"3px solid "+(intR.result.score>=95?T.g:intR.result.score>=70?T.y:T.r),display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:900,color:intR.result.score>=95?T.g:intR.result.score>=70?T.y:T.r}}>{intR.result.score}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:800,color:T.nv}}>{"🔗 "+t.intTitle}</div>
                <div style={{fontSize:10,color:T.txM}}>{intR.result.pass?"✅ "+t.intPass:"⚠️ "+t.intFail}</div>
              </div>
            </div>
            {intR.result.summary&&<div style={{padding:"8px 16px",fontSize:10,color:T.txM,background:T.blM,borderBottom:"1px solid "+T.bdL}}>{intR.result.summary}</div>}
            {intR.result.scoreBreakdown&&<div style={{padding:"4px 16px",fontSize:9,fontFamily:T.f,color:T.txD,background:T.cBg,borderBottom:"1px solid "+T.bdL}}>{"📐 "+intR.result.scoreBreakdown}</div>}
            <div style={{padding:8,maxHeight:200,overflowY:"auto"}}>
              {intR.result.issues&&intR.result.issues.length>0&&<div style={{marginBottom:6}}>
                <div style={{fontSize:10,fontWeight:700,color:T.r,marginBottom:3,padding:"0 6px"}}>{"🔴 "+t.intIssues+" ("+intR.result.issues.length+")"}</div>
                {intR.result.issues.map(function(is,i){return <div key={i} style={{padding:"5px 8px",marginBottom:3,borderRadius:6,background:is.severity==="critical"?T.errBg:T.warnBg,border:"1px solid "+(is.severity==="critical"?T.errBd:T.warnBd),fontSize:10}}>
                  <div style={{display:"flex",alignItems:"center",gap:4,marginBottom:2}}>
                    <span style={{fontSize:7,fontWeight:800,padding:"0 5px",borderRadius:3,background:is.severity==="critical"?T.r:is.severity==="major"?"#f97316":T.y,color:"#fff"}}>{is.severity}</span>
                    <span style={{fontSize:7,fontWeight:700,padding:"0 4px",borderRadius:3,background:T.bdL,color:T.txM}}>{is.category}</span>
                    {is.files&&<span style={{fontSize:8,color:T.txD,fontFamily:T.f}}>{is.files.join(" ↔ ")}</span>}
                  </div>
                  <div style={{color:is.severity==="critical"?T.r:T.warnTx,fontWeight:600}}>{is.msg}</div>
                  {is.fix&&<div style={{marginTop:2,padding:"2px 6px",borderRadius:4,background:T.w,fontSize:9,color:T.txM,fontFamily:T.f}}>{"💡 "+is.fix}</div>}
                </div>})}
              </div>}
              {intR.result.verified&&intR.result.verified.length>0&&<div>
                <div style={{fontSize:10,fontWeight:700,color:T.g,marginBottom:3,padding:"0 6px"}}>{"🟢 "+t.intVerified}</div>
                {intR.result.verified.map(function(v,i){return <div key={i} style={{padding:"2px 8px",fontSize:10,color:T.g}}>{"✓ "+v}</div>})}
              </div>}
            </div>
          </div>}

          {/* AUDIT TRAIL — Professional timing & analytics dashboard */}
          {auditTrail&&(function(){
            // ── Computed analytics ──
            var phases=auditTrail.phases||[];
            var totalMs=auditTrail.totalDurationMs||1;
            var fileTimes=phases.filter(function(p){return p.id==="B"&&p.files}).reduce(function(a,p){return a.concat(p.files||[])},[]).filter(function(f){return f.durationMs>0});
            var avgFile=fileTimes.length?Math.round(fileTimes.reduce(function(s,f){return s+f.durationMs},0)/fileTimes.length):0;
            var slowFile=fileTimes.length?Math.max.apply(null,fileTimes.map(function(f){return f.durationMs})):0;
            var fastFile=fileTimes.length?Math.min.apply(null,fileTimes.map(function(f){return f.durationMs})):0;
            var cPhases=phases.filter(function(p){return p.id&&p.id.startsWith("C")&&p.score!==undefined&&!p.rolledBack});
            var dPhases=phases.filter(function(p){return p.id&&p.id.startsWith("D")});
            var migTime=phases.filter(function(p){return p.id==="A"||p.id==="B"||p.id==="B2"||p.id==="B2a"||p.id==="B2b"}).reduce(function(s,p){return s+(p.durationMs||0)},0);
            var qaTime=phases.filter(function(p){return p.id&&(p.id.startsWith("C")||p.id.startsWith("D"))}).reduce(function(s,p){return s+p.durationMs},0);
            var migPct=Math.round((migTime/totalMs)*100);
            var qaPct=100-migPct;
            // Phase descriptions
            var phDescsAll={
              es:{A:"Análisis de arquitectura, dependencias y contratos del codebase",B:"Por archivo: planificación detallada + migración guiada por receta",B2:"Auditoría de dependencias cross-file + consolidación con corrección guiada",C1:"Validación integral: 12 dimensiones (integración + calidad)",D1:"Corrección automática de issues detectados por Claude",C2:"Re-validación post-fix con regression check",D2:"Corrección con escalation — estrategia diferente",C3:"Verificación final de integración",D3:"Corrección final con rewrite completo",C4:"Check final"},
              en:{A:"Architecture analysis: dependencies, contracts, entry points",B:"Per-file: detailed planning + recipe-guided migration",B2:"Cross-file dependency audit + guided consolidation fix",C1:"Comprehensive validation: 12 dimensions (integration + quality)",D1:"Automatic fix of issues detected by Claude",C2:"Post-fix re-validation with regression check",D2:"Fix with escalation — different strategy",C3:"Final integration verification",D3:"Final fix with full rewrite",C4:"Final check"},
              pt:{A:"Análise de arquitetura, dependências e contratos do codebase",B:"Migração sequencial por arquivo com contexto de dependências",B2:"Consolidação cross-file: imports, signatures, module system",C1:"Validação integral: 12 dimensões (integração + qualidade)",D1:"Correção automática de issues detectados por Claude",C2:"Re-validação pós-fix com regression check",D2:"Correção com escalation — estratégia diferente",C3:"Verificação final de integração",D3:"Correção final com rewrite completo",C4:"Check final"}
            };
            var phDescs=phDescsAll[uiL]||phDescsAll.es;
            var phIcons={A:"🔍",B:"⚡",B2:"🔗",C1:"✅",C2:"✅",C3:"✅",C4:"✅",D1:"🔧",D2:"🔧",D3:"🔧"};
            var phColors={A:"#6366f1",B:"#1d4ed8",B2:"#0ea5e9",B2a:"#38bdf8",B2b:"#0ea5e9",C1:"#059669",C2:"#059669",C3:"#059669",C4:"#059669",D1:"#d97706",D2:"#d97706",D3:"#d97706"};
            // Category groups
            var groups=[
              {key:"mig",label:"Migración",ids:["A","B","B2"],color:"#1d4ed8",icon:"⚡"},
              {key:"qa",label:"QA / Integración",ids:phases.filter(function(p){return p.id&&(p.id.startsWith("C")||p.id.startsWith("D"))}).map(function(p){return p.id}),color:"#059669",icon:"✅"}
            ];

            return <div style={Object.assign({},S.card,{overflow:"visible"})}>
              {/* Header */}
              <div style={Object.assign({},S.cH,{background:"linear-gradient(135deg,"+T.nv+","+T.bl+")"})}>
                <div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:16}}>{"⏱️"}</span><div><div style={{fontWeight:800,fontSize:13,color:"#fff"}}>{t.auditTitle}</div><div style={{fontSize:9,color:"#93b4ff"}}>{t.auditDesc+" — "+phases.length+" "+t.auditPhases}</div></div></div>
                <button onClick={function(){dlF(JSON.stringify(auditTrail,null,2),"migraops_audit_"+auditTrail.id+".json")}} style={Object.assign({},S.btn("g"),{padding:"5px 12px",fontSize:9})}>{"📋 "+t.auditExport}</button>
              </div>

              {/* KPI Strip — Enhanced */}
              <div style={{padding:"14px 16px",display:"flex",gap:0,alignItems:"stretch",borderBottom:"1px solid "+T.bdL,flexWrap:"wrap"}}>
                {/* Total time with mini donut */}
                <div style={{flex:"1 1 auto",display:"flex",alignItems:"center",gap:10,padding:"0 12px",borderRight:"1px solid "+T.bdL,minWidth:140}}>
                  <div style={{position:"relative",width:44,height:44}}>
                    <svg width="44" height="44" viewBox="0 0 44 44"><circle cx="22" cy="22" r="18" fill="none" stroke={T.bdL} strokeWidth="4"/><circle cx="22" cy="22" r="18" fill="none" stroke={T.bl} strokeWidth="4" strokeDasharray={migPct*1.13+" 113"} strokeLinecap="round" transform="rotate(-90 22 22)"/><circle cx="22" cy="22" r="18" fill="none" stroke={T.g} strokeWidth="4" strokeDasharray={qaPct*1.13+" 113"} strokeDashoffset={-migPct*1.13} strokeLinecap="round" transform="rotate(-90 22 22)"/></svg>
                    <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,fontWeight:900,color:T.nv,fontFamily:T.f}}>{phases.length}</div>
                  </div>
                  <div><div style={{fontSize:20,fontWeight:900,color:T.nv,fontFamily:T.f,lineHeight:1}}>{fmtMs(totalMs)}</div><div style={{fontSize:8,fontWeight:700,color:T.txD}}>{t.auditTotal}</div>
                    <div style={{display:"flex",gap:6,marginTop:2}}>
                      <span style={{fontSize:7,color:T.bl}}>{"● "+t.gPhB+" "+migPct+"%"}</span>
                      <span style={{fontSize:7,color:T.g}}>{"● "+t.gPhC+" "+qaPct+"%"}</span>
                    </div>
                  </div>
                </div>
                {/* API calls */}
                <div style={{flex:"0 0 auto",textAlign:"center",padding:"0 14px",borderRight:"1px solid "+T.bdL}}>
                  <div style={{fontSize:18,fontWeight:900,color:T.bl,fontFamily:T.f}}>{auditTrail.apiCalls}</div>
                  <div style={{fontSize:8,fontWeight:700,color:T.txD}}>{t.auditCalls}</div>
                </div>
                {/* Files */}
                <div style={{flex:"0 0 auto",textAlign:"center",padding:"0 14px",borderRight:"1px solid "+T.bdL}}>
                  <div style={{fontSize:18,fontWeight:900,color:T.nv,fontFamily:T.f}}>{auditTrail.config.fileCount}</div>
                  <div style={{fontSize:8,fontWeight:700,color:T.txD}}>{t.filesLbl}</div>
                </div>
                {/* Per-file stats */}
                {fileTimes.length>0&&<div style={{flex:"1 1 auto",display:"flex",gap:8,padding:"0 14px",borderRight:"1px solid "+T.bdL,alignItems:"center"}}>
                  <div style={{textAlign:"center"}}><div style={{fontSize:13,fontWeight:800,color:T.txM,fontFamily:T.f}}>{fmtMs(avgFile)}</div><div style={{fontSize:7,fontWeight:700,color:T.txD}}>{t.auditAvg}</div></div>
                  <div style={{textAlign:"center"}}><div style={{fontSize:13,fontWeight:800,color:T.r,fontFamily:T.f}}>{fmtMs(slowFile)}</div><div style={{fontSize:7,fontWeight:700,color:T.txD}}>{t.auditSlowest}</div></div>
                  <div style={{textAlign:"center"}}><div style={{fontSize:13,fontWeight:800,color:T.g,fontFamily:T.f}}>{fmtMs(fastFile)}</div><div style={{fontSize:7,fontWeight:700,color:T.txD}}>{t.auditFastest}</div></div>
                </div>}
                {/* Throughput */}
                {(function(){var totalLines=0;try{(res||[]).forEach(function(r){totalLines+=r.migrated?r.migrated.split("\n").length:0})}catch(e){};if(!totalLines)return null;var lps=totalMs>0?Math.round(totalLines/(totalMs/1000)):0;return <div style={{flex:"0 0 auto",textAlign:"center",padding:"0 14px",borderRight:"1px solid "+T.bdL}}>
                  <div style={{fontSize:13,fontWeight:800,color:"#6366f1",fontFamily:T.f}}>{totalLines}</div>
                  <div style={{fontSize:7,fontWeight:700,color:T.txD}}>{t.lines}</div>
                  <div style={{fontSize:7,color:T.txD}}>{lps+" "+t.lines+"/s"}</div>
                </div>})()}
                {/* Final score */}
                {auditTrail.finalScore!=null&&<div style={{flex:"0 0 auto",display:"flex",alignItems:"center",gap:6,padding:"0 14px"}}>
                  <div style={{width:40,height:40,borderRadius:"50%",border:"3px solid "+(auditTrail.finalScore>=95?T.g:auditTrail.finalScore>=80?T.y:T.r),display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:900,color:auditTrail.finalScore>=95?T.g:auditTrail.finalScore>=80?T.y:T.r,fontFamily:T.f}}>{auditTrail.finalScore}</div>
                  <div><div style={{fontSize:8,fontWeight:700,color:T.txD}}>{t.score}</div><div style={{fontSize:7,color:auditTrail.finalPass?T.g:T.y}}>{auditTrail.finalPass?"✓ PASS":"⚠ "+t.obs}</div></div>
                </div>}
              </div>

              {/* Tab navigation */}
              <div style={{padding:"8px 16px",borderBottom:"1px solid "+T.bdL,display:"flex",gap:4,background:T.cBg}}>
                {[{k:"pipeline",l:"📊 "+t.auditPipeline},{k:"charts",l:"📈 "+t.auditDistrib},{k:"detail",l:"📋 "+t.auditDetail}].map(function(tb){
                  return <button key={tb.k} onClick={function(){setAudTab(tb.k)}} style={{padding:"4px 12px",borderRadius:6,border:"none",cursor:"pointer",fontSize:9,fontWeight:700,fontFamily:T.ui,background:audTab===tb.k?T.nv:"transparent",color:audTab===tb.k?"#fff":T.txD,transition:"all .15s"}}>{tb.l}</button>
                })}
              </div>

              {/* ═══ TAB: Pipeline — Connected timeline with phase cards ═══ */}
              {audTab==="pipeline"&&<div style={{padding:"16px 16px 16px 28px"}}>
                {/* Expand/Collapse all */}
                <div style={{display:"flex",justifyContent:"flex-end",marginBottom:8}}>
                  <button onClick={function(){var allExpanded=phases.every(function(ph){return audExpand[ph.id]});var n={};phases.forEach(function(ph){n[ph.id]=!allExpanded});setAudExpand(n)}} style={{fontSize:8,fontWeight:700,color:T.bl,background:"none",border:"none",cursor:"pointer",fontFamily:T.ui,padding:"2px 6px"}}>{phases.every(function(ph){return audExpand[ph.id]})?"▲ Collapse":"▼ Expand all"}</button>
                </div>
                {phases.map(function(ph,i){
                  var pct=Math.max(2,Math.round((ph.durationMs/totalMs)*100));
                  var clr=phColors[ph.id]||(ph.id.startsWith("C")?T.g:ph.id.startsWith("D")?T.y:T.bl);
                  var icon=phIcons[ph.id]||"⚙️";
                  var desc=phDescs[ph.id]||(ph.name||"");
                  var stClr=ph.status==="done"?T.g:ph.status==="error"?T.r:T.y;
                  var isExpanded=audExpand[ph.id];
                  var isLast=i===phases.length-1;
                  // Group separator: detect transition from migration (A/B/B2) to QA (C/D)
                  var prevPh=i>0?phases[i-1]:null;
                  var isMigPhase=function(id){return id==="A"||id==="B"||id==="B2"};
                  var isQaPhase=function(id){return id&&(id.startsWith("C")||id.startsWith("D"))};
                  var showGroupSep=prevPh&&isMigPhase(prevPh.id)&&isQaPhase(ph.id);
                  // Detail string
                  var detailParts=[];
                  if(ph.score!==undefined)detailParts.push("Score: "+ph.score+"/100");
                  if(ph.issueCount!==undefined)detailParts.push(ph.issueCount+" issues");
                  if(ph.fixedFiles!==undefined)detailParts.push(ph.fixedFiles+" archivos corregidos");
                  if(ph.fixedFiles!==undefined&&ph.issueCount)detailParts.push(Math.round((ph.fixedFiles/(ph.issueCount||1))*100)+"% fix rate");
                  if(ph.fileCount!==undefined&&ph.id==="B")detailParts.push(ph.fileCount+" archivos migrados");
                  if(ph.detail&&!ph.score)detailParts.push(ph.detail);

                  return <div key={i}>
                    {showGroupSep&&<div style={{display:"flex",alignItems:"center",gap:8,margin:"6px 0 10px",paddingLeft:2}}>
                      <div style={{flex:1,height:1,background:"linear-gradient(90deg,"+T.g+","+T.bdL+")"}}></div>
                      <span style={{fontSize:8,fontWeight:800,color:T.g,textTransform:"uppercase",letterSpacing:1}}>{"✅ "+t.gPhC}</span>
                      <div style={{flex:1,height:1,background:"linear-gradient(90deg,"+T.bdL+","+T.g+")"}}></div>
                    </div>}
                    <div style={{position:"relative",paddingLeft:28,paddingBottom:isLast?0:16,minHeight:isLast?40:56}}>
                    {/* Vertical connector line */}
                    {!isLast&&<div style={{position:"absolute",left:11,top:20,bottom:0,width:2,background:"linear-gradient(180deg,"+clr+","+((phColors[phases[i+1]&&phases[i+1].id])||T.bdL)+")"}}></div>}
                    {/* Node circle */}
                    <div style={{position:"absolute",left:3,top:4,width:18,height:18,borderRadius:"50%",background:clr,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,zIndex:2,boxShadow:"0 0 0 3px "+T.w+",0 0 0 4px "+clr+"40"}}><span style={{filter:"brightness(10)"}}>{icon}</span></div>
                    {/* Phase card */}
                    <div onClick={function(){setAudExpand(function(p){var n=Object.assign({},p);n[ph.id]=!n[ph.id];return n})}} style={{borderRadius:10,border:"1px solid "+(isExpanded?clr:T.bdL),background:isExpanded?clr+"08":T.w,cursor:"pointer",overflow:"hidden",transition:"all .2s"}}>
                      {/* Card header */}
                      <div style={{padding:"8px 12px",display:"flex",alignItems:"center",gap:8}}>
                        <div style={{flex:1}}>
                          <div style={{display:"flex",alignItems:"center",gap:6}}>
                            <span style={{fontSize:8,fontWeight:900,color:clr,fontFamily:T.f,background:clr+"15",padding:"1px 5px",borderRadius:4}}>{ph.id}</span>
                            <span style={{fontSize:10,fontWeight:700,color:T.nv}}>{ph.name}</span>
                            <span style={{marginLeft:"auto",fontSize:14,fontWeight:900,color:T.nv,fontFamily:T.f}}>{fmtMs(ph.durationMs)}</span>
                          </div>
                          {/* Progress bar */}
                          <div style={{marginTop:4,display:"flex",alignItems:"center",gap:6}}>
                            <div style={{flex:1,height:6,borderRadius:3,background:T.bdL,overflow:"hidden"}}>
                              <div style={{width:pct+"%",height:"100%",borderRadius:3,background:"linear-gradient(90deg,"+clr+","+clr+"cc)",transition:"width .5s ease"}}></div>
                            </div>
                            <span style={{fontSize:7,fontWeight:700,color:T.txD,flexShrink:0}}>{pct+"%"}</span>
                            <span style={{width:7,height:7,borderRadius:"50%",background:stClr,flexShrink:0}}></span>
                          </div>
                        </div>
                      </div>
                      {/* Expanded detail */}
                      {isExpanded&&<div style={{padding:"0 12px 10px",borderTop:"1px solid "+T.bdL,marginTop:0}}>
                        <div style={{fontSize:9,color:T.txM,marginTop:8,lineHeight:1.5}}>{desc}</div>
                        {detailParts.length>0&&<div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:6}}>
                          {detailParts.map(function(dp,j){return <span key={j} style={{padding:"2px 8px",borderRadius:6,fontSize:8,fontWeight:600,background:T.cBg,color:T.txM,border:"1px solid "+T.bdL}}>{dp}</span>})}
                        </div>}
                        <div style={{display:"flex",gap:10,marginTop:6,fontSize:8,color:T.txD}}>
                          <span>{t.auditStart+": "+(ph.startedAt?ph.startedAt.slice(11,19):"—")}</span>
                          <span>{t.auditEnd+": "+(ph.completedAt?ph.completedAt.slice(11,19):"—")}</span>
                          <span style={{padding:"1px 6px",borderRadius:4,fontSize:7,fontWeight:700,background:stClr+"18",color:stClr}}>{ph.status}</span>
                        </div>
                        {/* Sub-files for Phase B */}
                        {ph.files&&ph.files.length>0&&<div style={{marginTop:8}}>
                          {ph.files.map(function(fl,j){
                            var fPct=ph.durationMs>0?Math.round((fl.durationMs/ph.durationMs)*100):0;
                            return <div key={j} style={{display:"flex",alignItems:"center",gap:6,padding:"3px 0",borderBottom:j<ph.files.length-1?"1px solid "+T.bdL:"none"}}>
                              <span style={{width:8,height:8,borderRadius:2,background:fl.status==="done"?T.g:T.r,flexShrink:0}}></span>
                              <span style={{fontSize:8,fontWeight:700,color:T.nv,fontFamily:T.f,width:100,flexShrink:0}}>{fl.name}</span>
                              <div style={{flex:1,height:4,borderRadius:2,background:T.bdL,overflow:"hidden"}}><div style={{width:fPct+"%",height:"100%",borderRadius:2,background:T.bl}}></div></div>
                              <span style={{fontSize:8,fontWeight:700,color:T.txM,fontFamily:T.f,flexShrink:0}}>{fmtMs(fl.durationMs)}</span>
                              <span style={{fontSize:7,color:T.txD}}>{fl.changes+" "+t.changes}</span>
                            </div>
                          })}
                        </div>}
                      </div>}
                    </div>
                  </div>
                  </div>
                })}
              </div>}

              {/* ═══ TAB: Charts — Distribution, Score evolution, File comparison ═══ */}
              {audTab==="charts"&&<div style={{padding:16,display:"flex",flexDirection:"column",gap:14}}>
                {/* Time Distribution — Stacked horizontal bar */}
                <div>
                  <div style={{fontSize:10,fontWeight:700,color:T.nv,marginBottom:8}}>{"📊 "+t.auditDistrib}</div>
                  <div style={{display:"flex",height:28,borderRadius:6,overflow:"hidden",border:"1px solid "+T.bdL}}>
                    {phases.map(function(ph,i){
                      var pct=Math.max(1,Math.round((ph.durationMs/totalMs)*100));
                      var clr=phColors[ph.id]||T.bl;
                      return <div key={i} title={ph.id+": "+fmtMs(ph.durationMs)+" ("+pct+"%)"} style={{width:pct+"%",background:clr,display:"flex",alignItems:"center",justifyContent:"center",minWidth:pct>5?0:2,transition:"width .5s"}}>
                        {pct>6&&<span style={{fontSize:7,fontWeight:800,color:"#fff"}}>{ph.id}</span>}
                      </div>
                    })}
                  </div>
                  <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:6}}>
                    {phases.map(function(ph,i){
                      var clr=phColors[ph.id]||T.bl;
                      return <div key={i} style={{display:"flex",alignItems:"center",gap:3,fontSize:8,color:T.txM}}>
                        <span style={{width:8,height:8,borderRadius:2,background:clr}}></span>
                        <span style={{fontWeight:700}}>{ph.id}</span>
                        <span>{fmtMs(ph.durationMs)}</span>
                      </div>
                    })}
                  </div>
                </div>

                {/* Score Evolution — Line chart with auto-scaled Y-axis */}
                {cPhases.length>1&&(function(){
                  var scores=cPhases.map(function(cp){return cp.score||0});
                  var minScore=Math.min.apply(null,scores);
                  var maxScore=Math.max.apply(null,scores);
                  // Auto-scale: pad range by 10 pts each side, clamp 0-100
                  var yMin=Math.max(0,Math.floor((minScore-10)/5)*5);
                  var yMax=Math.min(100,Math.ceil((maxScore+10)/5)*5);
                  if (yMax-yMin<20) { yMin=Math.max(0,yMin-5); yMax=Math.min(100,yMax+5); }
                  var yRange=yMax-yMin;
                  // Generate 5 grid lines within the visible range
                  var yStep=Math.max(5,Math.round(yRange/4/5)*5);
                  var yLabels=[];
                  for (var yv=yMin;yv<=yMax;yv+=yStep) yLabels.push(yv);
                  if (yLabels[yLabels.length-1]<yMax) yLabels.push(yMax);
                  // Chart dimensions
                  var chartH=140, padT=14, padB=20, plotH=chartH-padT-padB;
                  var padL=30, padR=16;
                  var chartW=isMobile?260:420;
                  var plotW=chartW-padL-padR;
                  var yPos=function(v){return padT+((yMax-v)/yRange)*plotH};
                  var xPos=function(i){return padL+(cPhases.length>1?i*(plotW/(cPhases.length-1)):plotW/2)};
                  // Pass threshold visible?
                  var passThreshold=90; var passVisible=passThreshold>=yMin&&passThreshold<=yMax;

                  return <div>
                    <div style={{fontSize:10,fontWeight:700,color:T.nv,marginBottom:8}}>{"📈 "+t.auditScoreEvol}</div>
                    <div style={{position:"relative",width:chartW,height:chartH,border:"1px solid "+T.bdL,borderRadius:8,background:T.cBg}}>
                      {/* Y-axis labels + grid lines */}
                      {yLabels.map(function(v){
                        var y=yPos(v);
                        return <div key={v}>
                          <div style={{position:"absolute",left:2,top:y-5,fontSize:7,color:T.txD,fontFamily:T.f,width:24,textAlign:"right"}}>{v}</div>
                          <div style={{position:"absolute",left:padL,right:padR,top:y,height:1,background:T.bdL}}></div>
                        </div>
                      })}
                      {/* Pass threshold line */}
                      {passVisible&&<div>
                        <div style={{position:"absolute",left:padL,right:padR,top:yPos(passThreshold),height:1,background:T.g,opacity:.4}}></div>
                        <div style={{position:"absolute",right:padR+2,top:yPos(passThreshold)-8,fontSize:6,color:T.g,fontWeight:700}}>{passThreshold+" PASS"}</div>
                      </div>}
                      {/* Gradient fill under the line */}
                      <svg style={{position:"absolute",left:0,top:0,width:chartW,height:chartH,pointerEvents:"none"}}>
                        <defs><linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={T.bl} stopOpacity="0.15"/><stop offset="100%" stopColor={T.bl} stopOpacity="0.02"/></linearGradient></defs>
                        {cPhases.length>1&&<path d={
                          "M "+xPos(0)+" "+yPos(scores[0])+
                          scores.slice(1).map(function(s,i){return " L "+xPos(i+1)+" "+yPos(s)}).join("")+
                          " L "+xPos(scores.length-1)+" "+(padT+plotH)+
                          " L "+xPos(0)+" "+(padT+plotH)+" Z"
                        } fill="url(#scoreGrad)"/>}
                      </svg>
                      {/* Connecting lines */}
                      <svg style={{position:"absolute",left:0,top:0,width:chartW,height:chartH,pointerEvents:"none",zIndex:1}}>
                        {cPhases.map(function(cp,i){
                          if (i===0) return null;
                          var prev=cPhases[i-1];
                          return <line key={i} x1={xPos(i-1)} y1={yPos(prev.score||0)} x2={xPos(i)} y2={yPos(cp.score||0)} stroke={T.bl} strokeWidth="2.5" strokeLinecap="round"/>
                        })}
                      </svg>
                      {/* Data points */}
                      {cPhases.map(function(cp,i){
                        var x=xPos(i), y=yPos(cp.score||0);
                        var scoreClr=(cp.score||0)>=90?T.g:(cp.score||0)>=75?"#d97706":T.bl;
                        return <div key={i}>
                          <div style={{position:"absolute",left:x-8,top:y-8,width:16,height:16,borderRadius:"50%",background:scoreClr,border:"2.5px solid "+T.w,boxShadow:"0 1px 4px rgba(0,0,0,.15)",zIndex:2,display:"flex",alignItems:"center",justifyContent:"center"}}>
                            <span style={{fontSize:7,fontWeight:900,color:"#fff"}}>{cp.score}</span>
                          </div>
                          <div style={{position:"absolute",left:x-12,top:y+10,fontSize:7,fontWeight:700,color:T.txM,textAlign:"center",width:24}}>{cp.id}</div>
                          {/* Delta badge */}
                          {i>0&&<div style={{position:"absolute",left:x-6,top:y-18,fontSize:6,fontWeight:800,color:(cp.score||0)>=(cPhases[i-1].score||0)?T.g:T.r}}>{(cp.score||0)>=(cPhases[i-1].score||0)?"+"+(cp.score-cPhases[i-1].score):""+(cp.score-cPhases[i-1].score)}</div>}
                        </div>
                      })}
                    </div>
                  </div>
                })()}

                {/* Per-file time comparison — Horizontal bars */}
                {fileTimes.length>0&&<div>
                  <div style={{fontSize:10,fontWeight:700,color:T.nv,marginBottom:8}}>{"📁 "+t.auditFileComp}</div>
                  {fileTimes.map(function(fl,i){
                    var pct=slowFile>0?Math.round((fl.durationMs/slowFile)*100):0;
                    var isMax=fl.durationMs===slowFile;
                    var isMin=fl.durationMs===fastFile;
                    return <div key={i} style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                      <span style={{width:90,fontSize:8,fontWeight:700,color:T.nv,fontFamily:T.f,flexShrink:0,textAlign:"right",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{fl.name}</span>
                      <div style={{flex:1,height:14,borderRadius:4,background:T.bdL,overflow:"hidden",position:"relative"}}>
                        <div style={{width:pct+"%",height:"100%",borderRadius:4,background:isMax?T.r:isMin?T.g:T.bl,transition:"width .5s"}}></div>
                        <span style={{position:"absolute",right:4,top:1,fontSize:7,fontWeight:700,color:pct>40?"#fff":T.txD}}>{fmtMs(fl.durationMs)}</span>
                      </div>
                      {isMax&&<span style={{fontSize:7,fontWeight:800,color:T.r,flexShrink:0}}>{t.auditSlowest}</span>}
                      {isMin&&fileTimes.length>1&&<span style={{fontSize:7,fontWeight:800,color:T.g,flexShrink:0}}>{t.auditFastest}</span>}
                    </div>
                  })}
                </div>}

                {/* Migration vs QA time split */}
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                  <div style={{padding:12,borderRadius:8,border:"1px solid "+T.bdL,background:T.bl+"08"}}>
                    <div style={{fontSize:8,fontWeight:700,color:T.bl}}>{"⚡ Migración (A+B+B2)"}</div>
                    <div style={{fontSize:18,fontWeight:900,color:T.bl,fontFamily:T.f}}>{fmtMs(migTime)}</div>
                    <div style={{fontSize:8,color:T.txD}}>{migPct+"% "+t.auditTotal.toLowerCase()}</div>
                  </div>
                  <div style={{padding:12,borderRadius:8,border:"1px solid "+T.bdL,background:T.g+"08"}}>
                    <div style={{fontSize:8,fontWeight:700,color:T.g}}>{"✅ QA / Integración (C+D)"}</div>
                    <div style={{fontSize:18,fontWeight:900,color:T.g,fontFamily:T.f}}>{fmtMs(qaTime)}</div>
                    <div style={{fontSize:8,color:T.txD}}>{qaPct+"% · "+(cPhases.length>0?cPhases.length+" checks":"")+(dPhases.length>0?", "+dPhases.length+" fixes":"")}</div>
                  </div>
                </div>
              </div>}

              {/* ═══ TAB: Detail — Enhanced table ═══ */}
              {audTab==="detail"&&<div>
                <div style={{maxHeight:320,overflowY:"auto"}}>
                  <table style={{width:"100%",borderCollapse:"collapse",fontSize:9,fontFamily:T.f}}>
                    <thead><tr style={{background:T.cBg,position:"sticky",top:0,zIndex:3}}>
                      <th style={{padding:"6px 8px",textAlign:"left",fontWeight:700,color:T.txD,borderBottom:"2px solid "+T.bdL}}>{t.auditPhase}</th>
                      <th style={{padding:"6px 8px",textAlign:"left",fontWeight:700,color:T.txD,borderBottom:"2px solid "+T.bdL}}>{t.auditDetail}</th>
                      <th style={{padding:"6px 8px",textAlign:"right",fontWeight:700,color:T.txD,borderBottom:"2px solid "+T.bdL}}>{t.auditDuration}</th>
                      <th style={{padding:"6px 8px",textAlign:"right",fontWeight:700,color:T.txD,borderBottom:"2px solid "+T.bdL}}>{"% "+t.auditTotal}</th>
                      <th style={{padding:"6px 8px",textAlign:"left",fontWeight:700,color:T.txD,borderBottom:"2px solid "+T.bdL}}>{t.auditStart}</th>
                      <th style={{padding:"6px 8px",textAlign:"left",fontWeight:700,color:T.txD,borderBottom:"2px solid "+T.bdL}}>{t.auditEnd}</th>
                      <th style={{padding:"6px 8px",textAlign:"center",fontWeight:700,color:T.txD,borderBottom:"2px solid "+T.bdL}}>{t.auditStatus}</th>
                    </tr></thead>
                    <tbody>
                      {phases.map(function(ph,i){
                        var stClr=ph.status==="done"?T.g:ph.status==="error"?T.r:T.y;
                        var pct=Math.round((ph.durationMs/totalMs)*100);
                        var clr=phColors[ph.id]||T.bl;
                        var detStr=ph.detail||(ph.score!==undefined?"Score: "+ph.score:"")+(ph.issueCount!==undefined?" · Issues: "+ph.issueCount:"")+(ph.fixedFiles!==undefined?" · Fixed: "+ph.fixedFiles:"")+(ph.criticalCount!==undefined&&ph.criticalCount>0?" · "+ph.criticalCount+" critical":"");
                        var rows=[<tr key={"ph"+i} style={{background:i%2===0?T.w:T.cBg,borderBottom:"1px solid "+T.bdL}}>
                          <td style={{padding:"5px 8px"}}><div style={{display:"flex",alignItems:"center",gap:4}}><span style={{fontSize:8,fontWeight:900,color:clr,fontFamily:T.f,background:clr+"15",padding:"1px 4px",borderRadius:3}}>{ph.id}</span><span style={{fontWeight:700,color:T.nv}}>{ph.name}</span></div></td>
                          <td style={{padding:"5px 8px",color:T.txM,fontSize:8}}>{detStr}</td>
                          <td style={{padding:"5px 8px",textAlign:"right",fontWeight:800,color:T.nv}}>{fmtMs(ph.durationMs)}</td>
                          <td style={{padding:"5px 8px",textAlign:"right"}}><div style={{display:"flex",alignItems:"center",gap:3,justifyContent:"flex-end"}}><div style={{width:40,height:4,borderRadius:2,background:T.bdL,overflow:"hidden"}}><div style={{width:pct+"%",height:"100%",background:clr,borderRadius:2}}></div></div><span style={{fontSize:7,fontWeight:700,color:T.txD}}>{pct+"%"}</span></div></td>
                          <td style={{padding:"5px 8px",color:T.txD,fontSize:8}}>{ph.startedAt?ph.startedAt.slice(11,19):""}</td>
                          <td style={{padding:"5px 8px",color:T.txD,fontSize:8}}>{ph.completedAt?ph.completedAt.slice(11,19):""}</td>
                          <td style={{padding:"5px 8px",textAlign:"center"}}><span style={{padding:"1px 6px",borderRadius:4,fontSize:7,fontWeight:700,background:stClr+"18",color:stClr}}>{ph.status}</span></td>
                        </tr>];
                        if(ph.files&&ph.files.length>0){
                          ph.files.forEach(function(fl,j){
                            var fClr=fl.status==="done"?T.g:T.r;
                            var fPct=Math.round((fl.durationMs/totalMs)*100);
                            rows.push(<tr key={"fl"+i+"-"+j} style={{background:T.cBg,borderBottom:"1px solid "+T.bdL}}>
                              <td style={{padding:"3px 8px 3px 28px",color:T.txM,fontSize:8}}>{"└ "+fl.name}</td>
                              <td style={{padding:"3px 8px",color:T.txD,fontSize:8}}>{fl.changes+" "+t.changes+(fl.engine?" · "+fl.engine:"")}</td>
                              <td style={{padding:"3px 8px",textAlign:"right",fontWeight:700,color:T.txM,fontSize:8}}>{fmtMs(fl.durationMs)}</td>
                              <td style={{padding:"3px 8px",textAlign:"right"}}><div style={{display:"flex",alignItems:"center",gap:3,justifyContent:"flex-end"}}><div style={{width:40,height:3,borderRadius:2,background:T.bdL,overflow:"hidden"}}><div style={{width:Math.max(1,fPct)+"%",height:"100%",background:T.bl,borderRadius:2}}></div></div><span style={{fontSize:6,color:T.txD}}>{fPct+"%"}</span></div></td>
                              <td style={{padding:"3px 8px",color:T.txD,fontSize:7}}>{fl.startedAt?fl.startedAt.slice(11,19):""}</td>
                              <td style={{padding:"3px 8px",color:T.txD,fontSize:7}}>{fl.completedAt?fl.completedAt.slice(11,19):""}</td>
                              <td style={{padding:"3px 8px",textAlign:"center"}}><span style={{padding:"1px 5px",borderRadius:4,fontSize:6,fontWeight:700,background:fClr+"18",color:fClr}}>{fl.status}</span></td>
                            </tr>);
                          });
                        }
                        return rows;
                      })}
                    </tbody>
                  </table>
                </div>
              </div>}

              {/* Config footer */}
              <div style={{padding:"8px 16px",background:T.cBg,borderTop:"1px solid "+T.bdL,display:"flex",gap:10,flexWrap:"wrap",fontSize:8,color:T.txD,alignItems:"center"}}>
                <span style={{fontWeight:800,color:T.nv}}>{t.auditConfig}</span>
                <span style={{padding:"1px 6px",borderRadius:4,background:T.blP,color:T.bl,fontFamily:T.f,fontWeight:600}}>{"ID: "+auditTrail.id}</span>
                <span>{auditTrail.config.source+" → "+auditTrail.config.target}</span>
                <span style={{fontFamily:T.f}}>{auditTrail.config.model}</span>
                <span>{auditTrail.config.fileCount+" "+t.files}</span>
                {auditTrail.finalScore!==null&&<span style={{padding:"1px 6px",borderRadius:4,fontWeight:800,background:auditTrail.finalScore>=95?T.okBg:T.warnBg,color:auditTrail.finalScore>=95?T.g:T.y,fontFamily:T.f}}>{t.score+": "+auditTrail.finalScore+"/100"}</span>}
                <span style={{marginLeft:"auto",fontFamily:T.f}}>{auditTrail.startedAt.replace("T"," ").slice(0,19)}</span>
              </div>
            </div>
          })()}

          {/* PROJECT-LEVEL ANALYSIS (analyzes ALL files together) */}
          <div style={S.card}>
            <div style={{padding:"10px 16px",borderBottom:"1px solid "+T.bdL,background:T.cBg,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <div style={{display:"flex",alignItems:"center",gap:6}}><span style={{fontSize:14}}>{"🔬"}</span><span style={{fontWeight:700,fontSize:12,color:T.nv}}>{t.validate+" — "+res.length+" "+t.files}</span></div>
            </div>
            {/* Two analysis buttons */}
            <div style={{padding:12,display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
              <div onClick={deepLd?undefined:async function(){setDeepLd(true);setDeepR(null);setFixR(null);var rv=await doDeepAnalysis(files,res,sL,sV,tL,tV,mod,uiL);setDeepR(rv);setDeepLd(false)}} style={{padding:12,borderRadius:10,cursor:deepLd?"wait":"pointer",border:"2px solid "+(deepR?T.okBd:deepLd?T.bl:T.bdL),background:deepR?T.okBg:deepLd?T.blM:T.w,opacity:deepLd?.7:1,transition:"all .2s"}}>
                <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}><span style={{fontSize:16}}>{"🔬"}</span><span style={{fontSize:11,fontWeight:800,color:T.nv}}>{t.static}</span>{deepR&&<span style={{marginLeft:"auto",fontSize:12,color:T.g}}>{"✓"}</span>}</div>
                <div style={{fontSize:9,color:T.txM,lineHeight:1.4}}>{deepLd?t.deepAnalyzing:t.staticD}</div>
                {deepLd&&<div style={{marginTop:6,height:3,borderRadius:2,background:T.bdL,overflow:"hidden"}}><div style={{width:"60%",height:"100%",background:T.bl,borderRadius:2,animation:"pulse 1.5s infinite"}}></div></div>}
              </div>
              <div onClick={(aiLd||deepLd)?undefined:async function(){setAiLd(true);setAiR(null);setFixR(null);var rv=await doReview(files,res,sL,sV,tL,tV,mod,pr,uiL);setAiR(rv);setAiLd(false)}} style={{padding:12,borderRadius:10,cursor:(aiLd||deepLd)?"wait":"pointer",border:"2px solid "+(aiR?T.okBd:aiLd?T.bl:T.bdL),background:aiR?T.okBg:aiLd?T.blM:T.w,opacity:aiLd?.7:1,transition:"all .2s"}}>
                <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}><span style={{fontSize:16}}>{"🤖"}</span><span style={{fontSize:11,fontWeight:800,color:T.nv}}>{t.aiRev}</span>{aiR&&<span style={{marginLeft:"auto",fontSize:12,color:T.g}}>{"✓"}</span>}</div>
                <div style={{fontSize:9,color:T.txM,lineHeight:1.4}}>{aiLd?t.reviewing:t.aiD}</div>
                {aiLd&&<div style={{marginTop:6,height:3,borderRadius:2,background:T.bdL,overflow:"hidden"}}><div style={{width:"40%",height:"100%",background:"#7c3aed",borderRadius:2,animation:"pulse 1.5s infinite"}}></div></div>}
              </div>
            </div>
            {/* DEEP ANALYSIS RESULTS */}
            {deepR&&!deepLd&&<div style={{borderTop:"1px solid "+T.bdL}}>
              {deepR.ok?<div>
                <div style={{padding:"10px 14px",background:deepR.analysis.score>=80?T.okBg:deepR.analysis.score>=60?T.warnBg:T.errBg,display:"flex",alignItems:"center",gap:10,borderBottom:"1px solid "+T.bdL}}>
                  <div style={{width:44,height:44,borderRadius:"50%",border:"3px solid "+(deepR.analysis.score>=80?T.g:deepR.analysis.score>=60?T.y:T.r),display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:900,color:deepR.analysis.score>=80?T.g:deepR.analysis.score>=60?T.y:T.r}}>{deepR.analysis.score}</div>
                  <div style={{flex:1}}><div style={{fontSize:13,fontWeight:800,color:T.nv}}>{"🔬 "+t.static}</div><div style={{fontSize:10,color:T.txM}}>{deepR.analysis.summary}</div></div>
                </div>
                {deepR.analysis.scoreBreakdown&&<div style={{padding:"4px 14px",fontSize:9,fontFamily:T.f,color:T.txD,background:T.cBg,borderBottom:"1px solid "+T.bdL}}>{"📐 "+deepR.analysis.scoreBreakdown}</div>}
                {deepR.analysis.layers&&<div style={{padding:"8px 14px",borderBottom:"1px solid "+T.bdL}}>
                  <div style={{fontSize:9,fontWeight:700,color:T.txD,marginBottom:6}}>{"📊 "+t.deepLayers}</div>
                  {deepR.analysis.layers.map(function(ly,i){var sc=ly.status==="pass"?T.g:ly.status==="fail"?T.r:T.y;var sll=ly.status==="pass"?t.pass:ly.status==="fail"?t.fail:t.warn;return <div key={i} style={{display:"flex",alignItems:"center",gap:6,marginBottom:4,padding:"3px 0"}}>
                    <span style={{width:8,height:8,borderRadius:"50%",background:sc,flexShrink:0}}></span>
                    <span style={{fontSize:9,fontWeight:700,color:T.tx,width:120,flexShrink:0}}>{ly.name}</span>
                    <div style={{flex:1,height:6,borderRadius:3,background:T.bdL,overflow:"hidden"}}><div style={{width:ly.score+"%",height:"100%",borderRadius:3,background:sc}}/></div>
                    <span style={{fontSize:8,fontWeight:800,color:sc,width:20,textAlign:"right"}}>{ly.score}</span>
                    <span style={{fontSize:7,fontWeight:700,padding:"1px 5px",borderRadius:4,background:sc+"18",color:sc}}>{sll}</span>
                  </div>})}
                </div>}
                {deepR.analysis.critical&&deepR.analysis.critical.length>0&&<div style={{padding:"8px 14px",borderBottom:"1px solid "+T.bdL}}>
                  <div style={{fontSize:10,fontWeight:700,color:T.r,marginBottom:4}}>{"🔴 "+t.deepCrit+" ("+deepR.analysis.critical.length+")"}</div>
                  {deepR.analysis.critical.map(function(c,i){return <div key={i} style={{padding:"5px 8px",marginBottom:3,borderRadius:6,background:T.errBg,border:"1px solid "+T.errBd,fontSize:10}}>
                    <div style={{display:"flex",alignItems:"center",gap:4,marginBottom:2}}>
                      <span style={{fontSize:7,fontWeight:800,padding:"0 5px",borderRadius:3,background:T.r,color:"#fff"}}>{c.category}</span>
                      {c.files&&<span style={{fontSize:8,color:T.txD,fontFamily:T.f}}>{c.files.join(" ↔ ")}</span>}
                    </div>
                    <div style={{color:T.r,fontWeight:600}}>{c.msg}</div>
                    {c.fix&&<div style={{marginTop:3,padding:"3px 6px",borderRadius:4,background:T.w,border:"1px solid "+T.errBd,fontFamily:T.f,fontSize:9,color:T.txM}}>{"💡 "+c.fix}</div>}
                  </div>})}
                </div>}
                {deepR.analysis.improvements&&deepR.analysis.improvements.length>0&&<div style={{padding:"8px 14px",borderBottom:"1px solid "+T.bdL}}>
                  <div style={{fontSize:10,fontWeight:700,color:T.y,marginBottom:4}}>{"🟡 "+t.deepImpr+" ("+deepR.analysis.improvements.length+")"}</div>
                  {deepR.analysis.improvements.map(function(im,i){return <div key={i} style={{padding:"4px 8px",marginBottom:2,borderRadius:4,background:T.warnBg,fontSize:10}}>
                    <div style={{display:"flex",alignItems:"center",gap:4,marginBottom:1}}><span style={{fontSize:7,fontWeight:700,padding:"0 4px",borderRadius:3,background:T.y+"20",color:T.y}}>{im.category}</span>{im.files&&<span style={{fontSize:8,color:T.txD,fontFamily:T.f}}>{im.files.join(", ")}</span>}</div>
                    <span style={{color:T.warnTx}}>{im.msg}</span>
                    {im.suggestion&&<div style={{marginTop:2,fontSize:9,color:T.txM,fontFamily:T.f}}>{"💡 "+im.suggestion}</div>}
                  </div>})}
                </div>}
                {deepR.analysis.strengths&&deepR.analysis.strengths.length>0&&<div style={{padding:"8px 14px"}}>
                  <div style={{fontSize:10,fontWeight:700,color:T.g,marginBottom:3}}>{"🟢 "+t.deepStr}</div>
                  {deepR.analysis.strengths.map(function(s,i){return <div key={i} style={{padding:"2px 8px",fontSize:10,color:T.g}}>{"✓ "+s}</div>})}
                </div>}
              </div>:<div style={{padding:12,background:T.errBg,textAlign:"center",fontSize:11,color:T.r}}>{"Error: "+(deepR?deepR.error:"?")}</div>}
            </div>}
            {/* QA REVIEW RESULTS */}
            {aiR&&!aiLd&&<div style={{borderTop:"1px solid "+T.bdL}}>
              {aiR.ok?<div>
                <div style={{padding:"10px 14px",background:aiR.review.score>=80?T.okBg:aiR.review.score>=60?T.warnBg:T.errBg,display:"flex",alignItems:"center",gap:10,borderBottom:"1px solid "+T.bdL}}>
                  <div style={{width:44,height:44,borderRadius:"50%",border:"3px solid "+(aiR.review.score>=80?T.g:aiR.review.score>=60?T.y:T.r),display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:900,color:aiR.review.score>=80?T.g:aiR.review.score>=60?T.y:T.r}}>{aiR.review.score}</div>
                  <div style={{flex:1}}><div style={{fontSize:13,fontWeight:800,color:T.nv}}>{"🤖 "+t.aiRev+" — "+(aiR.review.verdict==="aprobado"?"✅ "+t.ok:aiR.review.verdict==="rechazado"?"❌ "+t.rej:"⚠️ "+t.obs)}</div>{aiR.review.summary&&<div style={{fontSize:10,color:T.txM}}>{aiR.review.summary}</div>}</div>
                </div>
                {aiR.review.scoreBreakdown&&<div style={{padding:"4px 14px",fontSize:9,fontFamily:T.f,color:T.txD,background:T.cBg,borderBottom:"1px solid "+T.bdL}}>{"📐 "+aiR.review.scoreBreakdown}</div>}
                {aiR.review.dimensions&&<div style={{padding:"8px 14px",borderBottom:"1px solid "+T.bdL}}>
                  <div style={{fontSize:9,fontWeight:700,color:T.txD,marginBottom:6}}>{"📊 "+t.dimEval}</div>
                  {(function(){var dn={es:[["functional","Funcional",25],["syntax","Sintaxis",15],["idiomatic","Idiomática",15],["async","Async",10],["security","Seguridad",15],["errors","Errores",8],["contracts","Contratos",7],["docs","Docs",5]],en:[["functional","Functional",25],["syntax","Syntax",15],["idiomatic","Idiomatic",15],["async","Async",10],["security","Security",15],["errors","Errors",8],["contracts","Contracts",7],["docs","Docs",5]],pt:[["functional","Funcional",25],["syntax","Sintaxe",15],["idiomatic","Idiomática",15],["async","Async",10],["security","Segurança",15],["errors","Erros",8],["contracts","Contratos",7],["docs","Docs",5]]};return (dn[uiL]||dn.es).map(function(dim){var val=aiR.review.dimensions[dim[0]];if(val===undefined)return null;var clr=val>=80?T.g:val>=60?T.y:T.r;return <div key={dim[0]} style={{display:"flex",alignItems:"center",gap:6,marginBottom:3}}>
                    <span style={{fontSize:8,fontWeight:700,color:T.txD,width:85,textAlign:"right"}}>{dim[1]+" ("+dim[2]+"%)"}</span>
                    <div style={{flex:1,height:6,borderRadius:3,background:T.bdL,overflow:"hidden"}}><div style={{width:val+"%",height:"100%",borderRadius:3,background:clr}}/></div>
                    <span style={{fontSize:9,fontWeight:800,color:clr,width:24,textAlign:"right"}}>{val}</span>
                  </div>})})()}
                </div>}
                <div style={{padding:8,maxHeight:220,overflowY:"auto"}}>
                  {aiR.review.errors&&aiR.review.errors.length>0&&<div style={{marginBottom:6}}><div style={{fontSize:10,fontWeight:700,color:T.r,marginBottom:3}}>{"🔴 "+t.errs+" ("+aiR.review.errors.length+")"}</div>{aiR.review.errors.map(function(e,i){return <div key={i} style={{padding:"3px 8px",marginBottom:2,borderRadius:4,background:T.errBg,fontSize:10,color:T.r,display:"flex",alignItems:"center",gap:4}}>{e.file&&<span style={{fontSize:7,fontWeight:800,padding:"0 4px",borderRadius:3,background:"#374151",color:"#fff",fontFamily:T.f}}>{e.file}</span>}{e.severity&&<span style={{fontSize:7,fontWeight:800,padding:"0 4px",borderRadius:3,background:e.severity==="critical"?"#dc2626":"#f97316",color:"#fff"}}>{e.severity}</span>}{e.dimension&&<span style={{fontSize:7,fontWeight:700,padding:"0 4px",borderRadius:3,background:T.bdL,color:T.txM}}>{e.dimension}</span>}<span>{(e.line?"Ln "+e.line+": ":"")+e.msg}</span></div>})}</div>}
                  {aiR.review.warnings&&aiR.review.warnings.length>0&&<div style={{marginBottom:6}}><div style={{fontSize:10,fontWeight:700,color:T.y,marginBottom:3}}>{"🟡 "+t.warns+" ("+aiR.review.warnings.length+")"}</div>{aiR.review.warnings.map(function(w,i){return <div key={i} style={{padding:"3px 8px",marginBottom:2,borderRadius:4,background:T.warnBg,fontSize:10,color:T.warnTx,display:"flex",alignItems:"center",gap:4}}>{w.file&&<span style={{fontSize:7,fontWeight:800,padding:"0 4px",borderRadius:3,background:"#374151",color:"#fff",fontFamily:T.f}}>{w.file}</span>}{w.dimension&&<span style={{fontSize:7,fontWeight:700,padding:"0 4px",borderRadius:3,background:T.bdL,color:T.txM}}>{w.dimension}</span>}<span>{(w.line?"Ln "+w.line+": ":"")+w.msg}</span></div>})}</div>}
                  {aiR.review.good&&aiR.review.good.length>0&&<div><div style={{fontSize:10,fontWeight:700,color:T.g,marginBottom:3}}>{"🟢 "+t.good}</div>{aiR.review.good.map(function(g,i){return <div key={i} style={{padding:"2px 8px",fontSize:10,color:T.g}}>{"✓ "+g}</div>})}</div>}
                </div>
              </div>:<div style={{padding:12,background:T.errBg,textAlign:"center",fontSize:11,color:T.r}}>{"Error: "+(aiR?aiR.error:"?")}</div>}
            </div>}
            {/* GENERATE FIX FOR ENTIRE PROJECT */}
            {(function(){var ic=0;if(deepR&&deepR.ok&&deepR.analysis.critical)ic+=deepR.analysis.critical.length;if(deepR&&deepR.ok&&deepR.analysis.improvements)ic+=deepR.analysis.improvements.length;if(aiR&&aiR.ok&&aiR.review.errors)ic+=aiR.review.errors.length;if(aiR&&aiR.ok&&aiR.review.warnings)ic+=aiR.review.warnings.length;if(ic===0)return null;var rev=aiR&&aiR.ok?aiR.review:(deepR&&deepR.ok?{score:deepR.analysis.score,errors:(deepR.analysis.critical||[]).map(function(c){return{file:(c.files||[])[0]||"?",msg:c.msg}}),warnings:(deepR.analysis.improvements||[]).map(function(im){return{file:(im.files||[])[0]||"?",msg:im.msg}})}:null);if(!rev)return null;
              return <div style={{padding:"10px 14px",borderTop:"2px solid #7c3aed",background:"linear-gradient(135deg,#faf5ff,#ede9fe)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}><div style={{width:32,height:32,borderRadius:8,background:"linear-gradient(135deg,#7c3aed,#4f46e5)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,color:"#fff"}}>{"🛠️"}</div><div><div style={{fontSize:11,fontWeight:800,color:"#4c1d95"}}>{ic+" "+t.issuesFound}</div><div style={{fontSize:9,color:T.txM}}>{t.genSolution}</div></div></div>
                <button disabled={fixLd} onClick={async function(){setFixLd(true);setFixR(null);setFixTab("plan");var rv=await doFixPlan(files,res,rev,sL,sV,tL,tV,mod,uiL);setFixR(rv);setFixLd(false)}} style={{padding:"8px 18px",borderRadius:10,border:"none",cursor:fixLd?"wait":"pointer",fontSize:11,fontWeight:800,fontFamily:T.ui,background:"linear-gradient(135deg,#7c3aed,#4f46e5)",color:"#fff",opacity:fixLd?.6:1,display:"flex",alignItems:"center",gap:6}}>{fixLd?<span>{"⏳ "+t.fixing}</span>:<span>{"🛠️ "+t.fixBtn}</span>}</button>
              </div>})()}
            {/* Empty state */}
            {!deepR&&!aiR&&!deepLd&&!aiLd&&<div style={{padding:16,textAlign:"center"}}><div style={{fontSize:24,marginBottom:4}}>{"🔬"}</div><div style={{fontSize:11,fontWeight:700,color:T.nv,marginBottom:3}}>{t.validate}</div><div style={{fontSize:9,color:T.txM,maxWidth:400,margin:"0 auto",lineHeight:1.5}}>{t.optDesc}</div></div>}
          </div>

          {/* FIX PLAN — project-level */}
          {fixLd&&!fixR&&<div style={Object.assign({},S.card,{border:"2px solid #7c3aed",overflow:"hidden"})}><div style={{padding:20,textAlign:"center",background:"linear-gradient(135deg,#faf5ff,#ede9fe)"}}><div style={{fontSize:28,marginBottom:6}}>{"🛠️"}</div><div style={{fontSize:13,fontWeight:800,color:"#4c1d95"}}>{t.fixing}</div><div style={{marginTop:10,height:3,borderRadius:2,background:T.bdL,overflow:"hidden",maxWidth:200,margin:"0 auto"}}><div style={{width:"50%",height:"100%",background:"#7c3aed",borderRadius:2,animation:"pulse 1.5s infinite"}}></div></div></div></div>}
          {fixR&&!fixLd&&(fixR.ok
            ? <div style={Object.assign({},S.card,{border:"2px solid #7c3aed",overflow:"hidden"})}>
                <div style={{padding:"12px 16px",borderBottom:"1px solid "+T.bdL,background:"linear-gradient(135deg,#faf5ff,#ede9fe)",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}><div style={{width:32,height:32,borderRadius:8,background:"linear-gradient(135deg,#7c3aed,#4f46e5)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,color:"#fff"}}>{"🛠️"}</div><div><div style={{fontSize:13,fontWeight:800,color:"#4c1d95"}}>{t.fixTitle}</div><div style={{fontSize:9,color:T.txM}}>{res.length+" "+t.files}</div></div></div>
                  <div style={{display:"flex",gap:4}}>
                    {fixR.files&&<button onClick={function(){var nr=res.slice();Object.keys(fixR.files).forEach(function(fn){var idx=nr.findIndex(function(r){return r.name===fn});if(idx>=0){nr[idx]=Object.assign({},nr[idx],{migrated:fixR.files[fn],diff:mkDiff(nr[idx].content,fixR.files[fn]),changes:nr[idx].changes.concat(["Fix aplicado"])})}});setRes(nr);setFixR(null);setAiR(null);setDeepR(null)}} style={{padding:"5px 12px",borderRadius:10,border:"none",cursor:"pointer",fontSize:9,fontWeight:800,fontFamily:T.ui,background:"linear-gradient(135deg,"+T.nv+","+T.bl+")",color:"#fff",display:"flex",alignItems:"center",gap:4}}>{"✅ "+t.fixApply}</button>}
                    {fixR.files&&<button onClick={function(){Object.keys(fixR.files).forEach(function(fn){dlF(fixR.files[fn],"migraops_fixed_"+fn)})}} style={Object.assign({},S.btn("g"),{padding:"5px 12px",fontSize:9})}>{"⬇ "+t.dlAll}</button>}
                    <button onClick={function(){setFixR(null)}} style={Object.assign({},S.btn(),{padding:"5px 10px",fontSize:9})}>{"✕"}</button>
                  </div>
                </div>
                <div style={{padding:"6px 16px",borderBottom:"1px solid "+T.bdL,display:"flex",gap:2,background:T.cBg}}>
                  {[{k:"plan",l:"📋 "+t.fixPlan,s:!!fixR.plan},{k:"code",l:"💻 "+t.fixCode,s:!!fixR.files},{k:"check",l:"✅ "+t.fixCheck,s:!!fixR.checklist}].filter(function(tb){return tb.s}).map(function(tb){return <button key={tb.k} onClick={function(){setFixTab(tb.k)}} style={{padding:"5px 12px",borderRadius:6,border:"none",cursor:"pointer",fontSize:9,fontWeight:700,fontFamily:T.ui,background:fixTab===tb.k?"#7c3aed":"transparent",color:fixTab===tb.k?"#fff":T.txD}}>{tb.l}</button>})}
                </div>
                <div style={{padding:12,maxHeight:400,overflowY:"auto"}}>
                  {fixTab==="plan"&&fixR.plan&&<div style={{fontFamily:T.f,fontSize:10,lineHeight:1.7,color:T.tx,whiteSpace:"pre-wrap"}}>{fixR.plan}</div>}
                  {fixTab==="code"&&fixR.files&&<div style={{display:"flex",flexDirection:"column",gap:8}}>{Object.keys(fixR.files).map(function(fn){return <div key={fn}><div style={{fontSize:10,fontWeight:800,color:T.nv,marginBottom:3,fontFamily:T.f}}>{"📄 "+fn}</div><pre style={{fontFamily:T.f,fontSize:10,lineHeight:1.5,color:T.tx,whiteSpace:"pre-wrap",margin:0,padding:10,background:T.cBg,borderRadius:8,border:"1px solid "+T.bdL}}>{fixR.files[fn]}</pre></div>})}</div>}
                  {fixTab==="check"&&fixR.checklist&&<div style={{fontFamily:T.f,fontSize:10,lineHeight:1.7,color:T.tx,whiteSpace:"pre-wrap"}}>{fixR.checklist}</div>}
                </div>
              </div>
            : <div style={Object.assign({},S.card,{padding:12,border:"2px solid #fecaca"})}><div style={{textAlign:"center",fontSize:11,color:T.r}}>{"Error: "+(fixR?fixR.error:"?")}</div></div>)}

          <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"170px 1fr",gap:8}}>
            <div style={S.card}><div style={{padding:"8px 10px",fontSize:9,fontWeight:700,color:T.txD,background:T.blM,borderBottom:"1px solid "+T.bdL}}>{t.filesLbl}</div>
              {res.map(function(x,i){
                // Count issues per file from integration report — check both source and target names
                var fileIssues=intR&&intR.ok&&intR.result.issues?intR.result.issues.filter(function(is){return (is.files||[]).some(function(fn){return fn===x.name||fn===(x.targetName||x.name)||x.name.indexOf(fn)>=0||fn.indexOf(x.name)>=0})}):[];
                var critCount=fileIssues.filter(function(is){return is.severity==="critical"}).length;
                var majCount=fileIssues.filter(function(is){return is.severity==="major"}).length;
                var dotColor=critCount>0?T.r:majCount>0?"#f97316":fileIssues.length>0?T.y:T.g;
                var displayName=x.targetName||x.name;
                return <div key={i} onClick={function(){setActR(i);setTOut(null)}} style={{padding:"6px 10px",cursor:"pointer",borderLeft:"3px solid "+(actR===i?T.bl:"transparent"),background:actR===i?T.blM:"transparent"}}>
                  <div style={{display:"flex",alignItems:"center",gap:4}}>
                    <span style={{width:6,height:6,borderRadius:"50%",background:dotColor,flexShrink:0}}/>
                    <span style={{fontFamily:T.f,fontSize:9,fontWeight:600,flex:1}}>{displayName}</span>
                    {x.isCross&&<span style={{padding:"0 4px",borderRadius:3,fontSize:6,fontWeight:700,background:T.blP,color:T.bl}}>{"→"}</span>}
                    {x.intFixed&&<span style={{padding:"0 4px",borderRadius:4,fontSize:7,fontWeight:700,background:T.okBg,color:T.g}}>{"fixed"}</span>}
                  </div>
                  {x.isCross&&<div style={{fontSize:7,color:T.txD,marginLeft:10,fontFamily:T.f}}>{x.name+" → "+displayName}</div>}
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:8,color:T.txD,marginLeft:10}}>
                    <span>{x.changes.length+" "+t.changes}{fileIssues.length>0?" · "+fileIssues.length+" issues":""}</span>
                    <button onClick={function(e){e.stopPropagation();dlF(x.migrated,dlN(x.name,x.targetName))}} style={{background:"none",border:"none",cursor:"pointer",color:T.bl,fontSize:9,padding:0}}>{"⬇"}</button>
                  </div>
                </div>})}</div>

            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {/* DIFF */}
              <div style={S.card}><div style={S.cH}><div style={{display:"flex",alignItems:"center",gap:4,flexWrap:"wrap"}}>{r.isCross&&<span style={{fontFamily:T.f,fontSize:8,color:T.txD}}>{r.path||r.name}</span>}{r.isCross&&<span style={{color:T.bl,fontSize:8}}>{"→"}</span>}<span style={{fontFamily:T.f,fontSize:10,fontWeight:700,color:T.nv}}>{r.targetName||(r.path||r.name)}</span><span style={{fontSize:8,color:T.g}}>{"+"+ad}</span><span style={{fontSize:8,color:T.r}}>{"-"+rm}</span></div>
                <div style={{display:"flex",gap:4}}><button onClick={function(){if(navigator.clipboard)navigator.clipboard.writeText(r.migrated)}} title="Copy" style={Object.assign({},S.btn(),{padding:"3px 10px",fontSize:9})}>{"📋"}</button><button onClick={function(){dlF(r.migrated,dlN(r.name,r.targetName))}} style={Object.assign({},S.btn("g"),{padding:"3px 10px",fontSize:9})}>{"⬇"}</button>
                  <div style={{display:"flex",background:T.cBg,borderRadius:6,padding:2,border:"1px solid "+T.bdL}}>{["split","unified"].map(function(m){return <button key={m} onClick={function(){setDm(m)}} style={{padding:"2px 8px",borderRadius:4,border:"none",cursor:"pointer",fontSize:8,fontWeight:600,background:dm===m?T.w:"transparent",color:dm===m?T.nv:T.txD}}>{m}</button>})}</div></div></div>
                <div style={{maxHeight:300,overflowY:"auto",overflowX:"auto"}}>
                  {dm==="split"
                    ? <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",minWidth:500}}>{[0,1].map(function(si){return <div key={si} style={si===0?{borderRight:"1px solid "+T.bdL}:{}}>
                        <div style={{padding:"4px 8px",fontSize:7,fontWeight:700,color:si?T.g:T.r,background:si?T.okBg:T.errBg,borderBottom:"1px solid "+T.bdL}}>{si?(r.targetName||t.mig)+" ("+((LANGS[tL]||{}).n||"")+")":t.orig+" ("+(r.name||"")+")"}</div>
                        {d.map(function(x,i){var bg="transparent";if(si===0&&(x.t==="del"||x.t==="mod"))bg=x.t==="del"?T.errBg:T.warnBg;if(si===1&&(x.t==="add"||x.t==="mod"))bg=x.t==="add"?T.okBg:T.warnBg;var txt=si===0?(x.t==="add"?"":x.o):(x.t==="del"?"":x.n);var ln=si===0?sL:tL;return <div key={i} style={{display:"flex",fontSize:9,fontFamily:T.f,background:bg,borderBottom:"1px solid "+T.bdL,minHeight:18}}><span style={{width:28,textAlign:"right",padding:"1px 3px",color:T.txD,fontSize:7,borderRight:"1px solid "+T.bdL}}>{si?(x.nN||""):(x.oN||"")}</span><pre style={{margin:0,padding:"1px 4px",whiteSpace:"pre-wrap",wordBreak:"break-all",flex:1}}><CodeLine text={txt} lang={ln}/></pre></div>})}
                      </div>})}</div>
                    : <div>{d.map(function(x,i){return <div key={i}>
                        {(x.t==="del"||x.t==="mod")&&<div style={{display:"flex",fontSize:9,fontFamily:T.f,background:T.errBg,borderBottom:"1px solid "+T.bdL}}><span style={{width:28,textAlign:"right",padding:"1px 3px",color:T.txD,fontSize:7}}>{"-"+x.oN}</span><pre style={{margin:0,padding:"1px 4px",whiteSpace:"pre-wrap",flex:1,color:T.r}}><CodeLine text={x.o} lang={sL}/></pre></div>}
                        {(x.t==="add"||x.t==="mod")&&<div style={{display:"flex",fontSize:9,fontFamily:T.f,background:T.okBg,borderBottom:"1px solid "+T.bdL}}><span style={{width:28,textAlign:"right",padding:"1px 3px",color:T.txD,fontSize:7}}>{"+"+x.nN}</span><pre style={{margin:0,padding:"1px 4px",whiteSpace:"pre-wrap",flex:1,color:T.g}}><CodeLine text={x.n} lang={tL}/></pre></div>}
                        {x.t==="same"&&<div style={{display:"flex",fontSize:9,fontFamily:T.f,borderBottom:"1px solid "+T.bdL}}><span style={{width:28,textAlign:"right",padding:"1px 3px",color:T.txD,fontSize:7}}>{x.oN}</span><pre style={{margin:0,padding:"1px 4px",whiteSpace:"pre-wrap",flex:1,color:T.txM}}><CodeLine text={x.o} lang={tL}/></pre></div>}
                      </div>})}</div>}
                </div></div>

            </div>
          </div>
        </div>
      })()}


      {/* HISTORY */}
      {vw==="history" && <div style={{display:"flex",flexDirection:"column",gap:12}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
          <h2 style={{fontSize:16,fontWeight:800,color:T.nv}}>{"📜 "+t.history+" ("+hist.length+")"}</h2>
          {hist.length>0&&<div style={{display:"flex",gap:6,alignItems:"center"}}>
            <input value={histSearch} onChange={function(e){onHistSearch(e.target.value)}} placeholder={"🔍 "+t.origin+", "+t.dest+", "+t.model+"..."} aria-label="Search history" style={Object.assign({},S.input,{width:isMobile?180:260,fontSize:11})}/>
          </div>}
        </div>
        {(function(){
          var filtered=hist.filter(function(h){
            if (!histQ) return true;
            var q=histQ.toLowerCase();
            return (h.from+" "+h.to+" "+h.ml+" "+h.date).toLowerCase().indexOf(q)>=0;
          });
          if (hist.length===0) return <div style={Object.assign({},S.card,{padding:30,textAlign:"center"})}><p style={{color:T.txD,fontSize:12}}>{t.noHist}</p></div>;
          if (filtered.length===0) return <div style={Object.assign({},S.card,{padding:20,textAlign:"center"})}><p style={{color:T.txD,fontSize:12}}>{"Sin resultados para \""+histSearch+"\""}</p></div>;
          return filtered.map(function(h){return <div key={h.id} style={Object.assign({},S.card,{animation:"fadeIn .3s ease"})}>
              <div style={{padding:"10px 16px",display:"flex",alignItems:isMobile?"flex-start":"center",justifyContent:"space-between",flexDirection:isMobile?"column":"row",gap:8}}>
                <div>
                  <div style={{fontSize:12,fontWeight:700,color:T.nv}}>{h.from+" → "+h.to}</div>
                  <div style={{fontSize:9,color:T.txD}}>{h.date+" · "+h.fc+" arch. · "+h.ml}</div>
                  {h.audit&&h.audit.finalScore!=null&&<div style={{display:"flex",gap:4,marginTop:3}}>
                    <span style={{padding:"1px 6px",borderRadius:6,fontSize:9,fontWeight:800,background:h.audit.finalScore>=95?T.okBg:h.audit.finalScore>=70?T.warnBg:T.errBg,color:h.audit.finalScore>=95?T.g:h.audit.finalScore>=70?T.y:T.r}}>{h.audit.finalScore+"/100"}</span>
                  </div>}
                </div>
                <div style={{display:"flex",gap:4,alignItems:"center",flexWrap:"wrap"}}>
                  {h.audit&&<span style={{padding:"2px 8px",borderRadius:6,fontSize:9,fontWeight:800,background:T.blP,color:T.bl,fontFamily:T.f}}>{"⏱ "+fmtMs(h.audit.totalDurationMs)}</span>}
                  {h.audit&&<span style={{padding:"2px 8px",borderRadius:6,fontSize:9,fontWeight:700,background:T.cBg,color:T.txM,fontFamily:T.f}}>{h.audit.apiCalls+" API"}</span>}
                  {h.audit&&<button onClick={function(){dlF(JSON.stringify(h.audit,null,2),"migraops_audit_"+h.audit.id+".json")}} style={Object.assign({},S.btn(),{padding:"3px 8px",fontSize:8})}>{"📋 JSON"}</button>}
                  <button onClick={function(){h.results.forEach(function(r,i){setTimeout(function(){dlF(r.migrated,dlN(r.name,r.targetName))},i*300)})}} style={S.btn("g")}>{"⬇"}</button>
                  <button onClick={function(){setRes(h.results);setRsk(h.risks);setActR(0);setShR(false);setIntR(h.integration||null);setAuditTrail(h.audit||null);setAudTab("pipeline");setAudExpand({});setVw("results")}} style={S.btn()}>{t.view+" →"}</button>
                </div>
              </div>
              {/* Inline audit timeline for history */}
              {h.audit&&h.audit.phases&&<div style={{padding:"6px 16px 8px",borderTop:"1px solid "+T.bdL,background:T.cBg}}>
                <div style={{display:"flex",gap:3,alignItems:"center",flexWrap:"wrap"}}>
                  {h.audit.phases.map(function(ph,i){
                    var colors={A:"#6366f1",B:"#1d4ed8",C1:"#059669",C2:"#059669",D1:"#d97706",D2:"#d97706"};
                    var clr=colors[ph.id]||(ph.id.startsWith("C")?T.g:ph.id.startsWith("D")?T.y:T.bl);
                    var pct=h.audit.totalDurationMs>0?Math.max(8,Math.round((ph.durationMs/h.audit.totalDurationMs)*100)):10;
                    return <div key={i} title={ph.name+": "+fmtMs(ph.durationMs)} style={{height:18,borderRadius:3,background:clr,flex:pct,display:"flex",alignItems:"center",justifyContent:"center",minWidth:28}}>
                      <span style={{fontSize:6,fontWeight:800,color:"#fff"}}>{ph.id+" "+fmtMs(ph.durationMs)}</span>
                    </div>
                  })}
                </div>
              </div>}
            </div>});
        })()}
      </div>}

      </main>
      <footer style={{textAlign:"center",padding:"14px 0",fontSize:9,color:T.txD,borderTop:"1px solid "+T.bdL,background:T.hdrBg}}>
        <div>{APP.n+" v"+APP.v+" — "+APP.co+" · "+APP.area}</div>
        <div style={{fontSize:7,marginTop:2,opacity:.6}}>{"⌨️ 1-4: navegar · ↑↓/jk: archivos · D: dark mode · Esc: cerrar"}</div>
      </footer>
    </div>
  );
}

export default function App() {
  return React.createElement(ErrorBoundary, null, React.createElement(AppInner, null));
}
