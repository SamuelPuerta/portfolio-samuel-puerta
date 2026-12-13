/*
 * Todo el contenido del sitio vive aquí. Cada afirmación sobre un proyecto se
 * contrastó con el código y el README del repositorio correspondiente.
 */

export const siteUrl = "https://samuel-puerta.vercel.app";

export const links = {
  github: "https://github.com/SamuelPuerta",
  linkedin: "https://www.linkedin.com/in/samuelpuerta-softwaredev/",
  instagram: "https://www.instagram.com/samuel.puerta",
  email: "puertasamuel04@gmail.com",
};

/* ───────────── Proyectos destacados (con página de detalle) ───────────── */

export type Mode = "Individual" | "En equipo";

export type Project = {
  slug: string;
  name: string;
  short: string;
  tagline: string;
  kind: string;
  mode: Mode;
  modeNote?: string;
  year: string;
  status: string;
  problem: string;
  solution: string[];
  contribution: string[];
  decisions: string[];
  stack: string[];
  evidence: string[];
  improvements: string[];
  repo: string;
  demo?: { href: string; label: string };
  docs?: { href: string; label: string }[];
  demoNote?: string;
  screenshots?: { src: string; alt: string; caption: string; width: number; height: number }[];
  platform?: string;
  image?: { src: string; alt: string; caption: string; width: number; height: number };
};

