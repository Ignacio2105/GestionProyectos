let tasks = [];
let taskCounter = 0;
let currentMode = null;
let selectedSector = null;
let currentProjectData = null;
let savedFormData = null;

const sectores = [
    'Machine Learning',
    'Procesamiento del Lenguaje Natural (NLP)',
    'Visión Computacional',
    'Deep Learning',
    'Sistemas Recomendadores',
    'Automatización Robótica de Procesos (RPA)',
    'Análisis Predictivo',
    'Computer Vision Avanzada'
];

const proyectosTemplate = {
    'Machine Learning': {
        nombre: 'Modelo Predictivo de Churn de Clientes',
       
        objetivos: '1. Desarrollar modelo predictivo con accuracy >95%\n2. Identificar patrones de comportamiento de riesgo\n3. Implementar pipeline de datos automático\n4. Reducir tasa de churn en 25%\n5. Generar insights accionables para negocio',
        entregables: '1. Modelo entrenado y validado\n2. API REST para predicciones\n3. Dashboard de monitoreo\n4. Documentación técnica completa\n5. Guía de implementación',
        beneficiarios: 'Departamento comercial y equipo de retención de clientes. Impacto directo en 50,000+ registros de clientes con histórico de transacciones.',
        marcoLegal: 'GDPR Compliance\nISO/IEC 27001 - Seguridad de datos\nEstandares de gobierno de datos corporativo\nPoliticas de privacidad de datos personales',
        presupuesto: '$150,000 USD',
        numerosBeneficiarios: '50000',
        tareas: [
            { nombre: 'Recopilación y Limpieza de Datos', dias: 20 },
            { nombre: 'Análisis Exploratorio de Datos (EDA)', dias: 15 },
            { nombre: 'Ingeniería de Características', dias: 25 },
            { nombre: 'Entrenamiento de Modelos', dias: 30 },
            { nombre: 'Validación y Tuning', dias: 20 },
            { nombre: 'Desarrollo de API', dias: 20 },
            { nombre: 'Pruebas y Documentación', dias: 15 },
            { nombre: 'Deployment a Producción', dias: 10 }
        ]
    },
    'Procesamiento del Lenguaje Natural (NLP)': {
        nombre: 'Chatbot Inteligente de Atención al Cliente',
        descripcion: 'Implementación de un sistema de procesamiento de lenguaje natural para crear un chatbot conversacional. Utiliza transformers pre-entrenados (BERT, GPT), análisis de sentimientos y comprensión semántica para proporcionar respuestas contextuales y mejorar la experiencia del cliente disponible 24/7.',
        objetivos: '1. Implementar chatbot con tasa de resolución >85%\n2. Procesar múltiples idiomas simultáneamente\n3. Análisis de sentimiento en tiempo real\n4. Reducir tiempo de respuesta a <2 segundos\n5. Integrar con sistemas CRM existentes',
        entregables: '1. Modelo NLP entrenado\n2. Chatbot web e integración Slack/Teams\n3. Sistema de análisis de sentimientos\n4. Panel de administración\n5. Dataset de entrenamiento documentado',
        beneficiarios: 'Equipo de atención al cliente procesando 10,000+ consultas mensuales. Mejora en satisfacción de clientes (CSAT) y reducción de costos operacionales.',
        marcoLegal: 'GDPR - Privacidad en procesamiento de texto\nISO 9001 - Calidad de servicio\nEstandares de ética en IA\nLicencias de modelos pre-entrenados (Apache 2.0, MIT)',
        presupuesto: '$200,000 USD',
        numerosBeneficiarios: '10000',
        tareas: [
            { nombre: 'Recopilación de Corpus de Texto', dias: 25 },
            { nombre: 'Pre-procesamiento de Datos NLP', dias: 20 },
            { nombre: 'Selección y Fine-tuning de Modelos', dias: 35 },
            { nombre: 'Entrenamiento de Análisis de Sentimientos', dias: 25 },
            { nombre: 'Desarrollo del Chatbot', dias: 30 },
            { nombre: 'Integración con sistemas CRM', dias: 20 },
            { nombre: 'Testing y Validación', dias: 15 },
            { nombre: 'Deployment y Monitoreo', dias: 10 }
        ]
    },
    'Visión Computacional': {
        nombre: 'Sistema de Detección de Objetos en Tiempo Real',
        descripcion: 'Desarrollo de un sistema de visión computacional para detección y clasificación de objetos en videos y transmisiones en vivo. Implementa arquitecturas YOLO v8 y Faster R-CNN optimizadas para detección en tiempo real con latencia <100ms.',
        objetivos: '1. Lograr mAP >92% en detección\n2. Procesar 30 FPS en GPU estándar\n3. Detectar 50+ clases de objetos\n4. Implementar tracking de objetos\n5. Generar reportes automáticos de detecciones',
        entregables: '1. Modelo entrenado y optimizado\n2. API de inferencia rápida\n3. Aplicación web de visualización\n4. Dataset etiquetado\n5. Documentación de arquitectura',
        beneficiarios: 'Departamentos de seguridad y monitoreo procesando streams de 100+ cámaras. Mejora en detección de anomalías e incidentes de seguridad.',
        marcoLegal: 'Cumplimiento de privacidad en video vigilancia\nISO 27001 para datos de seguridad\nEstandares de seguridad física\nReglamentos de grabación y consentimiento',
        presupuesto: '$250,000 USD',
        numerosBeneficiarios: '500',
        tareas: [
            { nombre: 'Recopilación y Anotación de Imágenes', dias: 40 },
            { nombre: 'Aumento de Datos (Data Augmentation)', dias: 15 },
            { nombre: 'Selección de Arquitectura (YOLO/R-CNN)', dias: 20 },
            { nombre: 'Entrenamiento del Modelo', dias: 45 },
            { nombre: 'Optimización para Inferencia', dias: 25 },
            { nombre: 'Desarrollo de API REST', dias: 20 },
            { nombre: 'Interfaz de Visualización', dias: 20 },
            { nombre: 'Testing en Producción', dias: 15 }
        ]
    },
    'Deep Learning': {
        nombre: 'Red Neuronal Profunda para Análisis de Series Temporales',
        descripcion: 'Construcción de arquitecturas de deep learning (LSTM, Transformer, Temporal CNN) para pronóstico de series temporales en datos financieros y de sensores. El sistema predice valores futuros con desviación media absoluta <2%.',
        objetivos: '1. Crear modelos LSTM y Transformer optimizados\n2. Lograr RMSE <0.02 en pronósticos\n3. Procesar datos de múltiples fuentes\n4. Implementar early warning system\n5. Realizar predicciones a 30 días vista',
        entregables: '1. Modelos LSTM y Transformer entrenados\n2. Sistema de predicción escalable\n3. Pipeline de preprocesamiento automático\n4. Dashboard de pronósticos\n5. Reportes de confianza de predicciones',
        beneficiarios: 'Equipos de finanzas y operaciones utilizando predicciones diarias. Impacto en decisiones de presupuesto y planificación operacional.',
        marcoLegal: 'Cumplimiento SOX para datos financieros\nISO 9001 para precisión de predicciones\nEstandares de auditoría de modelos\nDocumentación de metodología estadística',
        presupuesto: '$180,000 USD',
        numerosBeneficiarios: '1000',
        tareas: [
            { nombre: 'Recopilación de Datos Históricos', dias: 15 },
            { nombre: 'Exploración y Análisis Temporal', dias: 20 },
            { nombre: 'Preparación de Secuencias', dias: 20 },
            { nombre: 'Diseño de Arquitectura LSTM', dias: 25 },
            { nombre: 'Entrenamiento y Validación', dias: 35 },
            { nombre: 'Implementación de Transformer', dias: 30 },
            { nombre: 'Evaluación Comparativa de Modelos', dias: 15 },
            { nombre: 'Deployment en Producción', dias: 10 }
        ]
    },
    'Sistemas Recomendadores': {
        nombre: 'Motor de Recomendación Personalizado',
        descripcion: 'Implementación de un sistema híbrido de recomendación que combina filtrado colaborativo, basado en contenido y factorización de matrices. Proporciona recomendaciones personalizadas en tiempo real aumentando engagement en 40%.',
        objetivos: '1. Lograr precision@10 >75%\n2. Procesar >1M recomendaciones diarias\n3. Latencia <200ms por solicitud\n4. Soporte para cold-start problems\n5. A/B testing de algoritmos',
        entregables: '1. Motor de recomendación completo\n2. API de baja latencia\n3. Dashboard de métricas\n4. Sistema de feedback de usuarios\n5. Análisis de impacto en negocio',
        beneficiarios: 'Plataforma de e-commerce sirviendo 500K usuarios activos mensuales. Aumento en conversión y valor promedio de pedido.',
        marcoLegal: 'GDPR para recomendaciones personalizadas\nConsentimiento implícito de usuarios\nEstandares de transparencia en IA\nAuditabilidad de algoritmos',
        presupuesto: '$220,000 USD',
        numerosBeneficiarios: '500000',
        tareas: [
            { nombre: 'Recopilación de Datos de Interacción', dias: 20 },
            { nombre: 'Análisis de Preferencias de Usuarios', dias: 20 },
            { nombre: 'Implementación de Filtrado Colaborativo', dias: 30 },
            { nombre: 'Desarrollo de Modelo Basado en Contenido', dias: 25 },
            { nombre: 'Factorización de Matrices (SVD)', dias: 25 },
            { nombre: 'Arquitectura Híbrida Integrada', dias: 20 },
            { nombre: 'Testing A/B y Validación', dias: 20 },
            { nombre: 'Deployment Escalable', dias: 15 }
        ]
    },
    'Automatización Robótica de Procesos (RPA)': {
        nombre: 'Automatización de Procesos Administrativos',
        descripcion: 'Implementación de bots RPA para automatizar procesos manuales repetitivos en administración, finanzas y RRHH. Integra OCR para procesamiento de documentos, manejo de excepciones y auditoría completa de transacciones.',
        objetivos: '1. Automatizar 80 procesos administrativos\n2. Reducir tiempo manual en 70%\n3. Eliminar errores en 95%\n4. Procesar 100K documentos/mes\n5. ROI >300% en año 1',
        entregables: '1. Bots RPA desarrollados y testeados\n2. Sistema de monitoreo de procesos\n3. Dashboard de eficiencia\n4. Documentación de flujos\n5. Plan de escalabilidad',
        beneficiarios: 'Departamentos de administración, finanzas y RRHH liberando 500 horas-hombre mensuales. Reducción de costos operacionales significativa.',
        marcoLegal: 'ISO 27001 para seguridad de datos\nCumplimiento de auditoría SOX\nGestión de cambios organizacional\nCapacitación de stakeholders',
        presupuesto: '$130,000 USD',
        numerosBeneficiarios: '1200',
        tareas: [
            { nombre: 'Análisis de Procesos Actuales', dias: 25 },
            { nombre: 'Selección de Procesos para Automatizar', dias: 15 },
            { nombre: 'Desarrollo de OCR para Documentos', dias: 20 },
            { nombre: 'Desarrollo de Bots RPA', dias: 50 },
            { nombre: 'Integración con Sistemas Legacy', dias: 30 },
            { nombre: 'Testing de Casos de Uso', dias: 20 },
            { nombre: 'Implementación de Auditoría', dias: 15 },
            { nombre: 'Despliegue y Capacitación', dias: 10 }
        ]
    },
    'Análisis Predictivo': {
        nombre: 'Plataforma de Análisis Predictivo Empresarial',
        descripcion: 'Desarrollo de una plataforma integral de análisis predictivo que integra múltiples algoritmos estadísticos y ML para forecasting, detección de anomalías y modelado de escenarios en toda la organización.',
        objetivos: '1. Crear 50+ modelos predictivos\n2. Cobertura de 15 áreas de negocio\n3. Precisión >90% en pronósticos\n4. Detección automática de anomalías\n5. Modelado de 100+ escenarios',
        entregables: '1. Plataforma centralizada de predicción\n2. Librerías de modelos reutilizables\n3. Auto-ML para modelado rápido\n4. Portal de visualización executivo\n5. Capacitación para analistas',
        beneficiarios: 'Equipos de business intelligence, finanzas, operaciones y marketing. Soporte a 200+ usuarios en decisiones basadas en datos.',
        marcoLegal: 'Cumplimiento de gobernanza de datos\nISO 9001 para calidad de predicciones\nDocumentación de metodologías\nAuditoría de modelos periódica',
        presupuesto: '$280,000 USD',
        numerosBeneficiarios: '200',
        tareas: [
            { nombre: 'Integración de Fuentes de Datos', dias: 30 },
            { nombre: 'Diseño de Arquitectura de Datos', dias: 25 },
            { nombre: 'Desarrollo de Modelos Predictivos Base', dias: 40 },
            { nombre: 'Implementación de Auto-ML', dias: 35 },
            { nombre: 'Desarrollo de Sistema de Anomalías', dias: 30 },
            { nombre: 'Construcción de Portal Web', dias: 30 },
            { nombre: 'Testing y Validación', dias: 20 },
            { nombre: 'Despliegue en Producción', dias: 15 }
        ]
    },
    'Computer Vision Avanzada': {
        nombre: 'Sistema de Reconocimiento Facial Biométrico',
        descripcion: 'Implementación de sistema de reconocimiento facial de alta precisión para control de acceso y autenticación. Utiliza redes faciales profundas (FaceNet, VGGFace2), detección de presentación y operación en múltiples condiciones de iluminación.',
        objetivos: '1. Lograr verificación con EER <1%\n2. Identificación en base de 100K+ rostros\n3. Operación con máscaras faciales\n4. Latencia <500ms por verificación\n5. Cumplimiento total de estándares biométricos',
        entregables: '1. Modelo de reconocimiento facial entrenado\n2. Sistema de liveness detection\n3. API de verificación e identificación\n4. Aplicación de control de acceso\n5. Base de datos biométrica segura',
        beneficiarios: 'Departamento de seguridad física controlando acceso a 50 ubicaciones. Mejora en seguridad e integración con sistemas existentes.',
        marcoLegal: 'GDPR y regulaciones biométricas\nBIPOC (ley de privacidad biométrica)\nEstandares de precisión ISO\nConsentimiento informado de usuarios',
        presupuesto: '$320,000 USD',
        numerosBeneficiarios: '5000',
        tareas: [
            { nombre: 'Recopilación y Anotación de Rostros', dias: 35 },
            { nombre: 'Preparación de Dataset Balanceado', dias: 20 },
            { nombre: 'Implementación de Detector de Rostros', dias: 20 },
            { nombre: 'Entrenamiento de Modelo de Reconocimiento', dias: 40 },
            { nombre: 'Desarrollo de Anti-spoofing', dias: 25 },
            { nombre: 'Integración con Sistemas de Acceso', dias: 20 },
            { nombre: 'Pruebas de Seguridad y Privacidad', dias: 20 },
            { nombre: 'Despliegue en Infraestructura', dias: 15 }
        ]
    }
};

