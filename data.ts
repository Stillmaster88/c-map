import { GraphData } from './types';

export const conceptMapData: GraphData = {
  nodes: [
    // Central Idea (Red Text in PDF)
    { id: "ROOT", group: 0, label: "Tesis central: Justicia constitucional y misión eclesial", val: 30 },

    // Branch 1: Justicia Constitucional
    { id: "JC", group: 1, label: "Justicia Constitucional", val: 20 },
    { id: "JC_1", group: 2, label: "Tutela y control constitucional", val: 10 },
    { id: "JC_2", group: 2, label: "Defensa de derechos", val: 10 },
    { id: "JC_3", group: 2, label: "Estado Social de Derecho", val: 10 },
    { id: "JC_4", group: 2, label: "Constitución 1991", val: 10 },

    // Branch 2: Paz Sostenible
    { id: "PS", group: 1, label: "Construcción de paz sostenible", val: 20 },
    { id: "PS_1", group: 2, label: "Reconciliación y perdón", val: 10 },
    { id: "PS_2", group: 2, label: "Tejido social", val: 10 },
    { id: "PS_3", group: 2, label: "Veritas (Verdad)", val: 10 },
    { id: "PS_4", group: 2, label: "Justicia transicional", val: 10 },

    // Branch 3: Misión Eclesial
    { id: "ME", group: 1, label: "Misión Eclesial", val: 20 },
    { id: "ME_1", group: 2, label: "Doctrina Social de la Iglesia", val: 10 },
    { id: "ME_2", group: 2, label: "Dignidad humana", val: 10 },
    { id: "ME_3", group: 2, label: "Pastoral de paz y reconciliación", val: 10 },
    { id: "ME_4", group: 2, label: "Espiritualidad dominicana", val: 10 },

    // Branch 4: Aportes Concretos (Actions)
    { id: "AC", group: 1, label: "Aportes de la Iglesia Católica", val: 20 },
    { id: "AC_1", group: 2, label: "Mediación y diálogo", val: 10 },
    { id: "AC_2", group: 2, label: "Acompañamiento a víctimas", val: 10 },
    { id: "AC_3", group: 2, label: "Bancos de Alimentos", val: 10 },
    { id: "AC_4", group: 2, label: "Capilla Virtual y pastoral digital", val: 10 },
    { id: "AC_5", group: 2, label: "Formación y educación pública", val: 10 },

    // Branch 5: Instituciones y Actores
    { id: "INST", group: 1, label: "Articulación Institucional", val: 15 },
    { id: "INST_1", group: 2, label: "Cooperación Iglesia-Estado", val: 10 },
    { id: "INST_2", group: 2, label: "Universidad Santo Tomás (USTA)", val: 10 },
    { id: "INST_3", group: 2, label: "Escuela Tomasina de Derecho", val: 10 },
    { id: "INST_4", group: 2, label: "Comunidades religiosas", val: 10 },

    // Branch 6: Marco Metodológico
    { id: "MET", group: 1, label: "Metodología de investigación", val: 15 },
    { id: "MET_1", group: 2, label: "Interdisciplinariedad", val: 8 },
    { id: "MET_2", group: 2, label: "Casos y prácticas", val: 8 },
    { id: "MET_3", group: 2, label: "Estudio doctrinal y jurídico", val: 8 },

    // Branch 7: Contexto y Retos
    { id: "RET", group: 1, label: "Retos y Contexto", val: 15 },
    { id: "RET_1", group: 2, label: "Acuerdos de paz", val: 8 },
    { id: "RET_2", group: 2, label: "Desarrollo integral", val: 8 },
    { id: "RET_3", group: 2, label: "Reformas estructurales", val: 8 },
    { id: "RET_4", group: 2, label: "Recomendaciones políticas", val: 8 },
    
    // Connections to sub-themes
    { id: "SUB_1", group: 2, label: "Marco legal", val: 5 },
    { id: "SUB_2", group: 2, label: "Educación en memoria y verdad", val: 5 },
    { id: "SUB_3", group: 2, label: "Experiencias locales de reconciliación", val: 5 },
    { id: "SUB_4", group: 2, label: "Participación ciudadana", val: 5 },

  ],
  links: [
    // Center connections
    { source: "ROOT", target: "JC" },
    { source: "ROOT", target: "PS" },
    { source: "ROOT", target: "ME" },
    { source: "ROOT", target: "AC" },
    { source: "ROOT", target: "INST" },
    { source: "ROOT", target: "MET" },
    { source: "ROOT", target: "RET" },

    // Justicia Constitucional links
    { source: "JC", target: "JC_1" },
    { source: "JC", target: "JC_2" },
    { source: "JC", target: "JC_3" },
    { source: "JC", target: "JC_4" },
    { source: "JC_1", target: "SUB_1" },

    // Paz Sostenible links
    { source: "PS", target: "PS_1" },
    { source: "PS", target: "PS_2" },
    { source: "PS", target: "PS_3" },
    { source: "PS", target: "PS_4" },
    { source: "PS_3", target: "SUB_2" },

    // Misión Eclesial links
    { source: "ME", target: "ME_1" },
    { source: "ME", target: "ME_2" },
    { source: "ME", target: "ME_3" },
    { source: "ME", target: "ME_4" },

    // Aportes links
    { source: "AC", target: "AC_1" },
    { source: "AC", target: "AC_2" },
    { source: "AC", target: "AC_3" },
    { source: "AC", target: "AC_4" },
    { source: "AC", target: "AC_5" },
    { source: "AC_1", target: "SUB_3" },

    // Institucional links
    { source: "INST", target: "INST_1" },
    { source: "INST", target: "INST_2" },
    { source: "INST", target: "INST_3" },
    { source: "INST", target: "INST_4" },
    
    // Metodologia links
    { source: "MET", target: "MET_1" },
    { source: "MET", target: "MET_2" },
    { source: "MET", target: "MET_3" },

    // Retos links
    { source: "RET", target: "RET_1" },
    { source: "RET", target: "RET_2" },
    { source: "RET", target: "RET_3" },
    { source: "RET", target: "RET_4" },
    { source: "RET_4", target: "SUB_4" },
    
    // Cross links for cohesion (Concept Map style)
    { source: "JC_2", target: "ME_2" }, // Rights <-> Dignity
    { source: "PS_4", target: "JC" }, // Transitional Justice <-> Const Justice
    { source: "AC_5", target: "INST_2" }, // Education <-> USTA
    { source: "RET_1", target: "PS" }, // Agreements <-> Sustainable Peace
  ]
};