export const projects: Project[] = [
  {
    slug: "rutaudea",
    name: "RutaUdeA",
    short: "RutaUdeA",
    tagline:
      "App Android para prepararse para el examen de admisión de la Universidad de Antioquia: simulacros, práctica, progreso y banco de preguntas que funciona sin conexión.",
    kind: "Académico · Proyecto Integrador 2 (UdeA)",
    mode: "En equipo",
    modeNote: "Varios autores en el historial; más de dos tercios de los commits son míos (44 de 64)",
    platform: "Android",
    year: "2026",
    status: "MVP del aspirante completo",
    problem:
      "Quien se prepara para el examen de admisión necesita practicar razonamiento lógico y lectura crítica con preguntas parecidas a las reales, saber en qué temas falla y poder hacerlo también sin conexión. RutaUdeA reúne todo eso en una app móvil con su propia analítica de progreso.",
    solution: [
      "App nativa en Kotlin con Jetpack Compose y arquitectura MVVM, con capas separadas de interfaz, dominio y datos.",
      "Banco de 400 preguntas (200 de razonamiento lógico y 200 de lectura crítica, con imágenes y contextos) empaquetado en la app y cargado en Room; la app funciona sin conexión.",
      "Simulacro completo de 80 preguntas (40 y 40), prueba corta de 20 preguntas, práctica filtrada por área, subtema y dificultad, y un módulo de contenido educativo por componente.",
      "Panel de progreso con evolución, acierto por subtema, recomendaciones y historial, además de racha diaria de actividad.",
      "Firebase para autenticación (correo y Google Sign-In) y Firestore para guardar resultados, con estrategia local-first: se guarda primero en el dispositivo y se sincroniza después, con reintentos.",
      "Sincronización del banco en segundo plano con WorkManager: compara versión y hash de un manifiesto, valida el lote descargado y reemplaza Room de forma atómica.",
    ],
    contribution: [
      "Es el repositorio del equipo y la mayor parte de los commits son míos. Entre ellos están la racha diaria, el rediseño del Home, la encuesta de satisfacción, el registro manual con Google Sign-In y onboarding, el reporte de preguntas inconsistentes y la prueba corta «Pruébate».",
      "El resto del código es trabajo de mis compañeros; aquí lo presento como proyecto grupal.",
    ],
    decisions: [
      "Local-first y offline-first: la consulta de preguntas va siempre contra Room; Firebase se usa para cuentas, resultados y sincronización.",
      "Si el lote descargado del banco es inválido, la app conserva la versión anterior; sin manifiesto, usa el banco empaquetado sin mostrar errores.",
      "Semilla del banco versionada: al cambiar el JSONL, las instalaciones existentes se vuelven a sembrar solas.",
      "Las pruebas cortas se guardan en colecciones y tablas propias, para no mezclar sus métricas con las de los simulacros completos.",
      "Las reglas de negocio (selección de preguntas, estratificación por dificultad, analítica y validación del perfil) viven en el dominio como lógica pura y probable.",
    ],
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "MVVM",
      "Room",
      "Firebase Auth",
      "Firestore",
      "WorkManager",
      "Coil",
      "Material 3",
    ],
    evidence: [
      "Pruebas unitarias de mapeadores, carga del banco, servicios de dominio y pantallas.",
      "Diagramas de arquitectura, casos de uso, modelo de datos, navegación, despliegue y secuencia en la carpeta docs.",
      "Reglas de Firestore e índices versionados en el repositorio y un documento de estado del proyecto actualizado.",
    ],
    improvements: [
      "No hay un pipeline de CI en el repositorio: las pruebas y la compilación se ejecutan a mano.",
      "No hay una versión instalable ni una demo pública enlazada.",
    ],
    repo: "https://github.com/maikol0629/rutaUdea",
    screenshots: [
      {
        src: "/projects/rutaudea-home.webp",
        alt: "Pantalla de inicio de RutaUdeA: saludo, racha de estudio de 1 día, tarjeta de simulacro completo de 80 preguntas, acceso a Pruébate y a Práctica.",
        caption: "Inicio: racha, simulacro completo, Pruébate y módulos.",
        width: 600,
        height: 1289,
      },
      {
        src: "/projects/rutaudea-login.webp",
        alt: "Pantalla de inicio de sesión de RutaUdeA con botón de Google, campos de correo y contraseña y opción para crear cuenta.",
        caption: "Inicio de sesión con Google o con correo.",
        width: 600,
        height: 1262,
      },
    ],
    image: {
      src: "/projects/rutaudea-arquitectura.webp",
      alt: "Diagrama de arquitectura de RutaUdeA por capas: interfaz con Compose, ViewModel, dominio, repositorio y fuentes de datos Room, Firestore y Firebase Auth.",
      caption: "Arquitectura por capas de la app (docs/diagramas del repositorio).",
      width: 1100,
      height: 1479,
    },
  },
  {
    slug: "parlache-del-dia",
    name: "Parlache del día",
    short: "Parlache",
    tagline:
      "Juego web diario de palabras colombianas, construido sobre AWS sin servidores y definido con Terraform.",
    kind: "Académico · Proyecto final de Cloud Computing (UdeA)",
    mode: "Individual",
    year: "2026",
    status: "Desplegado en AWS · demo en línea",
    problem:
      "El curso pedía diseñar, desplegar y operar una aplicación completa en la nube. Elegí un juego diario de palabras de cinco letras del habla colombiana (el parlache es el argot de Medellín): un problema pequeño, pero con requisitos reales. Todos los jugadores deben ver la misma palabra cada día, debe haber ranking y rachas sin pedir cuentas, y la respuesta no puede poder leerse desde el navegador.",
    solution: [
      "Frontend estático en HTML, CSS y JavaScript sin build, servido desde un bucket S3 privado detrás de CloudFront. La API vive en el mismo dominio bajo /api.",
      "API Gateway (HTTP API) con límites de tasa por ruta y cinco funciones Lambda en Python 3.12: palabra del día, intento, ranking, selector diario e importador de palabras.",
      "Cinco tablas DynamoDB bajo demanda, con transacciones y TTL. Un EventBridge Scheduler elige la palabra a las 00:00 hora de Colombia y envía los fallos a una cola SQS.",
      "Toda la infraestructura está descrita en Terraform, con un rol IAM por función, y un módulo de observabilidad con alarmas, dashboard y alertas por correo.",
    ],
    contribution: [
      "Es un proyecto individual: el diseño de la arquitectura, el backend, el frontend, la infraestructura como código, las pruebas y la documentación técnica son míos.",
    ],
    decisions: [
      "La palabra del día solo existe en el backend hasta que termina la partida; el navegador pinta los colores con lo que responde el servidor.",
      "Jugadores anónimos con alias generado, sin cuentas ni datos personales.",
      "Funciones Lambda que solo usan la biblioteca estándar y boto3, sin dependencias de terceros.",
      "Política de seguridad de contenido (CSP) estricta y frontend sin librerías de terceros.",
      "Modo de alto contraste y soporte de teclado físico, teclado en pantalla y lectores de pantalla.",
    ],
    stack: [
      "Python 3.12",
      "AWS Lambda",
      "API Gateway",
      "DynamoDB",
      "EventBridge Scheduler",
      "S3 + CloudFront",
      "Terraform",
      "CloudWatch",
      "pytest + moto",
      "k6",
    ],
    evidence: [
      "Pruebas automatizadas del backend (incluido el almacén DynamoDB simulado con moto) y de la lógica del frontend.",
      "Script de carga con k6 (rampa de 20 a 50 usuarios virtuales) incluido en el repositorio.",
      "Documento técnico con las decisiones de diseño, diagrama de arquitectura y estimaciones de costo.",
      "Cinco alarmas de CloudWatch, dashboard y alertas por correo definidos en Terraform.",
    ],
    improvements: [
      "El despliegue se hace con scripts y Terraform manual; falta un pipeline de CI/CD que ejecute las pruebas y aplique los cambios.",
      "El banco inicial tiene 216 palabras (cerca de siete meses de juego diario); el importador permite ampliarlo.",
    ],
    repo: "https://github.com/SamuelPuerta/parlache-del-dia",
    demo: {
      href: "https://d3n55jo239aice.cloudfront.net/",
      label: "Jugar",
    },
    screenshots: [
      {
        src: "/projects/parlache-juego.webp",
        alt: "Parlache del día en el móvil: tablero de seis intentos de cinco letras sobre un paisaje de montañas verdes y teclado en pantalla con la Ñ.",
        caption: "El juego en el móvil: tablero de seis intentos y teclado en pantalla.",
        width: 646,
        height: 1070,
      },
      {
        src: "/projects/parlache-bienvenida.webp",
        alt: "Ventana de bienvenida de Parlache del día con las reglas: ejemplos de letra en su lugar, en otro lugar y ausente, y notas sobre tildes y la Ñ y la palabra nueva cada medianoche.",
        caption: "Instrucciones de bienvenida: cómo funcionan los colores y las reglas.",
        width: 646,
        height: 1070,
      },
    ],
    docs: [
      {
        href: "https://github.com/SamuelPuerta/parlache-del-dia/blob/main/docs/DOCUMENTO_TECNICO.md",
        label: "Documento técnico",
      },
    ],
    image: {
      src: "/projects/parlache-arquitectura.webp",
      alt: "Diagrama de arquitectura de Parlache del día en AWS: CloudFront, S3, API Gateway, funciones Lambda, DynamoDB, EventBridge Scheduler y CloudWatch.",
      caption: "Arquitectura real del proyecto (docs/ del repositorio).",
      width: 1800,
      height: 1108,
    },
  },
  {
    slug: "citasalud",
    name: "CITASalud — Agendamiento",
    short: "CITASalud",
    tagline:
      "Microservicio de agendamiento de citas médicas con arquitectura hexagonal, autenticación JWT y pipeline de calidad.",
    kind: "Académico · CodeFactory (UdeA)",
    mode: "En equipo",
    modeNote: "Varios integrantes en el historial del repositorio",
    year: "2025–2026",
    status: "Finalizado como proyecto académico",
    problem:
      "Un servicio de agendamiento médico debe permitir que los afiliados reserven citas sobre franjas de disponibilidad sin que se crucen. El proyecto cubre el registro y la autenticación de usuarios, la gestión de franjas y la reserva, modificación y cancelación de citas.",
    solution: [
      "Servicio Spring Boot 3 (Java 17) organizado con puertos y adaptadores: dominio y casos de uso separados de la web y la persistencia.",
      "API REST con autenticación JWT y roles de usuario, documentada con OpenAPI/Swagger.",
      "PostgreSQL con migraciones versionadas en Flyway; entorno local con Docker Compose y manifiestos de Kubernetes en el repositorio.",
      "Pipeline en GitHub Actions: pruebas con cobertura JaCoCo, análisis en SonarCloud, construcción del JAR y de la imagen Docker.",
    ],
    contribution: [
      "Según el historial de commits, aporté la base del proyecto y el esquema de datos con Flyway, la contenedorización con Docker, el pipeline de GitHub Actions con SonarCloud, las pruebas unitarias y el despliegue en Render con una base en Supabase.",
      "El resto del código es trabajo del equipo; aquí lo presento como proyecto grupal.",
    ],
    decisions: [
      "Dominio separado de la infraestructura mediante puertos de entrada y salida, lo que permite probar los servicios sin base de datos ni HTTP.",
      "El esquema lo gestionan las migraciones de Flyway y Hibernate solo lo valida, no lo genera.",
      "Análisis de calidad (SonarCloud) y actualización de dependencias integrados al flujo de trabajo del repositorio.",
    ],
    stack: [
      "Java 17",
      "Spring Boot",
      "Spring Security + JWT",
      "Spring Data JPA",
      "PostgreSQL",
      "Flyway",
      "OpenAPI",
      "JUnit 5 + Mockito",
      "JaCoCo",
      "Docker",
      "GitHub Actions",
      "SonarCloud",
    ],
    evidence: [
      "Catorce clases de prueba: servicios, controladores y mapeadores.",
      "Workflow de CI/CD público en el repositorio.",
      "Esquema de base de datos versionado en las migraciones.",
    ],
    improvements: [
      "El alcance implementado es agendamiento, autenticación y disponibilidad; las notificaciones y la mensajería asíncrona quedaron fuera de esta versión.",
      "El README del repositorio describe más integraciones de las que el código implementa; hay que alinearlo con el estado real.",
    ],
    repo: "https://github.com/SamuelPuerta/CITASalud-Agendamiento",
  },
  {
    slug: "cronos",
    name: "Cronos",
    short: "Cronos",
    tagline:
      "Cápsula del tiempo digital serverless: el mensaje se entrega solo si el dueño deja de hacer check-in.",
    kind: "Académico · Laboratorio de Cloud Computing (UdeA)",
    mode: "Individual",
    year: "2026",
    status: "Demo desplegada; sin envío real de correos",
    demoNote:
      "En la demo desplegada, Amazon SES quedó en modo de pruebas (sandbox): los correos de entrega no llegan a los destinatarios. El resto del flujo funciona.",
    problem:
      "Quería resolver un caso donde el sistema debe actuar por ausencia, no por una acción del usuario: un mensaje que llega a su destinatario únicamente si el dueño deja de confirmar actividad dentro de un intervalo (el patrón dead man's switch).",
    solution: [
      "API REST de siete endpoints sobre API Gateway para crear, listar, buscar, consultar, actualizar y eliminar cápsulas, y para registrar el check-in.",
      "Ocho funciones Lambda en Python: siete para la API y una de automatización que se ejecuta cada 15 minutos con EventBridge.",
      "Esa función consulta DynamoDB mediante un índice secundario por estado y fecha de revisión, marca las cápsulas vencidas como entregadas y envía el correo al destinatario con Amazon SES.",
      "Frontend estático alojado en S3 y despliegue completo con Serverless Framework.",
    ],
    contribution: [
      "Proyecto individual: diseño de la tabla y del índice, handlers, validaciones, automatización programada, frontend, pruebas y documentación técnica.",
    ],
    decisions: [
      "La revisión programada consulta un índice secundario por estado y fecha en lugar de recorrer toda la tabla.",
      "Validación de entrada separada en un módulo propio y respuestas HTTP homogéneas.",
      "Si no hay remitente SES configurado, la función registra la notificación en lugar de fallar, lo que facilita probar en local.",
    ],
    stack: [
      "Python",
      "AWS Lambda",
      "API Gateway",
      "DynamoDB",
      "EventBridge",
      "Amazon SES",
      "S3",
      "Serverless Framework",
      "pytest + moto",
    ],
    evidence: [
      "Pruebas de la validación y de los handlers con DynamoDB simulado (moto).",
      "Colección de Postman y documento técnico en el repositorio.",
      "Demo del frontend publicada en S3.",
    ],
    improvements: [
      "La API no autentica a los usuarios ni verifica quién es el dueño de cada cápsula. Agregar un autorizador (por ejemplo Cognito) es el siguiente paso natural.",
      "Amazon SES sigue en modo de pruebas en la demo: para enviar a destinatarios reales hay que pedir la salida del sandbox y verificar el dominio o remitente.",
      "Hay una sola región y una sola tabla; no se contempló recuperación ante desastres.",
    ],
    repo: "https://github.com/SamuelPuerta/cronos",
    demo: {
      href: "https://cronos-frontend.s3.us-east-1.amazonaws.com/index.html",
      label: "Ver demo",
    },
    docs: [
      {
        href: "https://github.com/SamuelPuerta/cronos/blob/main/docs/technical_document.md",
        label: "Documento técnico",
      },
    ],
  },
  {
    slug: "deteccion-fraude",
    name: "Detección de fraude financiero",
    short: "Fraude financiero",
    tagline:
      "Análisis completo en notebooks sobre detección de fraude con machine learning: seis modelos, controles de desbalance, reducción de dimensión y protocolo temporal.",
    kind: "Académico · Proyecto final de Modelos y Simulación II (UdeA)",
    mode: "En equipo",
    modeNote: "Equipo de tres; diez de los 34 commits son míos",
    year: "2026",
    status: "Finalizado; informe y video entregados",
    problem:
      "Predecir si una transacción es fraudulenta es un problema con clases muy desbalanceadas: en el dataset solo 126 de 10.000 transacciones (≈ 1,26 %) son fraude. Con ese desbalance la exactitud no sirve, y el reto es evaluar con rigor qué tan bien se detecta el fraude y cuánto se puede confiar en esa estimación.",
    solution: [
      "Siete notebooks ordenados según la guía del curso: descripción del problema y caracterización, estado del arte (5 artículos), modelos, controles y paradigmas, reducción de dimensión, protocolo temporal, y discusión con modelo final.",
      "Seis modelos supervisados (regresión logística, KNN, Random Forest balanceado, gradient boosting, red neuronal y SVM), contrastados con modelos de una clase (Isolation Forest, LOF, One-Class SVM y Mahalanobis).",
      "Variables de comportamiento por usuario calculadas solo con transacciones previas, para no filtrar información del futuro.",
      "Validación cruzada estratificada repetida y validación anidada, con PR-AUC como métrica principal y precisión y recall al revisar el 1 % y el 2 % de las transacciones con mayor puntaje.",
      "Controles de desbalance (ponderación, submuestreo por árbol y SMOTENC), reducción de dimensión con PCA y UMAP, pruebas de permutación y backtesting mensual.",
    ],
    contribution: [
      "Proyecto en equipo de tres. Según el historial, aparecen a mi nombre la estructura inicial del repositorio y del dataset, el notebook de controles y paradigmas, la maqueta de reducción de dimensión, el protocolo temporal con probabilidades de historial y la limpieza de textos de los notebooks.",
      "El resto del análisis es de mis compañeros; aquí lo presento como trabajo grupal.",
    ],
    decisions: [
      "PR-AUC como métrica principal en lugar de exactitud o ROC-AUC, por el desbalance.",
      "Preprocesamiento dentro de cada partición de validación, para evitar fuga de información.",
      "Intervalos de confianza con la corrección de Nadeau–Bengio y validación anidada, para no sobreestimar el desempeño.",
      "Documentar el techo de desempeño en lugar de forzar un resultado: el análisis explica cómo la estructura de la etiqueta limita lo que cualquier modelo puede lograr con estos datos.",
    ],
    stack: [
      "Python",
      "pandas",
      "scikit-learn",
      "imbalanced-learn",
      "UMAP",
      "statsmodels",
      "Jupyter",
    ],
    evidence: [
      "Siete notebooks ejecutables con resultados guardados y dependencias con versiones exactas en requirements.txt.",
      "Informe final con plantilla IEEE Transactions y figuras generadas por los propios notebooks.",
      "Video de presentación de 10 minutos.",
    ],
    improvements: [
      "Los datos son sintéticos y hay solo 126 fraudes: los intervalos de confianza son amplios y los resultados no se pueden extrapolar a un sistema real.",
      "Es un análisis, no un producto: no hay una API ni un servicio. Desplegar el mejor modelo como microservicio sería el paso siguiente.",
    ],
    repo: "https://github.com/SamuelPuerta/FinancialTransactions-FraudDetection-Model",
    docs: [
      {
        href: "https://github.com/SamuelPuerta/FinancialTransactions-FraudDetection-Model/blob/main/Informe%20Final.pdf",
        label: "Informe final",
      },
      { href: "https://youtu.be/Fqi97Smmof4", label: "Video" },
    ],
    image: {
      src: "/projects/fraude-permutacion.webp",
      alt: "Dos histogramas de pruebas de permutación de la etiqueta: en el primero el valor real de PR-AUC queda muy por encima de la distribución permutada; en el segundo queda dentro de ella.",
      caption: "Pruebas de permutación de la etiqueta (figura generada por los notebooks del proyecto).",
      width: 1800,
      height: 566,
    },
  },
  {
    slug: "programacion-lineal",
    name: "Programación lineal paso a paso",
    short: "Programación lineal",
    tagline:
      "Aplicación web que resuelve problemas de programación lineal con Gran M y simplex revisado, y muestra cada iteración con método gráfico y análisis de sensibilidad.",
    kind: "Académico · Proyecto final de Optimización (UdeA)",
    mode: "En equipo",
    modeNote: "Equipo de tres; 19 de los 43 commits son míos",
    year: "2026",
    status: "Desplegado en Streamlit Cloud",
    problem:
      "El simplex es difícil de aprender en el papel porque el resultado final no muestra cómo se llegó a él. El proyecto pedía una herramienta que, además de resolver, enseñara: qué variable entra, cuál sale, por qué y qué cambia en cada iteración.",
    solution: [
      "Motor de optimización propio en Python con dos métodos: Gran M con tablero y simplex revisado con la matriz B⁻¹. Las librerías como SciPy solo se usan en las pruebas, para comparar resultados.",
      "Todas las cuentas con fracciones exactas y la M tratada como símbolo, de modo que la app muestra 2/5 y no 0,4000001.",
      "Entrada del problema como texto o en una tabla, con validación (hasta 15 variables y 15 restricciones, con ≤, ≥ o =).",
      "Paso a paso con la justificación de cada decisión, método gráfico para dos variables, análisis de sensibilidad (precios sombra, costos reducidos y rangos) y mensajes claros para problemas infactibles, no acotados, con óptimos múltiples o degenerados.",
      "Modo «Pon a prueba» para practicar, comparación entre los dos métodos y exportación del paso a paso a PDF.",
    ],
    contribution: [
      "Según el historial, aparecen a mi nombre el modelo del problema y su validación, el método de la Gran M, la sensibilidad, el método gráfico, la exportación a PDF, la interfaz en Streamlit, la suite de pruebas, la revisión del motor (corrección de óptimos múltiples), el despliegue y el video de demostración.",
      "El resto del trabajo es del equipo.",
    ],
    decisions: [
      "Fracciones exactas y M simbólica en lugar de decimales, para que cada paso se pueda verificar a mano.",
      "Los dos métodos comparten las reglas para elegir la variable que entra y la que sale, y una prueba comprueba que recorren las mismas bases.",
      "Colores de los dos temas definidos como variables, con contraste mínimo de 7:1 en las celdas resaltadas y etiquetas (↓ entra, ← sale) para no depender solo del color.",
      "Resultados guardados en memoria: navegar por las iteraciones no vuelve a resolver el problema.",
    ],
    stack: ["Python", "Streamlit", "Plotly", "pandas", "fpdf2", "SciPy y pytest (pruebas)"],
    evidence: [
      "75 pruebas automáticas: los siete problemas del enunciado, cientos de problemas aleatorios comparados con SciPy, la sensibilidad y los casos especiales.",
      "Manual de usuario en PDF con capturas y video de demostración.",
      "Aplicación desplegada y abierta al público.",
    ],
    improvements: [
      "El límite es de 15 variables y 15 restricciones; con aritmética exacta, los problemas grandes serían lentos.",
      "No hay un pipeline de CI en el repositorio: las pruebas se ejecutan a mano.",
    ],
    repo: "https://github.com/SamuelPuerta/Programacion-Lineal-Optimizacion",
    demo: {
      href: "https://programacion-lineal-optimizacion.streamlit.app/",
      label: "Abrir la app",
    },
    docs: [
      {
        href: "https://github.com/SamuelPuerta/Programacion-Lineal-Optimizacion/blob/main/manual/manual_usuario.pdf",
        label: "Manual de usuario",
      },
      {
        href: "https://drive.google.com/file/d/1OJ7qF6qyzqNoe1jCl3MMPTsf7V7-yneK/view?usp=sharing",
        label: "Video de demostración",
      },
    ],
  },
  {
    slug: "triageflow",
    name: "TriageFlow ML-Engine",
    short: "TriageFlow",
    tagline:
      "Un modelo de clasificación servido como microservicio en un contenedor Docker, con validación de entrada y métricas agregadas.",
    kind: "Académico · Laboratorio 4 de Cloud Computing (UdeA)",
    mode: "Individual",
    year: "2026",
    status: "Finalizado como laboratorio",
    problem:
      "El laboratorio pedía llevar un modelo de aprendizaje automático a un contenedor reproducible. Lo planteé como un caso de urgencias: asignar un nivel de triaje (crítico, urgente o estable) a partir de signos vitales y exponer indicadores de saturación.",
    solution: [
      "Un RandomForest de scikit-learn se entrena con un script offline y se guarda como artefacto; el servicio lo carga una sola vez al arrancar.",
      "API FastAPI con tres rutas: estado del servicio, ingesta de un paciente con inferencia, y un resumen de indicadores del servicio de urgencias.",
      "Validación estricta de los rangos de cada signo vital con Pydantic y respuestas claras cuando el modelo no está disponible.",
      "Imagen Docker multi-stage, con usuario sin privilegios y healthcheck.",
    ],
    contribution: [
      "Proyecto individual: entrenamiento, API, contenedor, pruebas y documentación del laboratorio.",
    ],
    decisions: [
      "Separar el entrenamiento del servicio: el contenedor solo sirve el modelo ya serializado.",
      "Definir el orden de las variables como contrato explícito entre el entrenamiento y la API.",
      "Limitar el tamaño del buffer de eventos en memoria para que el servicio no crezca sin control.",
    ],
    stack: ["Python", "FastAPI", "Pydantic", "scikit-learn", "Docker multi-stage", "pytest"],
    evidence: [
      "Pruebas de los endpoints con el cliente de pruebas de FastAPI.",
      "Documentación OpenAPI generada por el propio servicio y capturas del flujo de build y publicación de la imagen en la carpeta docs.",
    ],
    improvements: [
      "Los datos de entrenamiento son simulados y las etiquetas salen de reglas clínicas simplificadas con ruido: demuestra el despliegue del modelo, no su validez clínica.",
      "Los indicadores se guardan en memoria y se pierden al reiniciar; en un caso real irían a una base de datos.",
    ],
    repo: "https://github.com/SamuelPuerta/triageflow-ml-service",
  },
  {
    slug: "kryptoloto",
    name: "KryptoLoto",
    short: "KryptoLoto",
    tagline:
      "DApp de lotería sobre Ethereum (Sepolia): boletos como NFT, pagos en un token propio y sorteo ejecutado por el administrador.",
    kind: "Académico · Proyecto final del curso de Blockchain (UdeA)",
    mode: "En equipo",
    modeNote: "Dos autores en el historial; la mayoría de los commits son míos",
    year: "2026",
    status: "Funciona en la red de pruebas Sepolia",
    problem:
      "El proyecto del curso pedía un caso de uso completo de contratos inteligentes. Construimos una lotería en la que se compran tokens con ETH de prueba, se usan para adquirir boletos y un sorteo entrega el premio acumulado al titular del boleto ganador.",
    solution: [
      "Tres contratos en Solidity con OpenZeppelin: un token ERC-20, un ERC-721 para los boletos y el contrato de la lotería.",
      "El contrato de la lotería usa Ownable, ReentrancyGuard y Pausable; el sorteo no puede ejecutarse dos veces.",
      "Frontend con Vite y ethers.js que conecta con MetaMask en Sepolia.",
      "Mejoras funcionales documentadas en el repositorio, como pausar y reanudar las ventas.",
    ],
    contribution: [
      "Proyecto en equipo. Según el historial del repositorio, la mayor parte de los commits son míos (contratos, mejoras funcionales, frontend y documentación) y un compañero aportó el resto.",
    ],
    decisions: [
      "Pausar solo la compra de boletos, para que el administrador pueda cerrar la ronda aun con las ventas detenidas.",
      "Un NFT por boleto, de modo que el premio sigue al titular actual del boleto y no al comprador original.",
      "Uso de las implementaciones estándar de OpenZeppelin en lugar de contratos propios para los estándares ERC-20 y ERC-721.",
    ],
    stack: ["Solidity", "OpenZeppelin 5", "Ethereum Sepolia", "Vite", "ethers.js", "MetaMask"],
    evidence: [
      "Código de los tres contratos y documento de mejoras con el razonamiento de cada decisión.",
      "Capturas de despliegue e interacción con los contratos en la carpeta de documentación.",
    ],
    improvements: [
      "El sorteo usa valores del bloque como fuente de azar, que no es segura; el propio código lo marca como solo académico. Una versión real usaría un oráculo como Chainlink VRF.",
      "No hay una suite de pruebas automatizadas de los contratos; la verificación fue manual.",
    ],
    repo: "https://github.com/SamuelPuerta/KryptoLoto-Blockchain",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/* ───────────── Otros proyectos (sin página de detalle) ───────────── */

export type OtherProject = {
  name: string;
  line: string;
  href: string;
  demo?: boolean;
  area: string;
  mode: Mode;
};

export const otherProjects: OtherProject[] = [
  {
    name: "Buscaminas en AWS",
    line: "Juego de buscaminas publicado como sitio estático en un bucket de Amazon S3. No hay repositorio: el código vive directamente en el bucket.",
    href: "https://buscaminas-samuel-puerta-lab2.s3.us-east-2.amazonaws.com/Buscaminas/index.html",
    demo: true,
    area: "Cloud Computing · Laboratorio 2",
    mode: "Individual",
  },
  {
    name: "Modelos de IA para Saber Pro",
    line: "Predicción del rendimiento en las pruebas Saber Pro: limpieza de datos, ingeniería de variables, optimización de hiperparámetros con Optuna y pseudo-etiquetado.",
    href: "https://github.com/SamuelPuerta/ModelosIASaberProColombia",
    area: "Datos y ML",
    mode: "Individual",
  },
  {
    name: "Transcription Service",
    line: "Servicio en FastAPI con consumidores de colas de Azure Service Bus y persistencia en MongoDB. Mi parte fue configurar el análisis con SonarCloud y corregir los issues de calidad que reportó.",
    href: "https://github.com/SamuelPuerta/Transcription-service",
    area: "Backend · Calidad",
    mode: "En equipo",
  },
  {
    name: "Pruebas E2E con Screenplay (Paycore)",
    line: "Suite de automatización con Serenity BDD y Cucumber y el patrón Screenplay sobre una plataforma de pagos. Hay una segunda suite sobre un simulador bancario, hecha con compañeros.",
    href: "https://github.com/SamuelPuerta/PaycoreScreenPlay",
    area: "Calidad y automatización",
    mode: "Individual",
  },
  {
    name: "Servidor web concurrente en C",
    line: "Servidor con sockets que compara experimentalmente las políticas de planificación FIFO y SFF sobre latencia y rendimiento.",
    href: "https://github.com/SamuelPuerta/concurrency-webserver",
    area: "Sistemas operativos",
    mode: "Individual",
  },
  {
    name: "Mecanismos de sincronización",
    line: "Cola segura entre hilos, productor-consumidor y filósofos comensales, implementados en C y Go.",
    href: "https://github.com/SamuelPuerta/Synchronization-Mechanisms-SO",
    area: "Sistemas operativos",
    mode: "Individual",
  },
  {
    name: "Monitor del sistema en Bash",
    line: "Scripts que registran métricas en segundo plano, generan reportes y emiten alertas al superar umbrales.",
    href: "https://github.com/SamuelPuerta/System-Operative-Monitor-Bash",
    area: "Sistemas operativos · Linux",
    mode: "Individual",
  },
];

/* ───────────── Experiencia ───────────── */

export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  detail?: string;
};