function initializeSectors() {
    const grid = document.getElementById('sectorGrid');
    sectores.forEach(sector => {
        const option = document.createElement('div');
        option.className = 'sector-option';
        option.textContent = sector;
        option.onclick = () => selectSector(sector);
        grid.appendChild(option);
    });
}

function selectSector(sector) {
    selectedSector = sector;
    document.querySelectorAll('.sector-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    event.target.classList.add('selected');

    const template = proyectosTemplate[sector];
    if (template) {
        showPreview(template);
    }
}

function showPreview(template) {
    const previewContainer = document.getElementById('previewContainer');
    const previewData = document.getElementById('previewData');

    const totalDias = template.tareas.reduce((sum, t) => sum + t.dias, 0);

    previewData.innerHTML = `
        <div class="preview-row">
            <div class="preview-label">Nombre del Proyecto:</div>
            <div class="preview-value">${template.nombre}</div>
        </div>
        <div class="preview-row">
            <div class="preview-label">Área de IA:</div>
            <div class="preview-value">${selectedSector}</div>
        </div>
        <div class="preview-row">
            <div class="preview-label">Descripción:</div>
            <div class="preview-value">${template.descripcion}</div>
        </div>
        <div class="preview-row">
            <div class="preview-label">Presupuesto:</div>
            <div class="preview-value" style="font-weight: bold; color: #c31432;">${template.presupuesto}</div>
        </div>
        <div class="preview-row">
            <div class="preview-label">Beneficiarios:</div>
            <div class="preview-value">${template.numerosBeneficiarios} personas/usuarios</div>
        </div>
        <div class="preview-row">
            <div class="preview-label">Duración Total:</div>
            <div class="preview-value">${totalDias} días</div>
        </div>
        <div class="preview-row">
            <div class="preview-label">Total de Fases:</div>
            <div class="preview-value">${template.tareas.length} fases planificadas</div>
        </div>
    `;

    previewContainer.classList.remove('hidden');
    previewContainer.scrollIntoView({ behavior: 'smooth' });
}

function showDetailedPreview() {
    const template = proyectosTemplate[selectedSector];
    if (!template) return;

    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.95);
        z-index: 9999;
        overflow-y: auto;
        padding: 20px;
        animation: fadeIn 0.3s ease;
    `;

    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(startDate.getDate() + 30);
    let totalDias = template.tareas.reduce((sum, t) => sum + t.dias, 0);
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + totalDias);

    const codigoProyecto = `IA-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
    const responsable = generarNombreDataScientist();
    const empresa = generarEmpresaTech();

    const parcialDate = new Date(startDate);
    parcialDate.setDate(parcialDate.getDate() + Math.floor(totalDias / 2));

    modal.innerHTML = `
        <div style="max-width: 950px; margin: 0 auto; background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%); border-radius: 12px; padding: 50px; position: relative; box-shadow: 0 20px 60px rgba(195, 20, 50, 0.25); font-family: 'Segoe UI', Arial, sans-serif;">
            <button onclick="this.parentElement.parentElement.remove()" style="position: absolute; top: 20px; right: 20px; background: linear-gradient(135deg, #c31432, #8a0f2a); color: white; border: none; width: 45px; height: 45px; border-radius: 50%; cursor: pointer; font-size: 24px; box-shadow: 0 6px 18px rgba(195, 20, 50, 0.3); transition: all 0.3s ease;">✕</button>

            <div style="border-left: 5px solid #c31432; padding-left: 20px; margin-bottom: 30px;">
                <h1 style="color: #c31432; text-align: left; margin: 0 0 8px 0; font-size: 2.2em; font-weight: 800;">📋 Acta de Constitución del Proyecto</h1>
                <div style="height: 3px; width: 80px; background: linear-gradient(90deg, #c31432, #240b36); border-radius: 3px;"></div>
            </div>

            <div style="background: linear-gradient(135deg, rgba(195, 20, 50, 0.08) 0%, rgba(36, 11, 54, 0.04) 100%); padding: 25px; border-radius: 10px; margin-bottom: 30px; border: 1px solid rgba(195, 20, 50, 0.15);">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                    <div>
                        <p style="margin: 8px 0; color: #666; font-size: 0.9em;">
                            <strong style="color: #c31432;">🎯 Proyecto:</strong> <span style="color: #333; font-weight: 600;">${template.nombre}</span>
                        </p>
                    </div>
                    <div>
                        <p style="margin: 8px 0; color: #666; font-size: 0.9em;">
                            <strong style="color: #c31432;">📌 Código:</strong> <span style="color: #333; font-weight: 600; letter-spacing: 1px;">${codigoProyecto}</span>
                        </p>
                    </div>
                    <div>
                        <p style="margin: 8px 0; color: #666; font-size: 0.9em;">
                            <strong style="color: #c31432;">🏢 Dependencia:</strong> <span style="color: #333; font-weight: 600;">${empresa}</span>
                        </p>
                    </div>
                    <div>
                        <p style="margin: 8px 0; color: #666; font-size: 0.9em;">
                            <strong style="color: #c31432;">📅 Fecha de Emisión:</strong> <span style="color: #333; font-weight: 600;">${formatDate(new Date())}</span>
                        </p>
                    </div>
                </div>
            </div>

            <div style="background: linear-gradient(135deg, rgba(36, 11, 54, 0.08) 0%, rgba(64, 21, 87, 0.04) 100%); padding: 0; border-radius: 10px; overflow: hidden; border: 1px solid rgba(36, 11, 54, 0.15);">
                <div style="background: linear-gradient(135deg, #240b36, #402157); padding: 20px 25px; color: white;">
                    <h3 style="margin: 0; font-size: 1.3em; font-weight: 700;">📊 Información General del Proyecto</h3>
                </div>
                <ol style="margin: 0; padding: 25px; list-style: none; counter-reset: custom-counter;">
                    <li style="margin: 18px 0; padding: 15px; background: rgba(255,255,255,0.5); border-left: 4px solid #c31432; border-radius: 6px; counter-increment: custom-counter;">
                        <span style="display: inline-block; background: #c31432; color: white; width: 30px; height: 30px; border-radius: 50%; text-align: center; line-height: 30px; font-weight: 700; margin-right: 12px;">1</span>
                        <strong style="color: #240b36;">Responsable del Proyecto:</strong> <span style="color: #333;">${responsable}</span>
                    </li>
                    <li style="margin: 18px 0; padding: 15px; background: rgba(255,255,255,0.5); border-left: 4px solid #c31432; border-radius: 6px;">
                        <span style="display: inline-block; background: #c31432; color: white; width: 30px; height: 30px; border-radius: 50%; text-align: center; line-height: 30px; font-weight: 700; margin-right: 12px;">2</span>
                        <strong style="color: #240b36;">Objetivo General:</strong> <span style="color: #555; display: block; margin-top: 8px; line-height: 1.5;">${template.objetivos || template.descripcion}</span>
                    </li>
                    <li style="margin: 18px 0; padding: 15px; background: rgba(255,255,255,0.5); border-left: 4px solid #c31432; border-radius: 6px;">
                        <span style="display: inline-block; background: #c31432; color: white; width: 30px; height: 30px; border-radius: 50%; text-align: center; line-height: 30px; font-weight: 700; margin-right: 12px;">3</span>
                        <strong style="color: #240b36;">Valor/Presupuesto:</strong> <span style="color: #c31432; font-weight: 700; font-size: 1.1em;">${template.presupuesto}</span>
                    </li>
                    <li style="margin: 18px 0; padding: 15px; background: rgba(255,255,255,0.5); border-left: 4px solid #c31432; border-radius: 6px;">
                        <span style="display: inline-block; background: #c31432; color: white; width: 30px; height: 30px; border-radius: 50%; text-align: center; line-height: 30px; font-weight: 700; margin-right: 12px;">4</span>
                        <strong style="color: #240b36;">Unidad Ejecutora:</strong> <span style="color: #333;">${empresa}</span>
                    </li>
                    <li style="margin: 18px 0; padding: 15px; background: rgba(255,255,255,0.5); border-left: 4px solid #c31432; border-radius: 6px;">
                        <span style="display: inline-block; background: #c31432; color: white; width: 30px; height: 30px; border-radius: 50%; text-align: center; line-height: 30px; font-weight: 700; margin-right: 12px;">5</span>
                        <strong style="color: #240b36;">Duración Total del Proyecto:</strong> <span style="color: #333; font-weight: 600;">${totalDias} días</span>
                    </li>
                    <li style="margin: 18px 0; padding: 15px; background: rgba(255,255,255,0.5); border-left: 4px solid #c31432; border-radius: 6px;">
                        <span style="display: inline-block; background: #c31432; color: white; width: 30px; height: 30px; border-radius: 50%; text-align: center; line-height: 30px; font-weight: 700; margin-right: 12px;">6</span>
                        <strong style="color: #240b36;">📅 Fecha de Inicio:</strong> <span style="color: #333; font-weight: 600;">${formatDate(startDate)}</span>
                    </li>
                    <li style="margin: 18px 0; padding: 15px; background: linear-gradient(135deg, rgba(240, 147, 251, 0.1), rgba(245, 87, 108, 0.1)); border-left: 4px solid #f093fb; border-radius: 6px;">
                        <span style="display: inline-block; background: #f093fb; color: white; width: 30px; height: 30px; border-radius: 50%; text-align: center; line-height: 30px; font-weight: 700; margin-right: 12px;">7</span>
                        <strong style="color: #d946ab;">📊 FECHA ENTREGA INFORME PARCIAL:</strong> <span style="color: #333; font-weight: 600;">${formatDate(parcialDate)}</span>
                    </li>
                    <li style="margin: 18px 0; padding: 15px; background: linear-gradient(135deg, rgba(79, 172, 254, 0.1), rgba(0, 242, 254, 0.1)); border-left: 4px solid #4facfe; border-radius: 6px;">
                        <span style="display: inline-block; background: #4facfe; color: white; width: 30px; height: 30px; border-radius: 50%; text-align: center; line-height: 30px; font-weight: 700; margin-right: 12px;">8</span>
                        <strong style="color: #0284c7;">🏁 FECHA DE TERMINACIÓN:</strong> <span style="color: #333; font-weight: 600;">${formatDate(endDate)}</span>
                    </li>
                    <li style="margin: 25px 0; padding: 20px; background: linear-gradient(135deg, rgba(195, 20, 50, 0.15), rgba(36, 11, 54, 0.1)); border: 2px solid #c31432; border-radius: 8px;">
                        <span style="display: inline-block; background: #c31432; color: white; width: 30px; height: 30px; border-radius: 50%; text-align: center; line-height: 30px; font-weight: 700; margin-right: 12px;">9</span>
                        <strong style="color: #240b36; font-size: 1.05em;">✍️ Firma del Responsable:</strong>
                        <div style="margin-top: 35px; width: 380px; display: flex; flex-direction: column; gap: 8px;">
                            <div style="border-bottom: 2px solid #240b36; height: 50px;"></div>
                            <div style="font-weight: 700; color: #240b36; font-size: 0.95em;">${responsable}</div>
                            <div style="font-size: 0.85em; color: #666;">Responsable del Proyecto</div>
                        </div>
                    </li>
                </ol>
            </div>

            <div style="margin-top: 30px; padding: 20px; background: rgba(195, 20, 50, 0.08); border-radius: 8px; border-left: 4px solid #c31432;">
                <p style="margin: 0; color: #555; font-size: 0.9em; line-height: 1.6;">
                    <strong style="color: #c31432;">📌 Nota Importante:</strong> Este documento constituye el <strong>Acta Oficial de Constitución del Proyecto</strong> y debe ser archivado según los procedimientos y políticas internas de la organización. Cualquier cambio debe ser documentado mediante acta de modificación.
                </p>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
}

function confirmAndGenerate() {
    if (!selectedSector) {
        alert('Por favor selecciona un área de IA');
        return;
    }

    const template = proyectosTemplate[selectedSector];
    if (!template) return;

    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'loading';
    loadingDiv.textContent = 'Generando proyecto IA completo';
    document.getElementById('previewContainer').appendChild(loadingDiv);

    setTimeout(() => {
        const today = new Date();
        const startDate = new Date(today);
        startDate.setDate(startDate.getDate() + 30);

        let totalDias = template.tareas.reduce((sum, t) => sum + t.dias, 0);
        const endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + totalDias);

        document.getElementById('projectName').value = template.nombre;
        document.getElementById('projectCode').value = `IA-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
        document.getElementById('executingUnit').value = generarEmpresaTech();
        document.getElementById('sector').value = selectedSector;
        document.getElementById('startDate').value = formatDateInput(startDate);
        document.getElementById('endDate').value = formatDateInput(endDate);
        document.getElementById('sponsor').value = generarNombreDataScientist();
        document.getElementById('projectManager').value = generarNombreDataScientist();
        document.getElementById('description').value = template.descripcion;
        document.getElementById('objectives').value = template.objetivos;
        document.getElementById('legalFramework').value = template.marcoLegal;
        document.getElementById('deliverables').value = template.entregables;
        document.getElementById('beneficiaries').value = template.beneficiarios;
        document.getElementById('budget').value = template.presupuesto;
        document.getElementById('funding').value = 'Cloud (AWS/Azure/GCP)';
        document.getElementById('region').value = generarTipoImplementacion();
        document.getElementById('stakeholders').value = generarStakeholdersIA(selectedSector);

        document.getElementById('tasksContainer').innerHTML = '';
        tasks = [];
        taskCounter = 0;

        let currentDate = new Date(startDate);
        template.tareas.forEach(tarea => {
            const taskStartDate = new Date(currentDate);
            const taskEndDate = new Date(currentDate);
            taskEndDate.setDate(taskEndDate.getDate() + tarea.dias);

            addTaskWithData(tarea.nombre, formatDateInput(taskStartDate), formatDateInput(taskEndDate));

            currentDate = new Date(taskEndDate);
            currentDate.setDate(currentDate.getDate() + 1);
        });

        currentProjectData = {
            ...template,
            sector: selectedSector
        };

        loadingDiv.remove();
        generateCharter();
    }, 1500);
}

