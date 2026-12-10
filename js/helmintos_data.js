/* ==========================================================================
   DATOS CIENTÍFICOS VERIFICADOS — 02 TEORÍA: HELMINTOS (12 / 17 a 17 / 17)
   Nematodos (2) · Cestodos (2) · Trematodos (2)
   Fuentes exclusivas: [1] Romero Cabello (2018), [2] Murray et al. (2017),
   [3] Becerril Flores (2019), [4] CDC DPDx (2024).
   ========================================================================== */

window.PARASITO_HELMINTOS = (function () {
  function t(key, label) {
    return `<button type="button" class="term-link" data-term="${key}">${label}</button>`;
  }

  function c(...ids) {
    return ids
      .map((id) => `<button type="button" class="cite-link" data-cite="${id}">[${id}]</button>`)
      .join("");
  }

  const nematodos = [
    /* ======================================================================
       12 / 17 · ASCARIS LUMBRICOIDES
       ====================================================================== */
    {
      id: "teoria-n01",
      code: "N01",
      orderLabel: "12 / 17",
      group: "nematodos",
      groupLabel: "Nematodos",
      subgroup: "Nematoda",
      taxonBadge: "NEMATODO · ASCARIDIDAE",
      title: "Ascaris lumbricoides",
      shortTitle: "12 / 17 · A. lumbricoides",
      disease: "Ascariasis (geohelmintiasis más prevalente; síndrome de Löeffler y obstrucción intestinal)",
      accent: "cobalt",
      section: "teoria",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterRow: {
        infectiveStage: "Huevo fértil embrionado con larva L₂/L₃ (requiere 2–4 sem en suelo)",
        diagnosticStage: "Huevo fértil mamelonado (45–75 µm) / Huevo infértil (~90 µm) / Adulto",
        goldStandard: "CPS directo o de concentración (Kato-Katz cuantitativo)",
        treatment: "Paso 4 · Clínica y Farmacología"
      },
      quickCards: [
        {
          label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
          html: `<strong>Hembra adulta:</strong> 20–35 cm × 3–6 mm. <strong>Macho adulto:</strong> 15–30 cm × 2–4 mm. <strong>Huevo fértil:</strong> 45–75 × 35–50 µm. <strong>Infértil:</strong> 85–95 × 43–47 µm ${c(1, 3, 4)}.`
        },
        {
          label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
          html: `<strong>Dioico con dimorfismo marcado:</strong> hembra mayor con cola recta (~200,000 huevos/día); macho más delgado con <strong>cola curvada ventralmente en gancho</strong> y 2 espículas copulatorias ${c(1, 3, 4)}.`
        },
        {
          label: "FORMA DE RESISTENCIA / DISPERSIÓN",
          html: `<strong>Huevo fértil embrionado (larva L₂/L₃)</strong> en el suelo (2–4 sem); cubierta lipídica interna sumamente resistente (años en tierra húmeda). <strong>NO forma quistes</strong> ${c(1, 2, 3, 4)}.`
        }
      ],
      leftBlocks: [
        {
          heading: "Descripción General, Hábitat y Patogenia",
          bullets: [
            `<strong>Hábitat y migración:</strong> Ciclo ${t("monoxeno", "monoxeno")} con migración cardiopulmonar obligada (${t("ciclo_loos", "ciclo de Loos")}: intestino → porta → hígado → corazón derecho → alvéolos → deglución); adultos habitan libres en luz de <strong>intestino delgado (yeyuno e íleon)</strong> ${c(1, 2, 3)}.`,
            `<strong>Patogenia:</strong> Paso larvario alveolar (7–14 d) causa ${t("sindrome_loeffler", "Síndrome de Löeffler")} (hipersensibilidad tipo I, infiltrado y eosinofilia); acción expoliativa (vitamina A, proteínas, hierro); ovillos en íleon provocan <strong>obstrucción intestinal</strong> y migración errática a colédoco (colangitis), páncreas o apéndice ${c(1, 2, 3)}.`
          ]
        },
        {
          heading: "Morfología — Fase Adulta (Hembra y Macho)",
          bullets: [
            `<strong>Morfología externa:</strong> Nematodo cilíndrico no segmentado rosado-nacarado con cutícula finamente estriada y boca rodeada por <strong>3 labios carnosos denticulados</strong> (1 dorsal y 2 ventrolaterales) ${c(1, 3, 4)}.`,
            `<strong>Dimorfismo y anatomía interna:</strong> Hembra con extremo posterior recto y cónico (doble útero); macho con <strong>cola enrollada en gancho y 2 espículas copulatorias</strong>; pseudoceloma amplio y tubo digestivo recto completo ${c(1, 2, 3, 4)}.`
          ]
        },
        {
          heading: "Morfología — Fase de Resistencia y Diagnóstica (Huevos)",
          bullets: [
            `<strong>Huevo fértil corticado (45–75 × 35–50 µm):</strong> Ovoide de 3 capas (vitelina lipídica interna, hialina media gruesa y <strong>capa externa mamelonada albuminoide</strong> teñida café-dorado por bilis) con masa embrionaria esférica unicelular central ${c(1, 3, 4)}.`,
            `<strong>Decorticado e infértil:</strong> El fértil decorticado pierde la capa mamelonada (queda cubierta hialina gruesa lisa); el <strong>infértil (~90 µm)</strong> es alargado, de cubierta delgada y repleto de gránulos refringentes desorganizados ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Diagnóstico Diferencial",
          bullets: [
            `<strong>Huevo decorticado vs. uncinarias (<em>Necator</em> / <em>Ancylostoma</em>):</strong> <em>Ascaris</em> decorticado posee <strong>cubierta hialina muy gruesa</strong> con masa unicelular redonda, mientras que el huevo de uncinaria (60–75 × 36–40 µm) tiene cáscara fina transparente con <strong>4–8 blastómeros</strong> ${c(1, 3, 4)}.`,
            `<strong>Huevos infértiles vs. artefactos vegetales:</strong> Verificar el contorno ovalado alargado con remanentes mamelonados y glóbulos refringentes internos característicos ${c(1, 4)}.`
          ]
        }
      ],
      bwDiagram: {
        title: "ESQUEMA DESCRIPTIVO ANATÓMICO — CICLO Y MORFOLOGÍA CDC (ESPAÑOL)",
        src: "assets/al_cdc_bw.png",
        alt: "Esquema oficial CDC DPDx de Ascaris lumbricoides: adultos en intestino delgado (hembra y macho), huevos fértil e infértil, embrionación en suelo y migración pulmonar (ciclo de Loos).",
        caption: "(1) Adultos en intestino delgado (♀ y ♂) → (2) Huevos fertilizado y no fertilizado → (3) Embrionación en suelo → (4–7) Ciclo de Loos pulmonar. CDC DPDx [4]."
      },
      panelA: {
        heading: "APARTADO A: HUEVOS DIAGNÓSTICOS (FÉRTIL E INFÉRTIL)",
        items: [
          {
            tabLabel: "Huevo Fértil",
            title: "Huevo fértil corticado de Ascaris lumbricoides (Fresco)",
            src: "assets/al_huevo_fertil.png",
            description: "45–75 × 35–50 µm, ovoide con capa externa mamelonada café-dorada por pigmentos biliares, cubierta media hialina gruesa y masa embrionaria unicelular central.",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Huevo Infértil",
            title: "Huevo infértil de Ascaris lumbricoides (Fresco)",
            src: "assets/al_huevo_infertil.png",
            description: "85–95 × 43–47 µm, más alargado e irregular con cubierta delgada y repleto de gránulos refringentes desorganizados de lecitina y lípidos (no embriona).",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      },
      panelB: {
        heading: "APARTADO B: FASE ADULTA (EJEMPLAR REAL CDC)",
        items: [
          {
            tabLabel: "Adulto Hembra (20–35 cm)",
            title: "Adulto hembra de Ascaris lumbricoides (CDC DPDx)",
            src: "assets/al_adulto.jpg",
            description: "Nematodo cilíndrico nacarado de 20–35 cm con extremos afilados y cola recta (sin curvatura en gancho del macho); escala métrica de referencia.",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      }
    },

    /* ======================================================================
       13 / 17 · ENTEROBIUS VERMICULARIS
       ====================================================================== */
    {
      id: "teoria-n02",
      code: "N02",
      orderLabel: "13 / 17",
      group: "nematodos",
      groupLabel: "Nematodos",
      subgroup: "Nematoda",
      taxonBadge: "NEMATODO · OXYURIDAE",
      title: "Enterobius vermicularis",
      shortTitle: "13 / 17 · E. vermicularis",
      disease: "Enterobiasis / Oxiuriasis (\"lombriz alfiler\"; prurito anal nocturno e irritación perianal)",
      accent: "cobalt",
      section: "teoria",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterRow: {
        infectiveStage: "Huevo embrionado en \"D\" (infectante en 4–6 h; autoinfección/fómites)",
        diagnosticStage: "Huevo asimétrico planoconvexo en \"D\" (50–60 µm) / Hembra perianal",
        goldStandard: "Técnica de cinta adhesiva perianal de Graham (3 muestras matutinas)",
        treatment: "Paso 4 · Clínica y Farmacología"
      },
      quickCards: [
        {
          label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
          html: `<strong>Hembra adulta:</strong> 8–13 mm × 0.3–0.5 mm. <strong>Macho adulto:</strong> 2–5 mm × 0.1–0.2 mm. <strong>Huevo:</strong> 50–60 µm × 20–30 µm ${c(1, 3, 4)}.`
        },
        {
          label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
          html: `<strong>Dioico muy dimórfico:</strong> hembra mayor con <strong>cola larga en punta de alfiler</strong> (deposita 10,000–15,000 huevos perianales); macho diminuto con <strong>cola curva en gancho</strong> y 1 espícula copulatoria ${c(1, 3, 4)}.`
        },
        {
          label: "FORMA DE RESISTENCIA / DISPERSIÓN",
          html: `<strong>Huevo larvado planoconvexo (forma de "D")</strong>, embriona en solo <strong>4–6 horas</strong> y sobrevive hasta 3 semanas en polvo y ${t("fomite", "fómites")}. Ciclo ${t("monoxeno", "monoxeno")} sin migración pulmonar ${c(1, 2, 3, 4)}.`
        }
      ],
      leftBlocks: [
        {
          heading: "Descripción General, Hábitat y Patogenia",
          bullets: [
            `<strong>Hábitat y transmisión:</strong> Adultos adheridos superficialmente a mucosa de <strong>ciego, apéndice y colon ascendente</strong>; hembras grávidas migran de noche a pliegues perianales. Transmisión por <strong>autoinfección ano-mano-boca</strong>, fómites/polvo inhalado y retroinfección anal ${c(1, 2, 3)}.`,
            `<strong>Patogenia:</strong> Sin invasión submucosa; el reptar nocturno y la capa albuminoide pegajosa inducen <strong>prurito anal nocturno intenso</strong>, excoriaciones e impétigo secundario. En niñas: migración ectópica a vulva/vagina causando <strong>vulvovaginitis</strong> ${c(1, 2, 3)}.`
          ]
        },
        {
          heading: "Morfología — Fase Adulta (Hembra y Macho)",
          bullets: [
            `<strong>Rasgos externos:</strong> Gusanos filiformes blanco-nacarados con dos expansiones cuticulares anteriores diagnósticas llamadas <strong>aletas cefálicas (alas cervicales)</strong>; hembra (8–13 mm) en alfiler (<em>pinworm</em>) y macho (2–5 mm) con cola enrollada ${c(1, 3, 4)}.`,
            `<strong>Anatomía interna:</strong> Esófago rabditiforme terminado en un <strong>bulbo esofágico posterior piriforme</strong> muy prominente (clave del género); úteros de hembra grávida distendidos por miles de huevos ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Morfología — Fase de Resistencia y Diagnóstica (Huevo)",
          bullets: [
            `<strong>Cubierta y forma:</strong> Ovoide y <strong>asimétrico planoconvexo (forma de letra "D")</strong>, con una cara aplanada y la opuesta convexa; cáscara lisa, delgada, incolora y transparente recubierta de película albuminoide adhesiva ${c(1, 3, 4)}.`,
            `<strong>Contenido:</strong> Aloja una <strong>larva rabditiforme</strong> plegada en su interior que alcanza capacidad infectante a las 4–6 h de la oviposición ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Diagnóstico Diferencial",
          bullets: [
            `<strong>Estándar diagnóstico:</strong> Se recupera mediante ${t("metodo_graham", "técnica de cinta adhesiva de Graham")} matutina (el CPS convencional solo es positivo en 5–15% porque la hembra no ovipone en la luz intestinal) ${c(1, 3)}.`,
            `<strong>Vs. <em>Trichuris trichiura</em> y uncinarias:</strong> <em>T. trichiura</em> es simétrico en barril pardo con dos tapones polares mucoides; <em>Enterobius</em> es <strong>incoloro, asimétrico en "D" y sin tapones polares</strong> ${c(1, 3, 4)}.`
          ]
        }
      ],
      bwDiagram: {
        title: "ESQUEMA DESCRIPTIVO ANATÓMICO — CICLO Y MORFOLOGÍA CDC (ESPAÑOL)",
        src: "assets/ev_cdc_bw.png",
        alt: "Esquema oficial CDC DPDx de Enterobius vermicularis: huevos en pliegues perianales, ingestión, eclosión en intestino delgado, adultos macho y hembra en ciego y migración nocturna.",
        caption: "(1) Huevos en pliegues perianales → (2) Ingestión (4–6 h) → (3–4) Adultos en luz del ciego (♀ y ♂) → (5) Migración nocturna de hembra grávida. CDC DPDx [4]."
      },
      panelA: {
        heading: "APARTADO A: HUEVOS PLANOCONVEXOS EN \"D\" (GRAHAM)",
        items: [
          {
            tabLabel: "Detalle 40× (Forma \"D\")",
            title: "Huevos asimétricos en \"D\" de Enterobius vermicularis (40×)",
            src: "assets/ev_huevos_detalle.png",
            description: "50–60 × 20–30 µm, claramente planoconvexos (una cara plana y otra convexa), cáscara delgada incolora transparente y embrión/larva en desarrollo interior.",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Cinta de Graham (10×)",
            title: "Acumulación de huevos de E. vermicularis en cinta de Graham",
            src: "assets/ev_huevos_grupo.png",
            description: "Aspecto característico en baja potencia de múltiples huevos adheridos a la cinta adhesiva tras la oviposición nocturna perianal.",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      },
      panelB: {
        heading: "APARTADO B: ADULTOS (DIMORFISMO SEXUAL REAL)",
        items: [
          {
            tabLabel: "Macho (♂) y Hembra (♀)",
            title: "Adultos macho y hembra de Enterobius vermicularis",
            src: "assets/ev_adultos.png",
            description: "Comparación directa del dimorfismo sexual: macho diminuto (2–5 mm) con cola curva en gancho (arriba) frente a la hembra (8–13 mm) con larga cola recta en punta de alfiler (abajo).",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      }
    }
  ];

  const cestodos = [
    /* ======================================================================
       14 / 17 · TAENIA SOLIUM (ADULTO INTESTINAL)
       ====================================================================== */
    {
      id: "teoria-c01",
      code: "C01",
      orderLabel: "14 / 17",
      group: "cestodos",
      groupLabel: "Cestodos",
      subgroup: "Cestoda",
      taxonBadge: "CESTODO · TAENIIDAE (FASE ADULTA)",
      title: "Taenia solium (adulto intestinal)",
      displayTitleHtml: "<em>Taenia solium</em> (adulto intestinal)",
      shortTitle: "14 / 17 · T. solium adulto",
      disease: "Teniasis intestinal (\"solitaria del cerdo\"; portador fuente de neurocisticercosis)",
      accent: "ink",
      section: "teoria",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterRow: {
        infectiveStage: "Cisticerco viable en carne de cerdo cruda o mal cocida",
        diagnosticStage: "Proglótido grávido (7–13 ramas uterinas) / Escólex armado / Huevo Taenia sp.",
        goldStandard: "Identificación de proglótido grávido (tinta china/ácido acético) o escólex · Coproantígeno ELISA",
        treatment: "Paso 4 · Clínica y Farmacología"
      },
      quickCards: [
        {
          label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
          html: `<strong>Adulto (estróbilo):</strong> 2–7 m (habitualmente 2–4 m). <strong>${t("escolex", "Escólex")}:</strong> 1–2 mm (~1 mm). <strong>Huevo:</strong> 30–35 µm (rango 30–45 µm) ${c(1, 3, 4)}.`
        },
        {
          label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
          html: `<strong>Sin dimorfismo (hermafrodita / monoico):</strong> cada ${t("proglotido", "proglótido")} maduro posee órganos ♂ y ♀ funcionales simultáneamente (~50,000 huevos por proglótido grávido) ${c(1, 3, 4)}.`
        },
        {
          label: "FORMA DE RESISTENCIA / DISPERSIÓN",
          html: `<strong>Huevo esférico</strong> con ${t("embrioforo", "embrióforo")} grueso estriado radialmente e inmediatamente infectante con ${t("oncosfera", "oncosfera")} hexacanta. Ciclo ${t("polixeno", "heteroxeno")} (humano definitivo; cerdo intermediario) ${c(1, 2, 3, 4)}.`
        }
      ],
      leftBlocks: [
        {
          heading: "Descripción General, Hábitat y Patogenia",
          bullets: [
            `<strong>Hábitat y adquisición:</strong> El humano es el <strong>único hospedero definitivo natural</strong> (adquiere teniasis al ingerir carne de cerdo mal cocida con cisticercos); el adulto se fija a mucosa de <strong>intestino delgado proximal (yeyuno)</strong> ${c(1, 2, 3)}.`,
            `<strong>Patogenia y riesgo epidemiológico:</strong> Microerosiones por ventosas/ganchos e inflamación catarral leve con sustracción nutricional a través del tegumento sincitial. <strong>Riesgo mayor:</strong> el portador excreta huevos infectantes capaces de causar <strong>cisticercosis</strong> a convivientes o por autoinfección ${c(1, 2, 3)}.`
          ]
        },
        {
          heading: "Morfología — Fase Adulta (Escólex, Cuello y Estróbilo)",
          bullets: [
            `<strong>Escólex armado:</strong> Globuloso (1–2 mm) con <strong>4 ventosas musculosas</strong> y <strong>róstelo apical armado con doble corona de 22–32 ganchos quitinosos (~26)</strong>, cuello germinativo corto y estróbilo blanco marfil de ~1,000 proglótidos (sin movilidad activa propia para forzar esfínter anal) ${c(1, 3, 4)}.`,
            `<strong>Proglótido grávido:</strong> Carece de tubo digestivo; rectangular con poros genitales marginales irregularmente alternos y útero central con <strong>7 a 13 ramas uterinas primarias por lado</strong> ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Morfología — Fase de Resistencia y Diagnóstica (Huevo)",
          bullets: [
            `<strong>Cubierta:</strong> Esférico u ovoide (<strong>30–35 µm</strong>) con <strong>embrióforo grueso café-pardo estriado radialmente</strong> formado por bloques de queratina (suele perder su membrana hialina externa en heces) ${c(1, 3, 4)}.`,
            `<strong>Contenido:</strong> Aloja un <strong>embrión hexacanto u oncosfera</strong> con <strong>3 pares de ganchos refringentes (6 ganchos)</strong> visibles al enfocar con el tornillo micrométrico ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Diagnóstico Diferencial",
          bullets: [
            `<strong>No confundir con <em>Taenia saginata</em>:</strong> Los huevos de ambas especies son <strong>morfológicamente indistinguibles</strong> (reportar siempre <em>"Taenia sp."</em> si solo hay huevos) ${c(1, 3, 4)}.`,
            `<strong>Clave definitiva de especie:</strong> <em>T. solium</em> posee <strong>escólex armado</strong> (róstelo + doble corona de ganchos) y <strong>7–13 ramas uterinas</strong> por lado, mientras que <em>T. saginata</em> tiene <strong>escólex inerme</strong> (sin ganchos) y <strong>15–30 ramas uterinas</strong> ${c(1, 3, 4)}.`
          ]
        }
      ],
      bwDiagram: {
        title: "ESQUEMA DESCRIPTIVO ANATÓMICO — CICLO Y DIFERENCIACIÓN TAENIA CDC (ESPAÑOL)",
        src: "assets/ts_cdc_bw.png",
        alt: "Esquema oficial CDC DPDx de Taenia solium y Taenia saginata: huevo, proglótides grávidos comparados, cisticercos en músculo, escólex armado vs inerme y adultos en intestino delgado.",
        caption: "Ciclo heteroxeno y comparación anatómica directa de escólex (armado en T. solium vs. inerme en T. saginata) y ramas uterinas primarias. CDC DPDx [4]."
      },
      panelA: {
        heading: "APARTADO A: HUEVO RADIADO Y PROGLÓTIDO GRÁVIDO",
        items: [
          {
            tabLabel: "Huevo (30–35 µm)",
            title: "Huevo de Taenia sp. con embrióforo radiado (Fresco)",
            src: "assets/ts_huevo.png",
            description: "Esférico (30–35 µm) con embrióforo café-pardo grueso estriado radialmente y oncosfera hexacanta interna (6 ganchos). Indistinguible entre T. solium y T. saginata.",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Proglótido Grávido",
            title: "Proglótido grávido teñido de Taenia solium",
            src: "assets/ts_proglotide.png",
            description: "Útero central ramificado con 7–13 ramas uterinas primarias a cada lado (vs. 15–30 en T. saginata) y poro genital lateral; criterio diagnóstico de especie.",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      },
      panelB: {
        heading: "APARTADO B: ESCÓLEX ARMADO (4 VENTOSAS + GANCHOS)",
        items: [
          {
            tabLabel: "Vista Apical",
            title: "Escólex armado de Taenia solium (4 ventosas y doble corona)",
            src: "assets/ts_escolex_1.png",
            description: "Escólex globuloso (1–2 mm) evidenciando las 4 ventosas musculosas y el róstelo apical rodeado por la doble corona de 22–32 ganchos quitinosos.",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Perfil (Tinción Carmín)",
            title: "Escólex armado y cuello de Taenia solium (Carmín)",
            src: "assets/ts_escolex_2.png",
            description: "Vista de perfil teñida mostrando claramente la protrusión del róstelo armado con ganchos apicales, las ventosas laterales y el cuello germinativo.",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      }
    },

    /* ======================================================================
       15 / 17 · CYSTICERCUS CELLULOSAE (METACESTODO DE T. SOLIUM)
       ====================================================================== */
    {
      id: "teoria-c02",
      code: "C02",
      orderLabel: "15 / 17",
      group: "cestodos",
      groupLabel: "Cestodos",
      subgroup: "Cestoda",
      taxonBadge: "CESTODO · METACESTODO DE T. SOLIUM",
      title: "Cysticercus cellulosae (metacestodo de T. solium)",
      displayTitleHtml: "<em>Cysticercus cellulosae</em> (metacestodo de <em>T. solium</em>)",
      shortTitle: "15 / 17 · Cysticercus cellulosae",
      disease: "Cisticercosis humana y Neurocisticercosis (causa principal de epilepsia adquirida)",
      accent: "ink",
      section: "teoria",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterRow: {
        infectiveStage: "Huevo de T. solium por vía fecal-oral (humano = H. intermediario accidental)",
        diagnosticStage: "Cisticerco celuloso (escólex invaginado) / Racemoso en RM/TC o biopsia",
        goldStandard: "Neuroimagen (RM / TC) + Serología EITB (Western blot con glucoproteínas)",
        treatment: "Paso 4 · Clínica y Farmacología"
      },
      quickCards: [
        {
          label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
          html: `<strong>Cisticerco celuloso:</strong> 5–20 mm (habitualmente 5–15 mm; hasta 5 cm). <strong>${t("cisticerco_racemoso", "Racemoso")}:</strong> varios cm (multilobulado). <strong>${t("oncosfera", "Oncosfera")}:</strong> ~20 µm ${c(1, 3, 4)}.`
        },
        {
          label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
          html: `<strong>No aplica:</strong> estadio larvario asexual tisular (metacestodo) carente de órganos reproductores; madura en 60–70 días y en el humano es un <strong>callejón sin salida biológico</strong> ${c(1, 3, 4)}.`
        },
        {
          label: "VÍA DE INFECCIÓN (CLAVE DE EXAMEN)",
          html: `Quiste larvario vesicular tisular. El humano se infecta al <strong>ingerir huevos fecales de <em>T. solium</em></strong> (agua/verduras/manos/autoinfección), <strong>NUNCA por comer carne de cerdo</strong> ${c(1, 2, 3)}.`
        }
      ],
      leftBlocks: [
        {
          heading: "Descripción General, Hábitat y Patogenia",
          bullets: [
            `<strong>Tropismo tisular:</strong> La oncosfera atraviesa la mucosa intestinal y disemina por vía hematógena hacia <strong>SNC</strong> (parénquima cerebral, espacio subaracnoideo y ventrículos), <strong>ojo</strong> (vítreo/subretiniano), músculo esquelético y tejido subcutáneo ${c(1, 2, 3)}.`,
            `<strong>Inmunopatogenia y complicaciones:</strong> Quiste viable permanece en <strong>silencio inmunológico</strong> (paramiosina, taeniaestatina). Al degenerar/morir libera antígenos → <strong>edema vasogénico perilesional</strong> y gliosis (<strong>crisis convulsivas</strong>). Formas ventriculares/subaracnoideas (racemoso) provocan ependimitis, <strong>hidrocefalia obstructiva</strong> y síndrome de Bruns ${c(1, 2, 3)}.`
          ]
        },
        {
          heading: "Morfología — Fase Larvaria (Celuloso y Racemoso)",
          bullets: [
            `<strong>Cisticerco celuloso (típico):</strong> Vesícula esférica/ovoide translúcida llena de líquido claro (5–20 mm) con pared membranosa y un <strong>único escólex invaginado armado</strong> (4 ventosas + doble corona de ganchos) visible como punto blanco excéntrico con canal espiral ${c(1, 3, 4)}.`,
            `<strong>Cisticerco racemoso (cisternal/subaracnoideo):</strong> Vesícula aberrante gigante (varios cm), irregular y <strong>multilobulada en forma de racimo</strong> que <strong>carece de escólex reconocible</strong> ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Morfología — Estadio Invasivo Inicial (Oncosfera)",
          bullets: [
            `<strong>Eclosión e invasión:</strong> Embrión esférico desnudo (~20 µm) liberado al disolverse el embrióforo por jugo gástrico y sales biliares; cuenta con <strong>3 pares de ganchos quitinosos móviles (6 ganchos)</strong> y glándulas de penetración para desgarrar capilares intestinales ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Diagnóstico Diferencial",
          bullets: [
            `<strong>Vs. Quiste hidatídico (<em>Echinococcus granulosus</em>) y cenuro:</strong> El cisticerco celuloso es una vesícula única con <strong>1 solo escólex invaginado armado</strong> (y el racemoso no tiene escólex), mientras que el quiste hidatídico tiene gruesa pared cuticular laminada acelular con múltiples vesículas prolígeras y miles de protoescólices (<strong>"arenilla hidatídica"</strong>) ${c(1, 2, 4)}.`
          ]
        }
      ],
      bwDiagram: {
        title: "ESQUEMA DESCRIPTIVO ANATÓMICO — CICLO DE CISTICERCOSIS CDC DPDx",
        src: "assets/cc_cdc_bw.jpg",
        alt: "Esquema oficial CDC DPDx de Cisticercosis por Taenia solium: ingestión humana de huevos embrionados, invasión intestinal por oncosferas y desarrollo de cisticercos en cerebro, músculo y ojo.",
        caption: "Diferencia clave de transmisión: ingestión de huevos de T. solium → oncosferas en circulación → cisticercosis en SNC, músculo y ojo. CDC DPDx [4]."
      },
      panelA: {
        heading: "APARTADO A: CISTICERCO MACROSCÓPICO (VESÍCULA)",
        items: [
          {
            tabLabel: "Espécimen Cerebral",
            title: "Cisticercos vesiculares resecados de cerebro humano",
            src: "assets/cc_macro.jpg",
            description: "Vesículas translúcidas (5–20 mm) llenas de líquido claro procedentes de neurocisticercosis humana; nótese la masa blanquecina interna correspondiente al escólex invaginado.",
            sourceNote: "Atlas Patología Clínica · Refs. [1][4]"
          }
        ]
      },
      panelB: {
        heading: "APARTADO B: HISTOPATOLOGÍA H&E (PARED Y ESCÓLEX)",
        items: [
          {
            tabLabel: "Corte Histológico (H&E)",
            title: "Histopatología de Cysticercus cellulosae (Tinción H&E)",
            src: "assets/cc_histopatologia.jpg",
            description: "Pared vesicular membranosa ondulada característica (izquierda) y porción parenquimatosa con escólex invaginado armado, ventosa muscular y canal espiral (flechas).",
            sourceNote: "Histopatología H&E · Refs. [1][3][4]"
          }
        ]
      }
    }
  ];

  const trematodos = [
    /* ======================================================================
       16 / 17 · FASCIOLA HEPATICA
       ====================================================================== */
    {
      id: "teoria-t01",
      code: "T01",
      orderLabel: "16 / 17",
      group: "trematodos",
      groupLabel: "Trematodos",
      subgroup: "Trematoda",
      taxonBadge: "TREMATODO · FASCIOLIDAE",
      title: "Fasciola hepatica",
      shortTitle: "16 / 17 · F. hepatica",
      disease: "Fascioliasis hepática / Distomatosis hepatobiliar (\"duela hepática\"; berros contaminados)",
      accent: "carmine",
      section: "teoria",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterRow: {
        infectiveStage: "Metacercaria enquistada (200–300 µm) en berros / plantas acuáticas crudas",
        diagnosticStage: "Huevo operculado gigante sin embrionar (130–150 × 60–90 µm)",
        goldStandard: "CPS sedimentación (fase crónica biliar) · ELISA / Western blot (fase aguda)",
        treatment: "Paso 4 · Clínica y Farmacología"
      },
      quickCards: [
        {
          label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
          html: `<strong>Adulto:</strong> 20–30 mm (2–3 cm) × 10–15 mm. <strong>${t("metacercaria", "Metacercaria")}:</strong> 200–300 µm. <strong>Huevo operculado:</strong> <strong>130–150 × 60–90 µm</strong> (de los más grandes en parasitología humana) ${c(1, 3, 4)}.`
        },
        {
          label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
          html: `<strong>Sin dimorfismo (hermafrodita):</strong> testículos y ovario profusamente ramificados en el adulto + multiplicación asexual larvaria (esporoquiste → redias → cercarias) en el caracol ${c(1, 3, 4)}.`
        },
        {
          label: "RESISTENCIA Y HOSPEDERO INTERMEDIARIO",
          html: `<strong>Metacercaria enquistada</strong> (pared gruesa en berros) y huevo operculado gigante. Ciclo ${t("polixeno", "heteroxeno")} con <strong>1 H. intermediario</strong>: caracoles dulceacuícolas <strong><em>Lymnaea</em> (<em>Galba</em>)</strong> ${c(1, 2, 3, 4)}.`
        }
      ],
      leftBlocks: [
        {
          heading: "Descripción General, Hábitat y Patogenia",
          bullets: [
            `<strong>Migración y hábitat:</strong> Juveniles atraviesan pared duodenal, cavidad peritoneal y perforan la <strong>cápsula de Glisson</strong> migrando por parénquima hepático (6–8 sem) hasta establecerse como adultos en <strong>conductos biliares principales</strong> ${c(1, 2, 3)}.`,
            `<strong>Patogenia aguda y crónica:</strong> Fase aguda: trayectos necrótico-hemorrágicos, microabscesos eosinofílicos, hepatomegalia dolorosa y <strong>eosinofilia &gt; 40%</strong>; catepsinas L1/L2 degradan colágeno e IgG. Fase crónica biliar: espinas tegumentarias causan <strong>colangitis, hiperplasia adenomatosa, fibrosis</strong>, ictericia obstructiva y litiasis ${c(1, 2, 3)}.`
          ]
        },
        {
          heading: "Morfología — Fase Adulta (Duela Foliácea)",
          bullets: [
            `<strong>Forma externa:</strong> Gusano plano <strong>foliáceo (en hoja)</strong>, carnoso, no segmentado, pardo-grisáceo (2–3 × 1–1.3 cm), tegumento con espinas dirigidas hacia atrás, prominente <strong>cono cefálico anterior</strong> diferenciado de "hombros" anchos y ventosas oral y ventral (acetábulo) muy próximas ${c(1, 3, 4)}.`,
            `<strong>Anatomía interna:</strong> Ciegos intestinales, dos testículos y un ovario <strong>extremadamente ramificados</strong>, con glándulas vitelógenas laterales ocupando ambos márgenes ${c(1, 2, 4)}.`
          ]
        },
        {
          heading: "Morfología — Fase de Resistencia y Diagnóstica (Huevo y Metacercaria)",
          bullets: [
            `<strong>Huevo gigante (130–150 × 60–90 µm):</strong> Ovoide, cubierta lisa delgada amarillo-pardo (bilis) con ${t("operculo", "opérculo")} <strong>pequeño y poco prominente</strong> (sin hombros ni engrosamiento abopercular); excretado <strong>sin embrionar</strong> (masa granulosa de células vitelinas; madura en agua ~2 sem → miracidio) ${c(1, 3, 4)}.`,
            `<strong>Metacercaria infectante:</strong> Esférica (200–300 µm) con pared quística gruesa multicapa adherida a berros o plantas acuáticas ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Diagnóstico Diferencial",
          bullets: [
            `<strong>Vs. <em>Fasciolopsis buski</em> y <em>Paragonimus mexicanus</em>:</strong> Indistinguible del huevo de <em>F. buski</em> (ausente en América). Frente a <em>Paragonimus</em> (65–85 µm), el huevo de <em>Fasciola</em> mide el doble (130–150 µm), tiene opérculo pequeño sin hombros y <strong>carece de engrosamiento abopercular</strong> ${c(1, 2, 3, 4)}.`,
            `<strong>"Huevos en tránsito" (pseudofascioliasis):</strong> Descartar falsos positivos tras ingesta de hígado infectado repitiendo el CPS tras 3 días de dieta libre de vísceras ${c(1, 3)}.`
          ]
        }
      ],
      bwDiagram: {
        title: "ESQUEMA DESCRIPTIVO ANATÓMICO — CICLO HETEROXENO CDC DPDx",
        src: "assets/fh_cdc_bw.png",
        alt: "Esquema oficial CDC DPDx de Fasciola hepatica: huevo sin embrionar en heces, miracidio en caracol Lymnaea, cercaria, metacercaria enquistada en plantas acuáticas y adultos en conductos biliares.",
        caption: "(1–3) Huevo → miracidio → caracol Lymnaea (esporoquiste/redia/cercaria) → (5) Metacercaria enquistada en berros (i) → (6–8) Migración hepática y adultos biliares. CDC DPDx [4]."
      },
      panelA: {
        heading: "APARTADO A: HUEVO OPERCULADO GIGANTE (130–150 µm)",
        items: [
          {
            tabLabel: "Huevo Operculado",
            title: "Huevo operculado de Fasciola hepatica (Fresco)",
            src: "assets/fh_huevo.png",
            description: "130–150 × 60–90 µm, amarillo-pardo, cáscara lisa delgada, masa vitelina sin embrionar y opérculo pequeño abierto en el polo superior (sin engrosamiento abopercular).",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      },
      panelB: {
        heading: "APARTADO B: FASE ADULTA (DUELA FOLIÁCEA REAL)",
        items: [
          {
            tabLabel: "Adultos (2–3 cm)",
            title: "Ejemplares adultos de Fasciola hepatica (Vista macroscópica)",
            src: "assets/fh_adulto.jpg",
            description: "Trematodos planos foliáceos (20–30 × 10–15 mm) de contorno en hoja con prominente cono cefálico anterior, \"hombros\" marcados y ventosas oral y ventral contiguas.",
            sourceNote: "Especímenes reales · Refs. [1][3][4]"
          }
        ]
      }
    },

    /* ======================================================================
       17 / 17 · PARAGONIMUS MEXICANUS
       ====================================================================== */
    {
      id: "teoria-t02",
      code: "T02",
      orderLabel: "17 / 17",
      group: "trematodos",
      groupLabel: "Trematodos",
      subgroup: "Trematoda",
      taxonBadge: "TREMATODO · PARAGONIMIDAE",
      title: "Paragonimus mexicanus",
      shortTitle: "17 / 17 · P. mexicanus",
      disease: "Paragonimiasis pulmonar (\"duela pulmonar mexicana\"; hemoptisis simulando tuberculosis)",
      accent: "carmine",
      section: "teoria",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterRow: {
        infectiveStage: "Metacercaria DESNUDA (~890 µm) en cangrejos/acociles crudos o en cebiche",
        diagnosticStage: "Huevo operculado dorado con hombros y engrosamiento abopercular (65–85 µm)",
        goldStandard: "Examen microscópico de esputo (y CPS en deglutidos) · Serología ELISA / Western blot",
        treatment: "Paso 4 · Clínica y Farmacología"
      },
      quickCards: [
        {
          label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
          html: `<strong>Adulto:</strong> 7–13 mm × 4–7.5 mm. <strong>${t("metacercaria", "Metacercaria")} desnuda:</strong> ~890 × 418 µm. <strong>Huevo operculado:</strong> <strong>65–85 × 40–50 µm</strong> (rango 70–100 × 45–60 µm) ${c(1, 3, 4)}.`
        },
        {
          label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
          html: `<strong>Sin dimorfismo (hermafrodita):</strong> 1 ovario lobulado y 2 testículos ramificados en el mismo gusano; suele establecerse <strong>por parejas</strong> dentro de cápsulas fibrosas pulmonares ${c(1, 3, 4)}.`
        },
        {
          label: "DATO CLAVE Y HOSPEDEROS INTERMEDIARIOS",
          html: `Ciclo ${t("polixeno", "heteroxeno")} con <strong>2 H. intermediarios</strong>: caracol <strong><em>Aroapyrgus</em></strong> + cangrejo de río (<em>Pseudothelphusa, Tehuana</em>). <strong>PERLA: metacercaria de <em>P. mexicanus</em> es DESNUDA (sin quiste)</strong> ${c(1, 2, 3, 4)}.`
        }
      ],
      leftBlocks: [
        {
          heading: "Descripción General, Hábitat y Patogenia",
          bullets: [
            `<strong>Migración transdiafragmática:</strong> Tras ingerir cangrejos crudos o en cebiche (el limón NO inactiva la metacercaria), los juveniles cruzan duodeno, peritoneo, <strong>perforan el diafragma</strong> y pleura para alojarse en <strong>parénquima pulmonar</strong> (ectópico: cerebro) ${c(1, 2, 3)}.`,
            `<strong>Patogenia pulmonar:</strong> Trayectos necrótico-hemorrágicos y derrame pleural exudativo; reacción granulomatosa forma <strong>cápsulas fibrosas quísticas peribronquiales</strong> con exudado achocolatado que se ulceran hacia bronquiolos → <strong>hemoptisis recurrente</strong> (diagnóstico diferencial obligado con tuberculosis pulmonar) ${c(1, 2, 3)}.`
          ]
        },
        {
          heading: "Morfología — Fase Adulta (Aspecto de Grano de Café)",
          bullets: [
            `<strong>Forma externa:</strong> Gusano plano grueso, carnoso y ovalado pardo-rojizo con aspecto macroscópico de <strong>grano de café (7–13 × 4–7.5 mm)</strong>, dorso convexo, cara ventral plana, tegumento espinoso, ventosa oral subterminal y acetábulo ecuatorial semejante (<strong>sin cono cefálico</strong>) ${c(1, 3, 4)}.`,
            `<strong>Anatomía interna:</strong> Ciegos intestinales sinuosos no ramificados, <strong>1 ovario lobulado anterior</strong>, <strong>2 testículos profundamente lobulados posteriores</strong> y glándulas vitelógenas laterales ${c(1, 2, 4)}.`
          ]
        },
        {
          heading: "Morfología — Fase de Resistencia y Diagnóstica (Huevo y Metacercaria)",
          bullets: [
            `<strong>Huevo en esputo/heces (65–85 × 40–50 µm):</strong> Ovoide amarillo-dorado/pardo, cáscara gruesa lisa, ${t("operculo", "opérculo")} <strong>ancho y aplanado con "hombros" bien marcados</strong> en un polo y <strong>engrosamiento característico en el polo opuesto (abopercular)</strong>; excretado sin embrionar ${c(1, 3, 4)}.`,
            `<strong>Metacercaria desnuda (~890 × 418 µm):</strong> A diferencia de <em>P. westermani</em> (enquistada), la de <em>P. mexicanus</em> carece de pared quística y repta libre en el cangrejo ${c(1, 4)}.`
          ]
        },
        {
          heading: "Diagnóstico Diferencial",
          bullets: [
            `<strong>Vs. <em>Fasciola hepatica</em> y <em>Diphyllobothrium latum</em>:</strong> Frente a <em>Fasciola</em> (130–150 µm, opérculo pequeño sin hombros ni engrosamiento), <em>Paragonimus</em> mide la mitad (65–85 µm), tiene <strong>hombros operculares prominentes y engrosamiento abopercular</strong>; <em>D. latum</em> (58–75 µm) solo muestra un diminuto botón abopercular sin hombros marcados ${c(1, 2, 3, 4)}.`
          ]
        }
      ],
      bwDiagram: {
        title: "ESQUEMA DESCRIPTIVO ANATÓMICO — CICLO CON 2 INTERMEDIARIOS CDC DPDx",
        src: "assets/pm_cdc_bw.jpg",
        alt: "Esquema oficial CDC DPDx de Paragonimus spp.: huevos en esputo y heces, miracidio en caracol de agua dulce, cercaria en cangrejo o acocil, ingestión de crustáceo crudo y adultos en cápsulas pulmonares.",
        caption: "(1–3) Huevos en esputo/heces → caracol acuático (Aroapyrgus) → (5) Cangrejo dulceacuícola con metacercaria (i) → (6–8) Migración transdiafragmática a pulmón. CDC DPDx [4]."
      },
      panelA: {
        heading: "APARTADO A: HUEVO OPERCULADO CON HOMBROS",
        items: [
          {
            tabLabel: "Huevo (Esputo / Heces)",
            title: "Huevo operculado de Paragonimus spp. (Microscopía)",
            src: "assets/pm_huevo.jpg",
            description: "Ovoide amarillo-dorado de cáscara gruesa con opérculo ancho y aplanado flanqueado por \"hombros\" prominentes y engrosamiento característico en el polo abopercular opuesto.",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      },
      panelB: {
        heading: "APARTADO B: FASE ADULTA (ANATOMÍA TEÑIDA)",
        items: [
          {
            tabLabel: "Adulto Teñido (Escala 1 mm)",
            title: "Trematodo adulto de Paragonimus spp. (Montaje teñido)",
            src: "assets/pm_adulto.jpg",
            description: "Cuerpo ovalado carnoso (aspecto de grano de café, sin cono cefálico): ventosa oral (OS), acetábulo ecuatorial (AC), ciegos (CE), ovario lobulado (OV), útero (UT), testículos lobulados (TE) y vesícula excretora (EB).",
            sourceNote: "Especimen teñido · Refs. [1][3][4]"
          }
        ]
      }
    }
  ];

  return {
    nematodos,
    cestodos,
    trematodos
  };
})();