export const experience: ExperienceItem[] = [
  {
    role: "Auxiliar de Programación",
    org: "SIU (Sede de Investigación Universitaria) — Universidad de Antioquia",
    period: "jul. 2025 — actualidad",
    detail: "Apoyo al desarrollo de software en el equipo de la Sede de Investigación Universitaria.",
  },
  {
    role: "Técnico de sistemas (independiente)",
    org: "Trabajo por cuenta propia",
    period: "2020 — 2024",
  },
];

export const appliedProject = {
  title: "Módulo de agendamiento médico y asistente por WhatsApp",
  org: "CENTIR del Sur (IPS)",
  period: "Semestre 2026-1 · seis meses",
  tags: ["En producción", "Remunerado"],
  nature:
    "Proyecto académico de seis meses con un cliente real, remunerado, en el que fui parte del equipo de desarrollo. Es un proyecto aparte de CITASalud.",
  summary:
    "Formó parte de la renovación tecnológica de la IPS. El problema se identificó en reuniones con el cliente.",
  points: [
    "Como integrante del equipo de desarrollo, construí el backend del módulo de agendamiento y un panel para que el personal gestione las citas internamente.",
    "Construí con n8n un flujo de asistente virtual por WhatsApp para descongestionar ese canal, con una máquina de estados para la conversación y sesiones en Redis.",
    "El módulo se integró con los módulos de facturación electrónica, historia clínica y admisiones de la IPS.",
    "El producto se llevó a producción, desplegado en los servidores propios (onsite) de la IPS.",
  ],
  stack: [
    "n8n",
    "WhatsApp",
    "Redis",
    "Backend",
    "Panel de administración",
    "Despliegue onsite",
  ],
  note: "El código está en una organización privada de GitHub, por eso no hay repositorio público.",
};