function selectMode(mode) {
    currentMode = mode;
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    if (mode === 'auto') {
        document.getElementById('sectorCard').classList.remove('hidden');
        document.getElementById('formCard').classList.add('hidden');
        document.getElementById('resultsCard').classList.add('hidden');
    } else {
        document.getElementById('sectorCard').classList.add('hidden');
        document.getElementById('formCard').classList.remove('hidden');
        document.getElementById('resultsCard').classList.add('hidden');
        document.getElementById('sector').readOnly = false;
        addTask();
    }
}

function saveFormData() {
    savedFormData = {
        projectName: document.getElementById('projectName').value,
        projectCode: document.getElementById('projectCode').value,
        executingUnit: document.getElementById('executingUnit').value,
        sector: document.getElementById('sector').value,
        startDate: document.getElementById('startDate').value,
        endDate: document.getElementById('endDate').value,
        sponsor: document.getElementById('sponsor').value,
        projectManager: document.getElementById('projectManager').value,
        description: document.getElementById('description').value,
        objectives: document.getElementById('objectives').value,
        legalFramework: document.getElementById('legalFramework').value,
        deliverables: document.getElementById('deliverables').value,
        beneficiaries: document.getElementById('beneficiaries').value,
        budget: document.getElementById('budget').value,
        funding: document.getElementById('funding').value,
        region: document.getElementById('region').value,
        stakeholders: document.getElementById('stakeholders').value,
        tasks: [...tasks]
    };
}

function restoreFormData() {
    if (!savedFormData) return;

    document.getElementById('projectName').value = savedFormData.projectName;
    document.getElementById('projectCode').value = savedFormData.projectCode;
    document.getElementById('executingUnit').value = savedFormData.executingUnit;
    document.getElementById('sector').value = savedFormData.sector;
    document.getElementById('startDate').value = savedFormData.startDate;
    document.getElementById('endDate').value = savedFormData.endDate;
    document.getElementById('sponsor').value = savedFormData.sponsor;
    document.getElementById('projectManager').value = savedFormData.projectManager;
    document.getElementById('description').value = savedFormData.description;
    document.getElementById('objectives').value = savedFormData.objectives;
    document.getElementById('legalFramework').value = savedFormData.legalFramework;
    document.getElementById('deliverables').value = savedFormData.deliverables;
    document.getElementById('beneficiaries').value = savedFormData.beneficiaries;
    document.getElementById('budget').value = savedFormData.budget;
    document.getElementById('funding').value = savedFormData.funding;
    document.getElementById('region').value = savedFormData.region;
    document.getElementById('stakeholders').value = savedFormData.stakeholders;

    document.getElementById('tasksContainer').innerHTML = '';
    tasks = [];
    taskCounter = 0;

    savedFormData.tasks.forEach(task => {
        addTaskWithData(task.name, task.start, task.end);
    });
}