/* ───────────── Formación ───────────── */

export const education: ExperienceItem[] = [
  {
    role: "Ingeniería de Sistemas",
    org: "Universidad de Antioquia",
    period: "2022 — en etapa final",
    detail:
      "Cursos de sistemas operativos, redes y comunicaciones, calidad de software, cloud computing, optimización, blockchain y machine learning.",
  },
  {
    role: "Técnico en Sistemas de Información",
    org: "SENA",
    period: "2020 — 2021",
  },
  {
    role: "Bachiller Técnico en Sistemas",
    org: "I.E. Nueva Generación",
    period: "2016 — 2021",
  },
];

/* ───────────── Habilidades por área, con evidencia ───────────── */

export type Skill = { name: string; usedIn: string[]; note?: string };
export type SkillArea = { area: string; description: string; skills: Skill[] };

export const skillAreas: SkillArea[] = [
  {
    area: "Desarrollo de software",
    description: "Lenguajes con los que he construido proyectos completos.",
    skills: [
      { name: "Java", usedIn: ["CITASalud", "Pruebas Screenplay"] },
      { name: "Kotlin y Jetpack Compose", usedIn: ["RutaUdeA"] },
      { name: "Python", usedIn: ["Parlache", "Cronos", "TriageFlow", "Programación lineal", "Fraude financiero"] },
      { name: "C", usedIn: ["Servidor web concurrente", "Sincronización"], note: "académico" },
      { name: "Go", usedIn: ["Sincronización"], note: "académico, nivel introductorio" },
      { name: "Bash", usedIn: ["Monitor del sistema"] },
    ],
  },
  {
    area: "Backend y APIs",
    description: "Servicios, contratos de API, autenticación y organización del código.",
    skills: [
      { name: "Spring Boot", usedIn: ["CITASalud"] },
      { name: "FastAPI", usedIn: ["TriageFlow", "Transcription Service"] },
      { name: "REST y OpenAPI", usedIn: ["CITASalud", "TriageFlow", "Cronos"] },
      { name: "JWT y roles", usedIn: ["CITASalud"] },
      { name: "Firebase Auth y arquitectura MVVM", usedIn: ["RutaUdeA"] },
      { name: "Arquitectura hexagonal", usedIn: ["CITASalud"] },
    ],
  },
  {
    area: "Bases de datos",
    description: "Modelado y persistencia en motores relacionales y NoSQL.",
    skills: [
      { name: "PostgreSQL y Flyway", usedIn: ["CITASalud"] },
      { name: "DynamoDB", usedIn: ["Parlache", "Cronos"] },
      { name: "MongoDB", usedIn: ["Transcription Service"], note: "uso parcial" },
      { name: "Room (SQLite) y Firestore", usedIn: ["RutaUdeA"] },
      { name: "Redis", usedIn: ["Asistente de WhatsApp (CENTIR)"] },
    ],
  },
  {
    area: "Automatización e integración",
    description: "Conectar servicios y automatizar procesos repetitivos.",
    skills: [
      { name: "n8n y WhatsApp", usedIn: ["Asistente de WhatsApp (CENTIR)"] },
      { name: "EventBridge y SES", usedIn: ["Cronos", "Parlache"] },
      { name: "Colas de mensajes (Azure Service Bus)", usedIn: ["Transcription Service"], note: "uso parcial" },
      { name: "GitHub Actions", usedIn: ["CITASalud", "Transcription Service"] },
    ],
  },
  {
    area: "Datos y machine learning",
    description: "Preparación de datos, modelos supervisados y su despliegue.",
    skills: [
      { name: "pandas y scikit-learn", usedIn: ["Fraude financiero", "Saber Pro", "TriageFlow"] },
      { name: "XGBoost y Optuna", usedIn: ["Saber Pro"] },
      { name: "Validación para clases desbalanceadas", usedIn: ["Fraude financiero"] },
      { name: "Modelo como servicio", usedIn: ["TriageFlow"] },
      { name: "Optimización: Gran M y simplex revisado", usedIn: ["Programación lineal"] },
    ],
  },
  {
    area: "Infraestructura y calidad",
    description: "Despliegue, contenedores, infraestructura como código y pruebas.",
    skills: [
      { name: "AWS serverless", usedIn: ["Parlache", "Cronos"] },
      { name: "Terraform", usedIn: ["Parlache"] },
      { name: "Docker", usedIn: ["CITASalud", "TriageFlow"] },
      { name: "JUnit, Mockito y pytest", usedIn: ["CITASalud", "Cronos", "Parlache"] },
      { name: "Serenity BDD y Cucumber", usedIn: ["Pruebas Screenplay"] },
      { name: "SonarCloud", usedIn: ["CITASalud", "Transcription Service"] },
      { name: "Pruebas de carga con k6", usedIn: ["Parlache"] },
    ],
  },
];