function generarNombreDataScientist() {
    const nombres = ['Carlos', 'María', 'José', 'Ana', 'Luis', 'Patricia', 'Jorge', 'Rosa', 'David', 'Sandra'];
    const apellidos = ['García', 'Rodríguez', 'López', 'Martínez', 'Pérez', 'Gonzales', 'Sánchez', 'Torres', 'Ramírez', 'Flores'];
    return `${nombres[Math.floor(Math.random() * nombres.length)]} ${apellidos[Math.floor(Math.random() * apellidos.length)]}`;
}

function generarEmpresaTech() {
    const empresas = ['TechAI Solutions', 'DataVision Corp', 'Neural Innovations', 'ML Systems Inc', 'AI Ventures Ltd', 'Smart Data Labs', 'Quantum AI Group', 'DeepLearning Co'];
    return empresas[Math.floor(Math.random() * empresas.length)];
}

function generarTipoImplementacion() {
    const tipos = ['On-Premise', 'Cloud Híbrido', 'SaaS Platform', 'Edge Computing', 'Multi-Cloud'];
    return tipos[Math.floor(Math.random() * tipos.length)];
}

function generarStakeholdersIA(sector) {
    const base = `Data Scientists, ML Engineers, Data Engineers, Product Managers, `;
    const adicionales = {
        'Machine Learning': 'Analytics Team, Business Analysts, Domain Experts',
        'Procesamiento del Lenguaje Natural (NLP)': 'Linguists, Content Team, Customer Support, Translation Services',
        'Visión Computacional': 'Image Specialists, Security Team, Operations, Quality Assurance',
        'Deep Learning': 'Research Team, GPU Infrastructure, Computational Specialists',
        'Sistemas Recomendadores': 'Product Team, User Experience, Business Intelligence, Data Analysts',
        'Automatización Robótica de Procesos (RPA)': 'Process Owners, IT Operations, Finance, HR, Compliance',
        'Análisis Predictivo': 'Statisticians, Business Intelligence, Finance, Operations Managers',
        'Computer Vision Avanzada': 'Security Team, Image Recognition Specialists, Infrastructure, Compliance'
    };
    return base + (adicionales[sector] || 'IT Team, Business Stakeholders');
}

function formatDateInput(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function addTaskWithData(name, start, end) {
    taskCounter++;
    const taskId = `task-${taskCounter}`;

    const taskHTML = `
        <div class="task-item" id="${taskId}">
            <div class="task-inputs">
                <div class="form-group">
                    <input type="text" value="${name}" data-task="${taskId}" data-field="name" style="border: none; background: transparent; font-weight: 600;">
                </div>
                <div class="form-group">
                    <input type="date" value="${start}" data-task="${taskId}" data-field="start" style="border: none; background: transparent;">
                </div>
                <div class="form-group">
                    <input type="date" value="${end}" data-task="${taskId}" data-field="end" style="border: none; background: transparent;">
                </div>
                <div class="form-group">
                    <input type="number" data-task="${taskId}" data-field="duration" readonly style="border: none; background: transparent;">
                </div>
                <button class="btn btn-danger" onclick="removeTask('${taskId}')">✕</button>
            </div>
        </div>
    `;

    document.getElementById('tasksContainer').insertAdjacentHTML('beforeend', taskHTML);

    const taskDiv = document.getElementById(taskId);
    const startInput = taskDiv.querySelector('[data-field="start"]');
    const endInput = taskDiv.querySelector('[data-field="end"]');
    const durationInput = taskDiv.querySelector('[data-field="duration"]');

    calculateDuration(startInput, endInput, durationInput);

    startInput.addEventListener('change', () => calculateDuration(startInput, endInput, durationInput));
    endInput.addEventListener('change', () => calculateDuration(startInput, endInput, durationInput));

    updateProgress();
}

function addTask() {
    taskCounter++;
    const taskId = `task-${taskCounter}`;

    const taskHTML = `
        <div class="task-item" id="${taskId}">
            <div class="task-inputs">
                <div class="form-group">
                    <label>Fase/Actividad</label>
                    <input type="text" placeholder="Ej: Recopilación de datos, Entrenamiento de modelo..." data-task="${taskId}" data-field="name">
                </div>
                <div class="form-group">
                    <label>Inicio</label>
                    <input type="date" data-task="${taskId}" data-field="start">
                </div>
                <div class="form-group">
                    <label>Fin</label>
                    <input type="date" data-task="${taskId}" data-field="end">
                </div>
                <div class="form-group">
                    <label>Días</label>
                    <input type="number" placeholder="0" data-task="${taskId}" data-field="duration" readonly>
                </div>
                <button class="btn btn-danger" onclick="removeTask('${taskId}')">✕</button>
            </div>
        </div>
    `;

    document.getElementById('tasksContainer').insertAdjacentHTML('beforeend', taskHTML);

    const taskDiv = document.getElementById(taskId);
    const startInput = taskDiv.querySelector('[data-field="start"]');
    const endInput = taskDiv.querySelector('[data-field="end"]');
    const durationInput = taskDiv.querySelector('[data-field="duration"]');

    startInput.addEventListener('change', () => calculateDuration(startInput, endInput, durationInput));
    endInput.addEventListener('change', () => calculateDuration(startInput, endInput, durationInput));

    updateProgress();
}

function calculateDuration(startInput, endInput, durationInput) {
    if (startInput.value && endInput.value) {
        const start = new Date(startInput.value);
        const end = new Date(endInput.value);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        durationInput.value = diffDays;
    }
}

function removeTask(taskId) {
    const taskElement = document.getElementById(taskId);
    taskElement.style.animation = 'fadeOut 0.5s ease';
    setTimeout(() => {
        taskElement.remove();
        updateProgress();
    }, 500);
}

function updateProgress() {
    const inputs = document.querySelectorAll('input:not([readonly]), textarea, select');
    let filled = 0;
    inputs.forEach(input => {
        if (input.value) filled++;
    });
    const progress = (filled / inputs.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
}

document.addEventListener('input', updateProgress);

function generateCharter() {
    const projectData = {
        name: document.getElementById('projectName').value,
        code: document.getElementById('projectCode').value,
        executingUnit: document.getElementById('executingUnit').value,
        sector: document.getElementById('sector').value,
        startDate: document.getElementById('startDate').value,
        endDate: document.getElementById('endDate').value,
        sponsor: document.getElementById('sponsor').value,
        projectManager: document.getElementById('projectManager').value,
        description: document.getElementById('description').value,
        objectives: document.getElementById('objectives').value,
        legalFramework: document.getElementById('legalFramework').value,
        deliverables: document.getElementById('deliverables').value,
        beneficiaries: document.getElementById('beneficiaries').value,
        budget: document.getElementById('budget').value,
        funding: document.getElementById('funding').value,
        region: document.getElementById('region').value,
        stakeholders: document.getElementById('stakeholders').value
    };

    if (!projectData.name || !projectData.startDate || !projectData.endDate) {
        alert('Por favor completa los campos obligatorios (marcados con *)');
        return;
    }

    tasks = [];
    const taskElements = document.querySelectorAll('.task-item');
    taskElements.forEach(taskEl => {
        const name = taskEl.querySelector('[data-field="name"]').value;
        const start = taskEl.querySelector('[data-field="start"]').value;
        const end = taskEl.querySelector('[data-field="end"]').value;

        if (name && start && end) {
            tasks.push({ name, start, end });
        }
    });

    saveFormData();
    updateStatistics(projectData, tasks);
    generateActaPreview(projectData);
    generateGanttChart(projectData, tasks);
    generateTimeline(tasks);

    document.getElementById('sectorCard').classList.add('hidden');
    document.getElementById('formCard').classList.add('hidden');
    const resultsCard = document.getElementById('resultsCard');
    resultsCard.classList.remove('hidden');
    resultsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function updateStatistics(data, tasks) {
    document.getElementById('statActivities').textContent = tasks.length;
    document.getElementById('statDuration').textContent = calculateProjectDuration(data.startDate, data.endDate);
    document.getElementById('statBudget').textContent = data.budget || '$ 0';

    const beneficiarios = currentProjectData ? currentProjectData.numerosBeneficiarios : '0';
    document.getElementById('statBeneficiaries').textContent = beneficiarios;
}

function generateActaPreview(data) {
    const start = data.startDate ? new Date(data.startDate) : null;
    const end = data.endDate ? new Date(data.endDate) : null;
    let duracion = '';
    let parcial = '';
    if (start && end) {
        const diff = Math.ceil(Math.abs(end - start) / (1000 * 60 * 60 * 24));
        duracion = `${diff} días`;
        const parcialDate = new Date(start);
        parcialDate.setDate(parcialDate.getDate() + Math.floor(diff / 2));
        parcial = formatDate(parcialDate);
    }

    const actaHTML = `
        <div style="padding:30px; font-family: 'Segoe UI', Arial, sans-serif; color:#333; background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%); border-radius: 12px;">
            <div style="border-left: 5px solid #c31432; padding-left: 20px; margin-bottom: 25px;">
                <h2 style="color:#c31432; text-align:left; margin:0 0 6px 0; font-size: 1.8em; font-weight: 800;">📋 Acta de Constitución del Proyecto</h2>
                <div style="height: 2px; width: 60px; background: linear-gradient(90deg, #c31432, #240b36);"></div>
            </div>

            <div style="background: linear-gradient(135deg, rgba(195, 20, 50, 0.08) 0%, rgba(36, 11, 54, 0.04) 100%); padding: 20px; border-radius: 8px; margin-bottom: 25px; border: 1px solid rgba(195, 20, 50, 0.15);">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                    <p style="margin:0; color: #666;"><strong style="color: #c31432;">🎯 Proyecto:</strong> ${data.name || '—'}</p>
                    <p style="margin:0; color: #666;"><strong style="color: #c31432;">📌 Código:</strong> ${data.code || '—'}</p>
                    <p style="margin:0; color: #666;"><strong style="color: #c31432;">🏢 Dependencia:</strong> ${data.executingUnit || '—'}</p>
                    <p style="margin:0; color: #666;"><strong style="color: #c31432;">📅 Fecha:</strong> ${formatDate(new Date())}</p>
                </div>
            </div>

            <div style="background: linear-gradient(135deg, rgba(36, 11, 54, 0.08) 0%, rgba(64, 21, 87, 0.04) 100%); border-radius: 8px; overflow: hidden; border: 1px solid rgba(36, 11, 54, 0.15);">
                <div style="background: linear-gradient(135deg, #240b36, #402157); padding: 15px 20px; color: white;">
                    <h3 style="margin:0; font-size: 1.15em; font-weight: 700;">📊 Información General</h3>
                </div>
                <ol style="margin:0; padding: 20px; list-style: none;">
                    <li style="margin: 12px 0; padding: 12px; background: rgba(255,255,255,0.5); border-left: 4px solid #c31432; border-radius: 6px;">
                        <span style="display: inline-block; background: #c31432; color: white; width: 26px; height: 26px; border-radius: 50%; text-align: center; line-height: 26px; font-weight: 700; font-size: 0.9em; margin-right: 10px;">1</span>
                        <strong>Responsable:</strong> ${data.sponsor || '—'}
                    </li>
                    <li style="margin: 12px 0; padding: 12px; background: rgba(255,255,255,0.5); border-left: 4px solid #c31432; border-radius: 6px;">
                        <span style="display: inline-block; background: #c31432; color: white; width: 26px; height: 26px; border-radius: 50%; text-align: center; line-height: 26px; font-weight: 700; font-size: 0.9em; margin-right: 10px;">2</span>
                        <strong>Objetivo General:</strong> ${data.objectives || data.description || '—'}
                    </li>
                    <li style="margin: 12px 0; padding: 12px; background: rgba(255,255,255,0.5); border-left: 4px solid #c31432; border-radius: 6px;">
                        <span style="display: inline-block; background: #c31432; color: white; width: 26px; height: 26px; border-radius: 50%; text-align: center; line-height: 26px; font-weight: 700; font-size: 0.9em; margin-right: 10px;">3</span>
                        <strong>Valor:</strong> <span style="color: #c31432; font-weight: 700;">${data.budget || '—'}</span>
                    </li>
                    <li style="margin: 12px 0; padding: 12px; background: rgba(255,255,255,0.5); border-left: 4px solid #c31432; border-radius: 6px;">
                        <span style="display: inline-block; background: #c31432; color: white; width: 26px; height: 26px; border-radius: 50%; text-align: center; line-height: 26px; font-weight: 700; font-size: 0.9em; margin-right: 10px;">4</span>
                        <strong>Unidad ejecutora:</strong> ${data.executingUnit || '—'}
                    </li>
                    <li style="margin: 12px 0; padding: 12px; background: rgba(255,255,255,0.5); border-left: 4px solid #c31432; border-radius: 6px;">
                        <span style="display: inline-block; background: #c31432; color: white; width: 26px; height: 26px; border-radius: 50%; text-align: center; line-height: 26px; font-weight: 700; font-size: 0.9em; margin-right: 10px;">5</span>
                        <strong>Duración:</strong> ${duracion || '—'}
                    </li>
                    <li style="margin: 12px 0; padding: 12px; background: rgba(255,255,255,0.5); border-left: 4px solid #c31432; border-radius: 6px;">
                        <span style="display: inline-block; background: #c31432; color: white; width: 26px; height: 26px; border-radius: 50%; text-align: center; line-height: 26px; font-weight: 700; font-size: 0.9em; margin-right: 10px;">6</span>
                        <strong>Fecha de inicio:</strong> ${start ? formatDate(start) : '—'}
                    </li>
                    <li style="margin: 12px 0; padding: 12px; background: linear-gradient(135deg, rgba(240, 147, 251, 0.1), rgba(245, 87, 108, 0.1)); border-left: 4px solid #f093fb; border-radius: 6px;">
                        <span style="display: inline-block; background: #f093fb; color: white; width: 26px; height: 26px; border-radius: 50%; text-align: center; line-height: 26px; font-weight: 700; font-size: 0.9em; margin-right: 10px;">7</span>
                        <strong>ENTREGA INFORME PARCIAL:</strong> ${parcial || '—'}
                    </li>
                    <li style="margin: 12px 0; padding: 12px; background: linear-gradient(135deg, rgba(79, 172, 254, 0.1), rgba(0, 242, 254, 0.1)); border-left: 4px solid #4facfe; border-radius: 6px;">
                        <span style="display: inline-block; background: #4facfe; color: white; width: 26px; height: 26px; border-radius: 50%; text-align: center; line-height: 26px; font-weight: 700; font-size: 0.9em; margin-right: 10px;">8</span>
                        <strong>TERMINACIÓN DEL PROYECTO:</strong> ${end ? formatDate(end) : '—'}
                    </li>
                    <li style="margin: 15px 0; padding: 15px; background: linear-gradient(135deg, rgba(195, 20, 50, 0.15), rgba(36, 11, 54, 0.1)); border: 2px solid #c31432; border-radius: 8px;">
                        <span style="display: inline-block; background: #c31432; color: white; width: 26px; height: 26px; border-radius: 50%; text-align: center; line-height: 26px; font-weight: 700; font-size: 0.9em; margin-right: 10px;">9</span>
                        <strong>Firma del responsable:</strong>
                        <div style="margin-top: 25px; width: 300px;">
                            <div style="border-bottom: 2px solid #333; height: 40px;"></div>
                            <div style="padding-top: 6px; font-weight: 700;">${data.sponsor || '—'}</div>
                        </div>
                    </li>
                </ol>
            </div>
        </div>
    `;

    document.getElementById('actaPreview').innerHTML = actaHTML;
}

function calculateProjectDuration(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

function generateGanttChart(projectData, tasks) {
    const container = document.getElementById('ganttChart');

    if (!tasks || tasks.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding:20px; color:#666;">No hay actividades para mostrar.</p>';
        return;
    }

    const projectStart = new Date(projectData.startDate);
    const projectEnd = new Date(projectData.endDate);
    // Asegurar que el rango cubra las tareas si alguna está fuera del rango del proyecto
    let minDate = new Date(projectStart);
    let maxDate = new Date(projectEnd);
    tasks.forEach(t => {
        const s = new Date(t.start);
        const e = new Date(t.end);
        if (s < minDate) minDate = s;
        if (e > maxDate) maxDate = e;
    });

    const totalDays = Math.max(1, Math.ceil((maxDate - minDate) / (1000 * 60 * 60 * 24)));
    // ancho por día en px (ajustable): hace el gráfico más o menos compacto
    const dayWidth = Math.max(8, Math.min(18, Math.round(1000 / Math.max(10, totalDays)))); 
    const chartWidth = totalDays * dayWidth;

    // escala de fecha: ticks cada 7 días (semanal) o menos si totalDays pequeño
    const tickStep = totalDays > 60 ? 7 : (totalDays > 30 ? 5 : 1);

    const colors = [
        'linear-gradient(90deg,#c31432,#240b36)',
        'linear-gradient(90deg,#f093fb,#f5576c)',
        'linear-gradient(90deg,#4facfe,#00f2fe)',
        'linear-gradient(90deg,#43e97b,#38f9d7)',
        'linear-gradient(90deg,#fa709a,#fee140)',
        'linear-gradient(90deg,#30cfd0,#330867)'
    ];

    // helper para formato corto de fecha
    function formatShort(d) {
        const date = new Date(d);
        return date.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });
    }

    // construir HTML
    let html = `
        <div style="border-radius:8px; background:#fff; padding:12px; box-shadow:0 6px 18px rgba(0,0,0,0.07);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <div style="font-weight:700; color:#240b36;">Diagrama de Gantt</div>
                <div style="font-size:0.9em; color:#666;">${formatDate(projectData.startDate)} → ${formatDate(projectData.endDate)} (${totalDays} días)</div>
            </div>

            <div style="overflow:auto; border:1px solid #eee; border-radius:6px;">
                <div style="position:relative; min-width:${chartWidth}px; padding:14px 18px; background:linear-gradient(180deg,#fbfbfd,#ffffff);">
                    <!-- escala (ticks) -->
                    <div style="position:relative; height:36px; margin-bottom:10px; border-bottom:1px dashed rgba(0,0,0,0.04);">
    `;

    // generar ticks
    for (let d = 0; d <= totalDays; d += tickStep) {
        const left = d * dayWidth;
        const tickDate = new Date(minDate);
        tickDate.setDate(tickDate.getDate() + d);
        html += `<div style="position:absolute; left:${left}px; top:0; transform:translateX(-50%); text-align:center; font-size:11px; color:#666; width:80px;">
                    <div style="height:8px;"></div>
                    <div style="padding:2px 4px; border-radius:3px; background:rgba(0,0,0,0.03); display:inline-block;">${formatShort(tickDate)}</div>
                 </div>`;
    }

    html += `</div>`; // cierre ticks

    // filas de tareas
    html += `<div style="display:flex; flex-direction:column; gap:10px; padding-top:10px;">`;

    tasks.forEach((task, idx) => {
        const taskStart = new Date(task.start);
        const taskEnd = new Date(task.end);
        const startOffset = Math.max(0, Math.ceil((taskStart - minDate) / (1000 * 60 * 60 * 24)));
        const duration = Math.max(1, Math.ceil((taskEnd - taskStart) / (1000 * 60 * 60 * 24)));
        const leftPx = startOffset * dayWidth;
        const widthPx = duration * dayWidth;

        const color = colors[idx % colors.length];
        const barLabel = `${task.name} — ${duration}d`;

        html += `
            <div style="display:flex; align-items:center; gap:12px;">
                <div style="width:260px; min-width:160px; max-width:320px; font-weight:600; color:#333; font-size:0.95em;">
                    ${idx + 1}. ${task.name}
                </div>
                <div style="flex:1; position:relative; height:42px;">
                    <div style="position:absolute; left:0; right:0; top:10px; height:22px; background:repeating-linear-gradient(90deg, rgba(0,0,0,0.02) 0 1px, transparent 1px 20px); border-radius:6px;"></div>
                    <div title="${task.name}\nInicio: ${formatDate(task.start)}\nFin: ${formatDate(task.end)}\nDuración: ${duration} días"
                        style="
                            position:absolute;
                            left:${leftPx}px;
                            top:6px;
                            width:${Math.max(8, widthPx)}px;
                            height:30px;
                            border-radius:6px;
                            background:${color};
                            color: #fff;
                            display:flex;
                            align-items:center;
                            padding:0 10px;
                            box-shadow:0 6px 18px rgba(0,0,0,0.12);
                            font-weight:700;
                            font-size:0.9em;
                            white-space:nowrap;
                            overflow:hidden;
                            text-overflow:ellipsis;
                            transition:transform .18s ease, box-shadow .18s ease;
                        ">
                        <span style="text-shadow: 0 1px 0 rgba(0,0,0,0.2);">${barLabel}</span>
                    </div>
                </div>
            </div>
        `;
    });

    html += `</div>`; // cierre filas

    // leyenda y rangos
    html += `
                </div> <!-- fin min-width -->
            </div> <!-- fin overflow -->
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px; font-size:0.9em; color:#666;">
                <div>Escala: ${tickStep} día(s) por tick — ancho por día: ${dayWidth}px</div>
                <div>Arrastra el área para desplazar horizontalmente</div>
            </div>
        </div>
    `;

    container.innerHTML = html;

    // mejorar interacción: efecto hover (añadir listeners para escalar ligeramente)
    container.querySelectorAll('[title]').forEach(el => {
        el.addEventListener('mouseenter', () => {
            el.style.transform = 'translateY(-4px)';
            el.style.boxShadow = '0 10px 30px rgba(0,0,0,0.18)';
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translateY(0)';
            el.style.boxShadow = '0 6px 18px rgba(0,0,0,0.12)';
        });
    });
}

function generateTimeline(tasks) {
    if (tasks.length === 0) return;

    let timelineHTML = '<h3 style="color: #c31432; margin-bottom: 20px;">Hitos del Proyecto</h3>';

    tasks.forEach((task, index) => {
        timelineHTML += `
            <div class="timeline-item">
                <div class="timeline-icon">${index + 1}</div>
                <div class="timeline-content">
                    <h4 style="color: #c31432; margin-bottom: 8px;">${task.name}</h4>
                    <p style="color: #666; font-size: 0.9em;">
                        <strong>Inicio:</strong> ${formatDate(task.start)} | 
                        <strong>Fin:</strong> ${formatDate(task.end)}
                    </p>
                </div>
            </div>
        `;
    });

    document.getElementById('timelineSection').innerHTML = timelineHTML;
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('es-ES', options);
}

function printCharter() {
    window.print();
}

function downloadPDF() {
    const element = document.getElementById('actaPreview');
    const opt = {
        margin: 10,
        filename: `Acta_Proyecto_${document.getElementById('projectCode').value || 'documento'}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    const gantt = document.getElementById('ganttChart');
    const fullContent = document.createElement('div');
    fullContent.appendChild(element.cloneNode(true));
    fullContent.appendChild(document.createElement('div')).innerHTML = '<div style="page-break-before: always;"></div>';
    fullContent.appendChild(gantt.cloneNode(true));

    html2pdf().set(opt).from(fullContent).save().then(() => {
        alert('✅ PDF descargado exitosamente');
    }).catch(err => {
        console.error('Error al generar PDF:', err);
        alert('Error al generar el PDF. Intenta usar la opción de imprimir (Ctrl+P) y seleccionar "Guardar como PDF"');
    });
}

function editProject() {
    if (confirm('¿Deseas editar el proyecto actual? Volverás al formulario de edición.')) {
        restoreFormData();
        document.getElementById('resultsCard').classList.add('hidden');
        document.getElementById('formCard').classList.remove('hidden');
        document.getElementById('formCard').scrollIntoView({ behavior: 'smooth' });
    }
}

function resetSystem() {
    if (confirm('¿Estás seguro de que deseas crear un nuevo proyecto? Se perderá toda la información actual.')) {
        location.reload();
    }
}

window.onload = function () {
    initializeSectors();
};