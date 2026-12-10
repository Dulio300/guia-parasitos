/* ==========================================================================
   DATOS CIENTÍFICOS VERIFICADOS — 02 TEORÍA: PROTOZOARIOS (01 / 17 a 11 / 17)
   Fuentes exclusivas: [1] Romero Cabello (2018), [2] Murray et al. (2017),
   [3] Becerril Flores (2019), [4] CDC DPDx (2024).
   ========================================================================== */

window.PARASITO_PROTOZOARIOS = (function () {
  function t(key, label) {
    return `<button type="button" class="term-link" data-term="${key}">${label}</button>`;
  }

  function c(...ids) {
    return ids
      .map((id) => `<button type="button" class="cite-link" data-cite="${id}">[${id}]</button>`)
      .join("");
  }

  return [
    /* ======================================================================
       01 / 17 · ENTAMOEBA HISTOLYTICA
       ====================================================================== */
    {
      id: "teoria-p01",
      code: "P01",
      orderLabel: "01 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      subgroup: "Sarcodina",
      taxonBadge: "PROTOZOARIO · SARCODINA",
      title: "Entamoeba histolytica",
      shortTitle: "01 / 17 · E. histolytica",
      disease: "Amebiasis intestinal (colitis amebiana) y absceso hepático amebiano",
      accent: "emerald",
      section: "teoria",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterRow: {
        infectiveStage: "Quiste maduro tetranucleado (vía fecal-oral)",
        diagnosticStage: "Trofozoíto hematófago / Quiste tetranucleado (10–20 µm)",
        goldStandard: "CPS / tricrómica + ELISA antígeno o PCR (diferencia de E. dispar)",
        treatment: "Paso 4 · Clínica y Farmacología"
      },
      quickCards: [
        {
          label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
          html: `<strong>Trofozoíto:</strong> 15–40 µm (invasivas tisulares hasta 50–60 µm; luminales 15–20 µm). <strong>Quiste:</strong> 10–20 µm (promedio 12–15 µm) ${c(1, 4)}.`
        },
        {
          label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
          html: `<strong>Sin dimorfismo sexual.</strong> Asexual por fisión binaria en ${t("trofozoito", "trofozoíto")}; 2 divisiones mitóticas en enquistamiento (4 núcleos); al desenquistar origina 8 trofozoítos ${c(1, 3)}.`
        },
        {
          label: "QUISTE / FORMA DE RESISTENCIA",
          html: `${t("quiste", "Quiste")} maduro tetranucleado de pared lisa de quitina, resistente a desecación y cloración habitual. Ciclo ${t("monoxeno", "monoxeno")} fecal-oral ${c(1, 3, 4)}.`
        }
      ],
      leftBlocks: [
        {
          heading: "Descripción General, Hábitat y Patogenia",
          bullets: [
            `<strong>Hábitat y tropismo:</strong> Luz y mucosa de intestino grueso (ciego, colon ascendente, rectosigmoide); por vénulas submucosas vía portal alcanza <strong>hígado</strong> (lóbulo derecho), pulmón o encéfalo ${c(1, 2, 3)}.`,
            `<strong>Patogenia molecular:</strong> Adhesión por <strong>Lectina Gal/GalNAc</strong> (260 kDa, unión a MUC2 e inhibición de C5b-9); citólisis dependiente de contacto por ${t("amebaporos", "amebaporos")} A, B y C; <strong>cisteína-proteasas</strong> (EhCP1/2/5) degradan matriz e IgA/IgG; <strong>úlcera en "botón de camisa"</strong> (cuello estrecho y base submucosa ancha) ${c(1, 2, 3)}.`
          ]
        },
        {
          heading: "Morfología — Fase Vegetativa (Trofozoíto)",
          bullets: [
            `<strong>Forma y motilidad:</strong> Pleomórfico ameboide con ectoplasma hialino refringente bien diferenciado del endoplasma; seudópodo digitiforme único amplio con desplazamiento <strong>unidireccional rápido progresivo</strong> ${c(1, 3, 4)}.`,
            `<strong>Núcleo y endoplasma:</strong> Núcleo único esférico (3–5 µm) con ${t("cariosoma", "cariosoma")} central puntiforme y cromatina periférica fina uniforme ("rueda de carreta"); endoplasma en "vidrio esmerilado" con ${t("eritrofagocitosis", "eritrofagocitosis")} en formas invasivas ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Morfología — Fase de Resistencia (Quiste)",
          bullets: [
            `<strong>Cubierta y núcleos:</strong> Esférico u ovalado (12–15 µm) con pared lisa de quitina; el quiste maduro posee <strong>4 núcleos</strong> con cariosoma central puntiforme y cromatina periférica regular ${c(1, 3, 4)}.`,
            `<strong>Inclusiones (inmaduros 1–2 núcleos):</strong> Vacuola de glucógeno difusa (caoba con Lugol) y ${t("cuerpos_cromatoidales", "cuerpos cromatoidales")} en forma de <strong>barra o cigarro de extremos romos/redondeados</strong> ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Diagnóstico Diferencial",
          bullets: [
            `<strong><em>E. dispar</em> / <em>E. moshkovskii</em>:</strong> Morfológicamente indistinguibles al microscopio; el único criterio óptico confirmatorio de <em>E. histolytica</em> es la <strong>eritrofagocitosis</strong> (si falta, ELISA antigénico o PCR) ${c(1, 2, 4)}.`,
            `<strong><em>Entamoeba coli</em> (comensal):</strong> Quiste mayor (15–25 µm) con <strong>8 núcleos</strong>, cariosoma grande excéntrico, cromatina gruesa irregular y cuerpos cromatoidales astillados en aguja; trofozoíto lento sin eritrofagocitosis ${c(1, 3, 4)}.`
          ]
        }
      ],
      bwDiagram: {
        title: "ESQUEMA DESCRIPTIVO ANATÓMICO — CICLO Y MORFOLOGÍA CDC (B&W)",
        src: "assets/eh_cdc_bw.png",
        alt: "Esquema lineal CDC en blanco y negro de Entamoeba histolytica: desenquistamiento, trofozoíto, multiplicación y quistes.",
        caption: "Desenquistamiento (3) → Trofozoíto (4) → Multiplicación → Quistes tetranucleados (5). CDC DPDx [4]."
      },
      panelA: {
        heading: "APARTADO A: QUISTE / ESTADIO DE RESISTENCIA",
        items: [
          {
            tabLabel: "Quiste Maduro",
            title: "Quiste maduro de E. histolytica (Tricrómica / Hematoxilina)",
            src: "assets/eh_quiste_mad.png",
            description: "Esférico (10–20 µm, media 12–15 µm), pared lisa de quitina. Núcleos con cariosoma central puntiforme y cromatina periférica fina regular. Estadio infectante y diagnóstico.",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Quiste Inmaduro",
            title: "Quiste inmaduro de E. histolytica (Tricrómica)",
            src: "assets/eh_quiste_inm.png",
            description: "Muestra 2 núcleos con cariosoma central (flechas negras) y prominente cuerpo cromatoidal en forma de barra/cigarro con extremos romos redondeados (flecha roja).",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      },
      panelB: {
        heading: "APARTADO B: TROFOZOÍTO / FASE VEGETATIVA",
        items: [
          {
            tabLabel: "Trofozoíto Hematófago",
            title: "Trofozoíto invasivo con eritrofagocitosis (Tricrómica)",
            src: "assets/eh_trof_hema.png",
            description: "Trofozoíto invasivo con eritrocitos ingeridos intracitoplasmáticos (eritrofagocitosis): único rasgo óptico que distingue a E. histolytica de E. dispar en microscopía.",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Trofozoíto Típico",
            title: "Trofozoíto de E. histolytica (Tricrómica)",
            src: "assets/eh_trof.png",
            description: "15–40 µm, pleomórfico ameboide con ectoplasma claro, endoplasma finamente granular y núcleo único en \"rueda de carreta\" (cariosoma central puntiforme).",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      }
    },

    /* ======================================================================
       02 / 17 · GIARDIA DUODENALIS
       ====================================================================== */
    {
      id: "teoria-p02",
      code: "P02",
      orderLabel: "02 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      subgroup: "Mastigophora",
      taxonBadge: "PROTOZOARIO · MASTIGOPHORA",
      title: "Giardia duodenalis",
      shortTitle: "02 / 17 · G. duodenalis",
      disease: "Giardiasis (sin. G. lamblia, G. intestinalis; diarrea malabsortiva y esteatorrea)",
      accent: "emerald",
      section: "teoria",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterRow: {
        infectiveStage: "Quiste ovalado tetranucleado (dosis baja: 10–25 quistes)",
        diagnosticStage: "Quiste ovalado (8–14 µm) y Trofozoíto piriforme binucleado",
        goldStandard: "CPS seriado (3 muestras) / ELISA antigénico o DFA en heces",
        treatment: "Paso 4 · Clínica y Farmacología"
      },
      quickCards: [
        {
          label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
          html: `<strong>Trofozoíto:</strong> 10–20 µm largo × 5–15 µm ancho. <strong>Quiste:</strong> 8–19 µm largo (habitualmente 8–14 µm) × 7–10 µm ancho ${c(1, 3, 4)}.`
        },
        {
          label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
          html: `<strong>Sin dimorfismo sexual.</strong> Fisión binaria longitudinal en trofozoíto; 1 quiste tetranucleado origina <strong>2 trofozoítos binucleados</strong> al desenquistar en duodeno ${c(1, 3, 4)}.`
        },
        {
          label: "QUISTE / FORMA DE RESISTENCIA",
          html: `${t("quiste", "Quiste")} ovalado de doble pared lisa, altamente resistente a cloración convencional; dosis infectante muy baja (<strong>10–25 quistes</strong>). Ciclo ${t("monoxeno", "monoxeno")} zoonótico (ensamblajes A y B) ${c(1, 2, 4)}.`
        }
      ],
      leftBlocks: [
        {
          heading: "Descripción General, Hábitat y Patogenia",
          bullets: [
            `<strong>Hábitat:</strong> Intestino delgado proximal (<strong>duodeno y yeyuno</strong>), firmemente adherido al borde en cepillo de enterocitos <strong>sin invadir mucosa ni submucosa</strong> ${c(1, 2, 3)}.`,
            `<strong>Patogenia:</strong> ${t("disco_suctorio", "Disco suctorio ventral")} (tubulina y giardinas) forma "alfombra" mecánica que bloquea absorción lipídica; atrofia vellositaria, apoptosis (caspasa-3), ruptura de uniones estrechas (<strong>ZO-1</strong>), deficiencia secundaria de <strong>disacaridasas</strong> (lactasa → intolerancia y esteatorrea) y evasión inmune por ${t("vsp", "variación antigénica (VSP)")} ${c(1, 2, 3)}.`
          ]
        },
        {
          heading: "Morfología — Fase Vegetativa (Trofozoíto)",
          bullets: [
            `<strong>Forma y flagelos:</strong> Piriforme (pera/lágrima), <strong>simetría bilateral</strong>, dorso convexo y cara ventral cóncava con disco suctorio; <strong>4 pares de flagelos</strong> (${t("undulipodio", "undulipodios")}) con motilidad errática giratoria <strong>"en hoja que cae"</strong> ${c(1, 3, 4)}.`,
            `<strong>Estructuras internas:</strong> 2 núcleos ovalados simétricos en tercio anterior con cariosoma central grande sin cromatina periférica, 2 axonemas longitudinales y 2 cuerpos medianos curvos en coma (aspecto de <strong>"cara sonriente"</strong>) ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Morfología — Fase de Resistencia (Quiste)",
          bullets: [
            `<strong>Cubierta:</strong> Ovalado/elipsoidal de doble pared lisa refringente; en tinción tricrómica el citoplasma se retrae dejando un característico <strong>halo claro periférico</strong> ${c(1, 3, 4)}.`,
            `<strong>Contenido interno:</strong> 2 a 4 núcleos (4 en maduro, agrupados hacia un polo), fibrillas longitudinales diagonales (axonemas) y 2 cuerpos medianos en garra o barra corta ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Diagnóstico Diferencial",
          bullets: [
            `<strong>No confundir con <em>Chilomastix mesnili</em> (comensal):</strong> Su trofozoíto es <strong>asimétrico</strong> con extremo posterior en espiral, posee solo <strong>1 núcleo</strong>, citostoma prominente y carece de disco suctorio ${c(1, 3, 4)}.`,
            `<strong>Quiste de <em>C. mesnili</em>:</strong> Mide 6–10 µm con morfología típica en <strong>limón o pera</strong> con protuberancia hialina anterior, 1 solo núcleo y citostoma curvo en cayado (nunca 4 núcleos ni axonemas paralelos) ${c(1, 3, 4)}.`
          ]
        }
      ],
      bwDiagram: {
        title: "ESQUEMA DESCRIPTIVO ANATÓMICO — CICLO Y MORFOLOGÍA CDC (B&W)",
        src: "assets/gd_cdc_bw.png",
        alt: "Esquema lineal CDC en blanco y negro de Giardia duodenalis: quiste, trofozoítos, fisión binaria longitudinal y enquistamiento.",
        caption: "Quiste → Trofozoítos piriformes (3) → Fisión binaria longitudinal (4) → Enquistamiento (5). CDC DPDx [4]."
      },
      panelA: {
        heading: "APARTADO A: QUISTE / ESTADIO DE RESISTENCIA",
        items: [
          {
            tabLabel: "Lugol / Fresco",
            title: "Quiste de Giardia duodenalis (Montaje con Lugol)",
            src: "assets/gd_quiste_lugol.png",
            description: "Ovalado (8–14 × 7–10 µm), pared lisa refringente, fibrillas internas longitudinales (axonemas) y núcleos agrupados hacia un polo.",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Tricrómica",
            title: "Quiste de Giardia duodenalis (Tinción Tricrómica)",
            src: "assets/gd_quiste_tricromica.png",
            description: "Contorno elipsoidal con halo claro de retracción entre pared quística y citoplasma; se distinguen núcleos polares, axonemas y cuerpos medianos.",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      },
      panelB: {
        heading: "APARTADO B: TROFOZOÍTO / FASE VEGETATIVA",
        items: [
          {
            tabLabel: "Tricrómica",
            title: "Trofozoítos de Giardia duodenalis (Tinción Tricrómica)",
            src: "assets/gd_trof_tricromica.png",
            description: "10–20 µm, forma piriforme con simetría bilateral, 2 núcleos anteriores con cariosoma central y cuerpos medianos (\"cara sonriente\").",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Giemsa / Flagelos",
            title: "Trofozoítos de Giardia duodenalis mostrando flagelos (Giemsa)",
            src: "assets/gd_trof_giemsa.png",
            description: "Evidencia los 4 pares de flagelos (anteriores, laterales, ventrales y caudales), disco suctorio ventral y los 2 núcleos simétricos.",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      }
    },

    /* ======================================================================
       03 / 17 · CRYPTOSPORIDIUM SPP.
       ====================================================================== */
    {
      id: "teoria-p03",
      code: "P03",
      orderLabel: "03 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      subgroup: "Sporozoa / Apicomplexa",
      taxonBadge: "PROTOZOARIO · SPOROZOA / APICOMPLEXA",
      title: "Cryptosporidium spp.",
      shortTitle: "03 / 17 · Cryptosporidium",
      disease: "Criptosporidiosis (C. hominis / C. parvum; diarrea acuosa secretora grave en inmunocomprometidos)",
      accent: "emerald",
      section: "teoria",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterRow: {
        infectiveStage: "Ooquiste esporulado de pared gruesa (4.2–5.4 µm, ya maduro)",
        diagnosticStage: "Ooquiste ácido-alcohol resistente (4.2–5.4 µm, 4 esporozoítos)",
        goldStandard: "Tinción Ziehl-Neelsen modificado / Kinyoun · DFA / ELISA / PCR",
        treatment: "Paso 4 · Clínica y Farmacología"
      },
      quickCards: [
        {
          label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
          html: `<strong>Ooquiste esporulado:</strong> 4–6 µm (rango exacto CDC: <strong>4.2–5.4 µm</strong>, el coccidio intestinal más pequeño). <strong>Trofozoíto/Meronte:</strong> 2–5 µm ${c(1, 3, 4)}.`
        },
        {
          label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
          html: `Ciclo ${t("monoxeno", "monoxeno")} con alternancia asexual (${t("esquizogonia", "merogonia")}: merontes tipo I y II) y sexual (gametogonia en enterocito: microgamontes ♂ y macrogamontes ♀ → esporulación <em>in situ</em>) ${c(1, 2, 4)}.`
        },
        {
          label: "OOQUISTE / FORMA DE RESISTENCIA",
          html: `${t("quiste", "Ooquiste")} esporulado de pared gruesa (80%), eliminado <strong>inmediatamente infectante</strong> y altamente resistente al cloro en agua potable y albercas ${c(1, 2, 3, 4)}.`
        }
      ],
      leftBlocks: [
        {
          heading: "Descripción General, Hábitat y Patogenia",
          bullets: [
            `<strong>Ubicación única:</strong> <strong>Intracelular pero extracitoplasmática</strong> dentro de vacuola parasitófora en borde en cepillo de íleon y yeyuno; en inmunodeprimidos disemina a vía biliar (colangitis esclerosante) y respiratoria ${c(1, 2, 3)}.`,
            `<strong>Patogenia:</strong> Invasión apical (<strong>GP900, TRAP-C1</strong>) + ${t("organelo_alimentador", "organelo alimentador")} multilamelar; atrofia vellositaria y secreción neta de Cl⁻/agua (diarrea secretora); <strong>autoinfección interna</strong> por ooquistes de pared delgada (20%) y merontes tipo I; control dependiente de <strong>T CD4+ / IFN-γ</strong> (grave si CD4 &lt; 100/µL) ${c(1, 2, 3, 4)}.`
          ]
        },
        {
          heading: "Morfología — Fase Intracelular (Trofozoíto y Merontes)",
          bullets: [
            `<strong>Estadios móviles invasivos:</strong> Esporozoítos y merozoítos fusiformes con complejo apical y desplazamiento por deslizamiento (<em>gliding</em>), sin flagelos ni cilios ${c(1, 2, 4)}.`,
            `<strong>Aspecto histológico:</strong> Trofozoítos esféricos (2–5 µm) y merontes alojados bajo la membrana apical pero fuera del citosol; al microscopio óptico forman <strong>"cuentas de rosario"</strong> sobre las microvellosidades ${c(1, 2, 3, 4)}.`
          ]
        },
        {
          heading: "Morfología — Fase de Resistencia (Ooquiste)",
          bullets: [
            `<strong>Estructura:</strong> Esférico u ovoide diminuto (4.2–5.4 µm), pared lisa doble (gruesa excretada; delgada autoinfectante), con <strong>4 esporozoítos desnudos</strong> (sin esporoquistes) y cuerpo residual granular ${c(1, 3, 4)}.`,
            `<strong>Tinción diagnóstica:</strong> En <strong>Ziehl-Neelsen modificado / Kinyoun</strong> se tiñe de <strong>rojo brillante a magenta</strong> sobre fondo azul o verde (ácido-alcohol resistente) ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Diagnóstico Diferencial",
          bullets: [
            `<strong><em>Cyclospora cayetanensis</em>:</strong> Mide <strong>8–10 µm</strong> (el doble), se excreta sin esporular, tinción BAAR variable ("fantasmas") y presenta autofluorescencia UV azul/verde ${c(1, 2, 4)}.`,
            `<strong><em>Cystoisospora belli</em> y levaduras:</strong> <em>C. belli</em> es elipsoidal gigante (20–33 × 10–19 µm, 2 esporoquistes × 4 esporozoítos); levaduras (<em>Candida</em>, 4–6 µm) muestran gemación y <strong>NO son ácido-alcohol resistentes</strong> ${c(1, 2, 4)}.`
          ]
        }
      ],
      bwDiagram: {
        title: "ESQUEMA DESCRIPTIVO ANATÓMICO — CICLO ASEXUAL, AUTOINFECCIÓN Y SEXUAL CDC (B&W)",
        src: "assets/cr_cdc_bw.png",
        alt: "Esquema lineal CDC en blanco y negro de Cryptosporidium spp. mostrando ciclo asexual, autoinfección con ooquiste de pared delgada y ciclo sexual.",
        caption: "Merontes I/II (ciclo asexual), gametogonia (ciclo sexual) y autoinfección por ooquistes de pared delgada. CDC DPDx [4]."
      },
      panelA: {
        heading: "APARTADO A: OOQUISTE / FORMA DE RESISTENCIA (BAAR)",
        items: [
          {
            tabLabel: "Ziehl-Neelsen Mod.",
            title: "Ooquistes de Cryptosporidium spp. (Ziehl-Neelsen modificado)",
            src: "assets/cr_ooquiste_zn.png",
            description: "Ooquistes esféricos de 4.2–5.4 µm teñidos en rojo brillante sobre fondo azul; contienen 4 esporozoítos desnudos y cuerpo residual granular.",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Kinyoun (Fondo Verde)",
            title: "Ooquistes de Cryptosporidium spp. (Kinyoun modificado)",
            src: "assets/cr_ooquiste_kinyoun.png",
            description: "Ooquistes ácido-alcohol resistentes teñidos en magenta/rojo intenso sobre contraste verde (4–6 µm), inmediatamente infectantes al excretarse.",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      },
      panelB: {
        heading: "APARTADO B: FASE INTRACELULAR (HISTOPATOLOGÍA H&E)",
        items: [
          {
            tabLabel: "Biopsia Intestinal (H&E)",
            title: "Histopatología de criptosporidiosis intestinal (H&E)",
            src: "assets/cr_histopatologia.jpg",
            description: "Corte histológico intestinal (H&E): múltiples organismos basófilos esféricos (2–5 µm) adheridos al borde en cepillo apical en vacuola intracelular extracitoplasmática (\"cuentas de rosario\").",
            sourceNote: "Histopatología H&E · Refs. [1][2][4]"
          }
        ]
      }
    },

    /* ======================================================================
       04 / 17 · BALANTIOIDES COLI
       ====================================================================== */
    {
      id: "teoria-p04",
      code: "P04",
      orderLabel: "04 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      subgroup: "Ciliophora",
      taxonBadge: "PROTOZOARIO · CILIOPHORA",
      title: "Balantioides coli",
      shortTitle: "04 / 17 · B. coli",
      disease: "Balantidiasis (antes Balantidium coli; disentería balantidiana y úlceras colónicas)",
      accent: "emerald",
      section: "teoria",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterRow: {
        infectiveStage: "Quiste esférico de doble pared gruesa (zoonosis porcina)",
        diagnosticStage: "Trofozoíto ciliado gigante (40–200 µm) / Quiste (40–70 µm)",
        goldStandard: "Examen coproparasitoscópico en fresco (10×) / Lugol",
        treatment: "Paso 4 · Clínica y Farmacología"
      },
      quickCards: [
        {
          label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
          html: `<strong>Trofozoíto:</strong> <strong>40–200 µm × 30–70 µm</strong> (protozoario más grande que parasita al humano; visible a 10×). <strong>Quiste:</strong> 40–70 µm (rango 40–65 µm) ${c(1, 3, 4)}.`
        },
        {
          label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
          html: `<strong>Sin dimorfismo sexual.</strong> Asexual por <strong>fisión binaria transversal</strong> y sexual por ${t("conjugacion", "conjugación")} (intercambio micronuclear entre 2 trofozoítos) ${c(1, 3, 4)}.`
        },
        {
          label: "QUISTE / FORMA DE RESISTENCIA",
          html: `${t("quiste", "Quiste")} esférico gigante de doble pared gruesa resistente al ambiente. Ciclo ${t("monoxeno", "monoxeno")} zoonótico; el <strong>cerdo</strong> es el reservorio natural principal ${c(1, 2, 3, 4)}.`
        }
      ],
      leftBlocks: [
        {
          heading: "Descripción General, Hábitat y Patogenia",
          bullets: [
            `<strong>Hábitat:</strong> <strong>Único ciliado patógeno humano</strong>; habita luz, mucosa y submucosa de intestino grueso (ciego y rectosigmoide) ${c(1, 2, 3)}.`,
            `<strong>Patogenia:</strong> Secreta <strong>hialuronidasa</strong> (hidroliza ácido hialurónico conectivo) + acción mecánica abrasiva de cilios y gran masa; produce úlceras colónicas amplias de cuello estrecho y base ancha (riesgo de perforación). Factores predisponentes: aclorhidria, desnutrición, alcoholismo o inmunodepresión ${c(1, 3)}.`
          ]
        },
        {
          heading: "Morfología — Fase Vegetativa (Trofozoíto)",
          bullets: [
            `<strong>Cobertura y motilidad:</strong> Ovoide/piriforme gigante tapizado por hileras longitudinales de cilios cortos (${t("undulipodio", "undulipodios")}) con <strong>motilidad rotatoria rápida en línea recta</strong>; hendidura cónica anterior (${t("citostoma", "citostoma")}) y poro excretor posterior (<strong>citopigio</strong>) ${c(1, 3, 4)}.`,
            `<strong>Dualidad nuclear diagnóstica:</strong> Enorme ${t("macronucleo", "macronúcleo")} arriñonado/reniforme (en forma de frijol) + pequeño <strong>micronúcleo</strong> esférico en su concavidad + 2 vacuolas contráctiles ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Morfología — Fase de Resistencia (Quiste)",
          bullets: [
            `<strong>Cubierta y tamaño:</strong> Esférico u ovoide de gran calibre (<strong>40–70 µm</strong>), delimitado por una doble pared gruesa refringente muy resistente ${c(1, 3, 4)}.`,
            `<strong>Contenido:</strong> Conserva claramente visible el <strong>macronúcleo en forma de frijol</strong>; en quistes recién formados todavía pueden observarse cilios latiendo dentro de la pared ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Diagnóstico Diferencial",
          bullets: [
            `<strong>Huevos de helmintos a 10×:</strong> Por su gran tamaño (40–70 µm), el quiste puede confundirse con huevos de <em>Ascaris</em> decorticado o <em>Taenia</em> → confirmar el <strong>macronúcleo arriñonado</strong> y ausencia de embrión hexacanto o blastómeros ${c(1, 3, 4)}.`,
            `<strong>Ciliados coprófilos de vida libre (<em>Paramecium</em>):</strong> Contaminantes de agua en heces viejas; carecen del citostoma cónico típico de <em>B. coli</em> y no sobreviven a 37 °C ${c(1, 3, 4)}.`
          ]
        }
      ],
      bwDiagram: {
        title: "ESQUEMA DESCRIPTIVO ANATÓMICO — CICLO Y MORFOLOGÍA CDC (B&W)",
        src: "assets/bc_cdc_bw.png",
        alt: "Esquema lineal CDC en blanco y negro de Balantioides coli: quiste, trofozoíto ciliado, fisión binaria transversal y enquistamiento.",
        caption: "Quiste → Trofozoíto ciliado (3) → Fisión binaria transversal (4) → Enquistamiento (5). CDC DPDx [4]."
      },
      panelA: {
        heading: "APARTADO A: QUISTE / ESTADIO DE RESISTENCIA",
        items: [
          {
            tabLabel: "Quiste en Fresco",
            title: "Quiste de Balantioides coli (Montaje directo en fresco)",
            src: "assets/bc_quiste.png",
            description: "Esférico gigante (40–70 µm) con doble pared gruesa refringente y macronúcleo arriñonado interno visible; estadio infectante excretado en heces.",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      },
      panelB: {
        heading: "APARTADO B: TROFOZOÍTO / FASE VEGETATIVA",
        items: [
          {
            tabLabel: "Trofozoíto (Lugol)",
            title: "Trofozoíto de Balantioides coli (Montaje con Lugol)",
            src: "assets/bc_trof.png",
            description: "Ovoide gigante (40–200 µm) completamente rodeado de cilios cortos; destacan el citostoma anterior y el gran macronúcleo reniforme central.",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      }
    },

    /* ======================================================================
       05 / 17 · BLASTOCYSTIS SP.
       ====================================================================== */
    {
      id: "teoria-p05",
      code: "P05",
      orderLabel: "05 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      subgroup: "Stramenopiles (Chromista)",
      taxonBadge: "STRAMENOPILES · REINO CHROMISTA",
      title: "Blastocystis sp.",
      shortTitle: "05 / 17 · Blastocystis sp.",
      disease: "Blastocistosis (complejo genético de subtipos ST1–ST17+; diarrea, dolor abdominal y disbiosis)",
      accent: "emerald",
      section: "teoria",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterRow: {
        infectiveStage: "Quiste de pared gruesa multicapa (3–5 µm)",
        diagnosticStage: "Forma vacuolar en \"anillo de sello\" (8–10 µm; >5/campo 40×)",
        goldStandard: "CPS directo / Lugol / tinción tricrómica · PCR (subtipificación)",
        treatment: "Paso 4 · Clínica y Farmacología"
      },
      quickCards: [
        {
          label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
          html: `<strong>Forma vacuolar:</strong> 5–40 µm (habitualmente <strong>8–10 µm</strong>). <strong>Quiste:</strong> 3–10 µm (usualmente 3–5 µm). <strong>Granular:</strong> 10–60 µm. <strong>Ameboide:</strong> 10–15 µm ${c(1, 3, 4)}.`
        },
        {
          label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
          html: `<strong>Sin dimorfismo sexual.</strong> Asexual principalmente por <strong>fisión binaria</strong> (también plasmotomía, esquizogonia y endodiogenia en cultivos) ${c(1, 3, 4)}.`
        },
        {
          label: "QUISTE / FORMA DE RESISTENCIA",
          html: `${t("quiste", "Quiste")} diminuto de pared gruesa multicapa (3–5 µm), resistente al ambiente y pH gástrico. Transmisión fecal-oral con potencial zoonótico ${c(1, 3, 4)}.`
        }
      ],
      leftBlocks: [
        {
          heading: "Descripción General, Hábitat y Patogenia",
          bullets: [
            `<strong>Taxonomía y hábitat:</strong> Protista anaerobio estricto pleomórfico del grupo <strong>Stramenopiles</strong> (Reino <em>Chromista</em>); reside en luz y mucosa de intestino grueso (ciego y colon) sin invasión profunda ${c(1, 3, 4)}.`,
            `<strong>Patogenia:</strong> Patogenicidad dependiente de subtipos (<strong>ST1, ST3, ST4</strong>) y carga (&gt; 5 formas/campo 40×); <strong>cisteína-proteasas</strong> escinden IgA secretora; induce apoptosis por caspasas, reorganización de actina F, ruptura de uniones estrechas (<strong>ocludina y ZO-1</strong>), liberación de <strong>IL-8</strong> y disbiosis ${c(1, 3)}.`
          ]
        },
        {
          heading: "Morfología — Fase Vegetativa (Vacuolar y Variantes)",
          bullets: [
            `<strong>Pleomorfismo (inmóvil):</strong> Sin flagelos ni cilios en cepas humanas; exhibe 4 morfologías clásicas: <strong>vacuolar</strong> (predominante en heces frescas), <strong>granular</strong> (en cultivos), <strong>ameboide</strong> (asociada a diarrea) y quística ${c(1, 3, 4)}.`,
            `<strong>Forma vacuolar (cuerpo central):</strong> Enorme vacuola central refringente que ocupa hasta el <strong>90% del volumen celular</strong>, desplazando el citoplasma a un anillo periférico delgado con <strong>1–6 núcleos pequeños</strong> (aspecto de <strong>"anillo de sello"</strong>) ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Morfología — Fase de Resistencia (Quiste)",
          bullets: [
            `<strong>Cubierta:</strong> Esférico u ovoide muy pequeño (<strong>3–5 µm</strong>), delimitado por una pared gruesa multicapa (a menudo rodeada por una capa fibrilar externa laxa) ${c(1, 3, 4)}.`,
            `<strong>Contenido interno:</strong> Carece de vacuola central grande; alberga <strong>1 a 4 núcleos</strong>, pequeños depósitos de glucógeno/lípidos y orgánulos similares a mitocondrias ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Diagnóstico Diferencial",
          bullets: [
            `<strong>Quistes amebianos y artefactos:</strong> No confundir formas vacuolares pequeñas (8–10 µm) con quistes de <em>Entamoeba</em> spp., <em>Endolimax nana</em>, gotas de grasa o leucocitos degenerados ${c(1, 3, 4)}.`,
            `<strong>Clave óptica:</strong> En tricrómica y Lugol, <em>Blastocystis</em> muestra su típica gran vacuola central homogénea rodeada por un halo citoplasmático estrecho con núcleos periféricos en <strong>"anillo de sello"</strong> ${c(1, 3, 4)}.`
          ]
        }
      ],
      bwDiagram: {
        title: "ESQUEMA DESCRIPTIVO ANATÓMICO — MORFOLOGÍAS CDC (B&W)",
        src: "assets/bl_cdc_bw.png",
        alt: "Esquema lineal CDC en blanco y negro de Blastocystis sp.: forma de quiste, vacuolar, fisión binaria, granular y ameboide.",
        caption: "Espectro pleomórfico: Forma de quiste · Forma vacuolar · Fisión binaria · Forma granular* · Forma ameboide*. CDC DPDx [4]."
      },
      panelA: {
        heading: "APARTADO A: QUISTE / FORMA DE RESISTENCIA",
        items: [
          {
            tabLabel: "Quiste (Lugol)",
            title: "Quistes de Blastocystis sp. (Montaje con Lugol)",
            src: "assets/bl_quiste.png",
            description: "Formas quísticas pequeñas (3–5 µm) esféricas de pared gruesa multicapa sin vacuola central grande; fase infectante resistente al pH gástrico.",
            sourceNote: "CDC DPDx / Atlas PDF [4]"
          }
        ]
      },
      panelB: {
        heading: "APARTADO B: FORMA VACUOLAR Y VARIANTES",
        items: [
          {
            tabLabel: "Vacuolar (Tricrómica)",
            title: "Formas vacuolares de Blastocystis sp. (Tinción Tricrómica)",
            src: "assets/bl_vacuolar.png",
            description: "Enorme vacuola central (rojo-púrpura) ocupando ~90% de la célula con halo periférico delgado y núcleos en el borde (\"anillo de sello\").",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Fisión Binaria",
            title: "Blastocystis sp. en fisión binaria (Lugol)",
            src: "assets/bl_fision.png",
            description: "División asexual principal en dos células hijas simétricas observada en muestras fecales y cultivos.",
            sourceNote: "Atlas PDF [3][4]"
          },
          {
            tabLabel: "Forma Granular",
            title: "Forma granular de Blastocystis sp. (Lugol)",
            src: "assets/bl_granular.png",
            description: "Abundantes gránulos metabólicos y lipídicos dentro del citoplasma y la vacuola central (1–4 núcleos); frecuente en cultivos.",
            sourceNote: "Atlas PDF [3][4]"
          }
        ]
      }
    },

    /* ======================================================================
       06 / 17 · TRYPANOSOMA CRUZI
       ====================================================================== */
    {
      id: "teoria-p06",
      code: "P06",
      orderLabel: "06 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      subgroup: "Mastigophora",
      taxonBadge: "PROTOZOARIO · MASTIGOPHORA",
      title: "Trypanosoma cruzi",
      shortTitle: "06 / 17 · T. cruzi",
      disease: "Enfermedad de Chagas (tripanosomiasis americana; miocardiopatía y megavísceras)",
      accent: "emerald",
      section: "teoria",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterRow: {
        infectiveStage: "Tripomastigote metacíclico (en heces de triatomino)",
        diagnosticStage: "Tripomastigote sanguíneo (aguda) / Serología IgG × 2 (crónica)",
        goldStandard: "Frotis/gota gruesa o Strout (aguda); ≥2 pruebas serológicas (crónica)",
        treatment: "Paso 4 · Clínica y Farmacología"
      },
      quickCards: [
        {
          label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
          html: `<strong>Tripomastigote:</strong> 12–30 µm (media 15–20 µm). <strong>Amastigote:</strong> 1.5–4 µm (rango 2–5 µm). <strong>Epimastigote:</strong> 15–25 µm ${c(1, 3, 4)}.`
        },
        {
          label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
          html: `<strong>Sin dimorfismo sexual.</strong> Fisión binaria longitudinal <strong>exclusiva de amastigotes</strong> (células mamífero) y <strong>epimastigotes</strong> (vector); el tripomastigote sanguíneo <strong>NO se divide</strong> ${c(1, 3, 4)}.`
        },
        {
          label: "FORMA DE RESISTENCIA (SIN QUISTE)",
          html: `<strong>No forma quistes verdaderos.</strong> Los cúmulos intracelulares de amastigotes son ${t("pseudoquiste", "pseudoquistes")} sin pared parasitaria. Ciclo ${t("polixeno", "heteroxeno")} (triatominos: <em>Triatoma, Rhodnius, Meccus</em>) ${c(1, 2, 3, 4)}.`
        }
      ],
      leftBlocks: [
        {
          heading: "Descripción General, Hábitat y Patogenia",
          bullets: [
            `<strong>Hábitat y transmisión:</strong> Sangre (tripomastigotes) y citoplasma celular (amastigotes) con tropismo por <strong>cardiomiocitos</strong>, músculo liso digestivo y glía. Linajes TcI–TcVI (<strong>TcI</strong> predomina en México); transmisión por deyecciones de triatominos, transfusión, trasplante, congénita y oral ${c(1, 2, 3)}.`,
            `<strong>Patogenia aguda y crónica:</strong> Escape lisosomal por hemolisina <strong>Tc-TOX</strong> y trans-sialidasas → rotura celular (chagoma / <strong>signo de Romaña</strong>). Fase crónica: inflamación CD8+ y autoinmunidad por <strong>mimetismo molecular</strong> (vs. miosina cardíaca), denervación de plexos de <strong>Auerbach y Meissner</strong> (megaesófago/megacolon) y fibrosis miocárdica ${c(1, 2, 3)}.`
          ]
        },
        {
          heading: "Morfología — Fase Circulante y Vectorial (Tripomastigote y Epimastigote)",
          bullets: [
            `<strong>Tripomastigote sanguíneo:</strong> Fusiforme alargado con curvatura clásica en <strong>"C" o "S"</strong> en Giemsa, membrana ondulante estrecha con pocas ondas, flagelo libre anterior, núcleo central ovalado y ${t("cinetoplasto", "cinetoplasto")} <strong>voluminoso posterior/subterminal</strong> (sobresale del borde) ${c(1, 3, 4)}.`,
            `<strong>Epimastigote (vector/cultivo):</strong> Estadio replicativo fusiforme (15–25 µm) en intestino medio del triatomino, con <strong>cinetoplasto anterior al núcleo</strong> y membrana ondulante corta ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Morfología — Fase Tisular (Amastigote)",
          bullets: [
            `<strong>Estructura intracelular:</strong> Esférico u ovoide (<strong>1.5–4 µm</strong>), inmóvil y sin flagelo libre, agrupado en <strong>nidos o pseudoquistes</strong> dentro de fibras miocárdicas y músculo liso ${c(1, 3, 4)}.`,
            `<strong>Organelos diagnósticos:</strong> Núcleo grande excéntrico acompañado de un <strong>cinetoplasto prominente en forma de barra o bastón</strong> adyacente ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Diagnóstico Diferencial",
          bullets: [
            `<strong>Tripomastigote vs. <em>Trypanosoma rangeli</em> (no patógeno):</strong> <em>T. rangeli</em> es más largo (26–34 µm), posee membrana ondulante ancha muy plegada y un <strong>cinetoplasto diminuto puntiforme</strong> ${c(1, 4)}.`,
            `<strong>Amastigotes vs. <em>Leishmania</em> e <em>Histoplasma</em>:</strong> Indistinguible de <em>Leishmania</em> (diferenciar por órgano: miocardio vs. macrófagos dérmicos); <em>Histoplasma capsulatum</em> (2–4 µm) presenta gemación y <strong>carece de cinetoplasto</strong> ${c(1, 3, 4)}.`
          ]
        }
      ],
      bwDiagram: {
        title: "ESQUEMA DESCRIPTIVO ANATÓMICO — MORFOLOGÍA DE ESTADIOS CDC (B&W)",
        src: "assets/tc_cdc_bw.png",
        alt: "Esquema lineal en blanco y negro de Trypanosoma cruzi: Tripomastigote en C, Amastigotos intracelulares en fibra muscular y Epimastigote.",
        caption: "Morfología comparada de los 3 estadios (sin fase quística): Tripomastigote (sangre) · Amastigotos (nido intracelular) · Epimastigote (vector). CDC DPDx [4]."
      },
      microsTitle: "MICROGRAFÍAS REALES AL MICROSCOPIO — FASE VEGETATIVA (SIN QUISTE)",
      panelA: {
        heading: "APARTADO ÚNICO: ESTADIOS PROLIFERATIVOS Y CIRCULANTES (SIN QUISTE)",
        items: [
          {
            tabLabel: "Tripomastigote (Giemsa)",
            title: "Tripomastigote sanguíneo de T. cruzi (Frotis Giemsa)",
            src: "assets/tc_tripomastigote.png",
            description: "15–20 µm, curvatura diagnóstica en \"C\" o \"S\" entre eritrocitos, núcleo central, membrana ondulante estrecha y enorme cinetoplasto subterminal posterior.",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Amastigotes (Miocardio)",
            title: "Nido de amastigotes de T. cruzi en miocardio (H&E)",
            src: "assets/tc_amastigote.png",
            description: "Pseudoquiste intracelular en cardiomiocito repleto de amastigotes (1.5–4 µm) inmóviles con núcleo y cinetoplasto en barra.",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Epimastigote (Cultivo)",
            title: "Epimastigote de Trypanosoma cruzi (Giemsa)",
            src: "assets/tc_epimastigote.png",
            description: "Estadio replicativo del intestino medio del triatomino (15–25 µm): cinetoplasto situado por delante del núcleo central y membrana ondulante corta.",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      },
      panelB: null
    },

    /* ======================================================================
       07 / 17 · LEISHMANIA MEXICANA
       ====================================================================== */
    {
      id: "teoria-p07",
      code: "P07",
      orderLabel: "07 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      subgroup: "Mastigophora",
      taxonBadge: "PROTOZOARIO · MASTIGOPHORA",
      title: "Leishmania mexicana",
      shortTitle: "07 / 17 · L. mexicana",
      disease: "Leishmaniasis cutánea localizada (\"úlcera de los chicleros\") y cutánea difusa",
      accent: "emerald",
      section: "teoria",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterRow: {
        infectiveStage: "Promastigote metacíclico (picadura de flebótomo Lutzomyia)",
        diagnosticStage: "Amastigote intracelular en macrófagos dérmicos (1–5 µm)",
        goldStandard: "Impronta / raspado de borde activo (Giemsa), cultivo NNN y PCR",
        treatment: "Paso 4 · Clínica y Farmacología"
      },
      quickCards: [
        {
          label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
          html: `<strong>Amastigote (intracelular):</strong> 1–5 µm largo × 1–2 µm ancho (rango 2–5 µm). <strong>Promastigote (vector/cultivo):</strong> 10–20 µm de cuerpo (+ flagelo libre anterior 15–20 µm) ${c(1, 3, 4)}.`
        },
        {
          label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
          html: `<strong>Sin dimorfismo sexual.</strong> Fisión binaria longitudinal tanto en <strong>amastigote</strong> (fagolisosoma del macrófago) como en <strong>promastigote</strong> (vector/cultivo) ${c(1, 3, 4)}.`
        },
        {
          label: "FORMA DE RESISTENCIA (SIN QUISTE)",
          html: `<strong>No forma quistes verdaderos</strong> en ninguna etapa. Ciclo ${t("polixeno", "heteroxeno")}; vector: hembras flebótomos <strong><em>Lutzomyia</em></strong> ("mosca chiclera"/papalotilla) ${c(1, 2, 3, 4)}.`
        }
      ],
      leftBlocks: [
        {
          heading: "Descripción General, Hábitat y Patogenia",
          bullets: [
            `<strong>Hábitat y tropismo:</strong> Intracelular obligado del sistema fagocítico mononuclear con tropismo estricto por <strong>macrófagos dérmicos de zonas expuestas y frías</strong> (cara, extremidades, pabellón auricular); sin invasión visceral ni mucosa primaria ${c(1, 2, 3)}.`,
            `<strong>Evasión e inmunopatogenia:</strong> Entrada silenciosa por ${t("gp63", "gp63 (leishmanolisina)")} (escinde C3b → iC3b → fagocitosis CR1/CR3 sin estallido respiratorio); <strong>LPG (lipofosfoglicano)</strong> inhibe fusión fagosoma-lisosoma y neutraliza O₂⁻/OH•. <strong>Balance Th1/Th2:</strong> Th1 (IL-12, IFN-γ, NO) limita la úlcera indolora de bordes elevados (destruye cartílago auricular); Th2 (IL-4, IL-10) genera anergia y <strong>leishmaniasis cutánea difusa</strong> ${c(1, 2, 3)}.`
          ]
        },
        {
          heading: "Morfología — Fase Vectorial (Promastigote)",
          bullets: [
            `<strong>Forma y motilidad:</strong> Extracelular alargado fusiforme (10–20 µm) presente en el vector y medios de cultivo (NNN), con <strong>flagelo libre anterior largo</strong> (${t("undulipodio", "undulipodio")}) y <strong>ausencia de membrana ondulante</strong> ${c(1, 3, 4)}.`,
            `<strong>Organelos y maduración:</strong> Núcleo central y ${t("cinetoplasto", "cinetoplasto")} anterior al núcleo; se diferencia de procíclico replicativo a <strong>promastigote metacíclico infectante</strong>; en cultivo suele formar rosetas ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Morfología — Fase Tisular y Diagnóstica (Amastigote)",
          bullets: [
            `<strong>Forma y distribución:</strong> Esférico u ovoide inmóvil (<strong>1–5 µm</strong>), sin flagelo libre; en biopsia se observan macrófagos distendidos con grandes vacuolas parasitóforas tapizadas por amastigotes ${c(1, 3, 4)}.`,
            `<strong>Rasgo patognomónico:</strong> En frotis de raspado de borde activo teñido con Giemsa/Wright destacan el núcleo grande redondeado y el <strong>cinetoplasto prominente en forma de barra</strong> perpendicular o tangencial ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Diagnóstico Diferencial",
          bullets: [
            `<strong>Amastigote de <em>T. cruzi</em> y otras <em>Leishmania</em>:</strong> Morfológicamente idénticos al microscopio óptico (<em>L. braziliensis</em>, <em>L. infantum</em>, <em>T. cruzi</em>) → requiere correlación clínico-geográfica y <strong>PCR / isoenzimas</strong> para especie ${c(1, 3, 4)}.`,
            `<strong><em>Histoplasma capsulatum</em>:</strong> Levadura intracelular (2–4 µm) con halo claro periférico en Giemsa y pared fúngica (PAS/Grocott +) pero <strong>siempre SIN cinetoplasto</strong> ${c(1, 3, 4)}.`
          ]
        }
      ],
      bwDiagram: {
        title: "ESQUEMA DESCRIPTIVO ANATÓMICO — MORFOLOGÍA DE ESTADIOS CDC (B&W)",
        src: "assets/lm_cdc_bw.png",
        alt: "Esquema lineal en blanco y negro de Leishmania mexicana: Promastigotes flagelados en división y Amastigotes intracelulares dentro de un macrófago.",
        caption: "Morfología de los 2 estadios (sin fase quística): Promastigote extracelular flagelado (vector/cultivo) · Amastigote intracelular en macrófago (humano). CDC DPDx [4]."
      },
      microsTitle: "MICROGRAFÍAS REALES AL MICROSCOPIO — FASE VEGETATIVA (SIN QUISTE)",
      panelA: {
        heading: "APARTADO ÚNICO: AMASTIGOTE DIAGNÓSTICO Y PROMASTIGOTE VECTORIAL",
        items: [
          {
            tabLabel: "Amastigotes (Giemsa)",
            title: "Amastigotes intracelulares en macrófago (Giemsa)",
            src: "assets/lm_amastigote.png",
            description: "Cuerpos esféricos/ovoides de 1–5 µm dentro del macrófago; cada uno muestra claramente el núcleo y el cinetoplasto en barra (ausente en Histoplasma).",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Promastigotes (Giemsa)",
            title: "Rosetas de promastigotes de Leishmania spp. (Cultivo / Giemsa)",
            src: "assets/lm_promastigote.png",
            description: "Formas extracelulares fusiformes (10–20 µm) con largo flagelo libre anterior, sin membrana ondulante y con cinetoplasto anterior al núcleo.",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      },
      panelB: null
    },

    /* ======================================================================
       08 / 17 · TOXOPLASMA GONDII
       ====================================================================== */
    {
      id: "teoria-p08",
      code: "P08",
      orderLabel: "08 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      subgroup: "Sporozoa / Apicomplexa",
      taxonBadge: "PROTOZOARIO · SPOROZOA / APICOMPLEXA",
      title: "Toxoplasma gondii",
      shortTitle: "08 / 17 · T. gondii",
      disease: "Toxoplasmosis (congénita — tétrada de Sabin; reactivación cerebral en VIH/SIDA)",
      accent: "emerald",
      section: "teoria",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterRow: {
        infectiveStage: "Ooquiste esporulado (heces gato) y Quiste tisular (carne cruda)",
        diagnosticStage: "Serología IgM/IgG + avidez · PCR LCR/líquido amniótico · Biopsia",
        goldStandard: "Serología (IgG/IgM + test de avidez) y PCR (congénita / SNC)",
        treatment: "Paso 4 · Clínica y Farmacología"
      },
      quickCards: [
        {
          label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
          html: `<strong>Taquizoíto:</strong> 4–8 µm × 2–3 µm. <strong>Quiste tisular (bradizoítos):</strong> 5–100 µm (usualmente 5–50 µm). <strong>Ooquiste fecal (félidos):</strong> 10–12 µm ${c(1, 3, 4)}.`
        },
        {
          label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
          html: `Ciclo ${t("polixeno", "heteroxeno")} facultativo (${t("eurixeno", "eurixeno")}): asexual por ${t("endodiogenia", "endodiogenia")} en hospederos intermediarios; sexual (gametogonia) <strong>exclusivamente en epitelio intestinal de félidos</strong> (hospedero definitivo) ${c(1, 2, 3, 4)}.`
        },
        {
          label: "FORMAS DE RESISTENCIA (DOS ESTADIOS)",
          html: `<strong>Dos formas encapsuladas infectantes:</strong> ${t("quiste", "ooquiste")} esporulado ambiental (meses en suelo húmedo) y <strong>quiste tisular</strong> con ${t("bradizoito", "bradizoítos")} en músculo/cerebro (latencia de por vida) ${c(1, 3, 4)}.`
        }
      ],
      leftBlocks: [
        {
          heading: "Descripción General, Hábitat y Patogenia",
          bullets: [
            `<strong>Hábitat y transmisión:</strong> Invade <strong>cualquier célula nucleada</strong> en fase aguda (${t("taquizoito", "taquizoítos")}); latencia crónica en sitios inmunoprivilegiados (encéfalo, retina, músculo esquelético y miocardio). Transmisión por carne mal cocida, ooquistes de heces de gato, vía <strong>transplacentaria</strong> o trasplante ${c(1, 2, 3)}.`,
            `<strong>Patogenia:</strong> Invasión activa por <strong>micronemas (MIC), roptrias (ROP) y gránulos densos (GRA)</strong> formando vacuola parasitófora que bloquea acidificación y fusión lisosomal; lisis celular por endodiogenia. En CD4+ &lt; 100/µL: reactivación con encefalitis (lesiones cerebrales en anillo). Congénita: <strong>tétrada de Sabin</strong> (coriorretinitis, hidrocefalia, calcificaciones intracraneales y convulsiones) ${c(1, 2, 3)}.`
          ]
        },
        {
          heading: "Morfología — Fase Proliferativa (Taquizoíto y Bradizoíto)",
          bullets: [
            `<strong>Taquizoíto (fase aguda):</strong> Morfología en <strong>media luna o banana</strong> (<em>toxon</em> = arco), 4–8 × 2–3 µm, polo anterior afilado con complejo apical (conoide), posterior redondeado, movilidad por deslizamiento (<em>gliding</em>) y núcleo central esférico ${c(1, 2, 3, 4)}.`,
            `<strong>Bradizoíto (fase latente):</strong> Multiplicación lenta dentro del quiste tisular, con núcleo desplazado hacia el extremo posterior y gránulos de amilopectina <strong>PAS-positivos</strong> ${c(1, 2, 3, 4)}.`
          ]
        },
        {
          heading: "Morfología — Fases de Resistencia (Ooquiste y Quiste Tisular)",
          bullets: [
            `<strong>Ooquiste fecal (solo félidos):</strong> Esférico/ovoide (10–12 µm), excretado sin esporular; madura en el suelo en 1–5 días formando <strong>2 esporoquistes × 4 esporozoítos (8 totales)</strong> ${c(1, 3, 4)}.`,
            `<strong>Quiste tisular:</strong> Mide 5–100 µm, pared delgada elástica (esférico en encéfalo, elongado en músculo) albergando cientos a miles de bradizoítos ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Diagnóstico Diferencial",
          bullets: [
            `<strong>Vs. <em>Trypanosoma cruzi</em> y <em>Leishmania</em> en cortes tisulares:</strong> <em>Toxoplasma gondii</em> <strong>carece por completo de cinetoplasto</strong> (criterio diferencial absoluto) ${c(1, 4)}.`,
            `<strong>Vs. <em>Sarcocystis</em> spp. en músculo:</strong> Los sarcoquistes miden milímetros, están divididos internamente por septos visibles y contienen bradizoítos de mayor tamaño ${c(1, 2)}.`
          ]
        }
      ],
      bwDiagram: {
        title: "ESQUEMA DESCRIPTIVO ANATÓMICO — CICLO HETEROXENO CDC DPDx",
        src: "assets/tg_cdc_bw.jpg",
        alt: "Esquema oficial del ciclo de vida de Toxoplasma gondii (CDC): ooquistes fecales en félidos, quistes tisulares en animales de consumo y transmisión humana.",
        caption: "Félidos excretan ooquistes fecales (1) → hospederos intermediarios forman quistes tisulares (2) → transmisión alimentaria, ambiental o congénita. CDC DPDx [4]."
      },
      panelA: {
        heading: "APARTADO A: QUISTE TISULAR Y OOQUISTE (CDC DPDx)",
        items: [
          {
            tabLabel: "Quiste Tisular",
            title: "Quiste tisular de Toxoplasma gondii (Montaje sin teñir)",
            src: "assets/tg_quiste_tisular.jpg",
            description: "Quiste tisular esférico de pared elástica (5–100 µm) repleto de cientos de bradizoítos de replicación lenta responsables de la infección latente crónica.",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Cerebro (H&E)",
            title: "Toxoplasmosis cerebral con bradizoítos en tejido (H&E)",
            src: "assets/tg_quiste_cerebro_he.jpg",
            description: "Corte histopatológico cerebral (H&E): quistes tisulares y bradizoítos rodeados de infiltrado inflamatorio linfomonocítico en reactivación del SNC.",
            sourceNote: "Histopatología H&E · Refs. [1][4]"
          },
          {
            tabLabel: "Ooquiste Esporulado",
            title: "Ooquiste esporulado de Toxoplasma gondii (DIC 100×)",
            src: "assets/tg_ooquiste_esporulado.jpg",
            description: "Ooquiste maduro (10–12 µm) en contraste interferencial diferencial (DIC) mostrando 2 esporoquistes internos (4 esporozoítos c/u = 8 totales).",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Ooquistes (Flotación)",
            title: "Ooquistes inmaduros de T. gondii en flotación fecal",
            src: "assets/tg_ooquiste_inmaduro.jpg",
            description: "Ooquistes subesféricos (10–12 µm) excretados sin esporular exclusivamente en heces de félidos; maduran en el ambiente en 1–5 días.",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      },
      panelB: {
        heading: "APARTADO B: TAQUIZOÍTO / FASE PROLIFERATIVA (CDC DPDx)",
        items: [
          {
            tabLabel: "Taquizoítos (Giemsa)",
            title: "Taquizoítos de Toxoplasma gondii (Frotis Giemsa)",
            src: "assets/tg_taquizoito.jpg",
            description: "Formas proliferativas en media luna o arco (4–8 × 2–3 µm) con polo anterior afilado, posterior romo y núcleo central esférico SIN cinetoplasto.",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      }
    },

    /* ======================================================================
       09 / 17 · TRICHOMONAS VAGINALIS
       ====================================================================== */
    {
      id: "teoria-p09",
      code: "P09",
      orderLabel: "09 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      subgroup: "Mastigophora",
      taxonBadge: "PROTOZOARIO · MASTIGOPHORA",
      title: "Trichomonas vaginalis",
      shortTitle: "09 / 17 · T. vaginalis",
      disease: "Tricomoniasis (ITS no viral más frecuente; vaginitis espumosa, \"cérvix en fresa\")",
      accent: "emerald",
      section: "teoria",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterRow: {
        infectiveStage: "Trofozoíto (único estadio; transmisión sexual directa)",
        diagnosticStage: "Trofozoíto móvil \"en trompo/sacudidas\" (10–20 µm)",
        goldStandard: "NAAT / PCR (estándar de oro) · Examen en fresco tibio / cultivo",
        treatment: "Paso 4 · Clínica y Farmacología"
      },
      quickCards: [
        {
          label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
          html: `<strong>Trofozoíto (único estadio):</strong> 7–30 µm largo (habitualmente <strong>10–20 µm</strong>) × 5–15 µm ancho. <strong>Quiste:</strong> <strong>No presenta</strong> ${c(1, 3, 4)}.`
        },
        {
          label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
          html: `<strong>Sin dimorfismo sexual.</strong> Asexual por <strong>fisión binaria longitudinal</strong> exclusivamente en la fase de ${t("trofozoito", "trofozoíto")} ${c(1, 3, 4)}.`
        },
        {
          label: "FORMA DE RESISTENCIA (SIN QUISTE)",
          html: `<strong>Ausencia total de fase quística:</strong> el trofozoíto es simultáneamente forma infectante y diagnóstica; muy lábil fuera del tracto urogenital. Ciclo ${t("monoxeno", "monoxeno")} por vía sexual ${c(1, 2, 3, 4)}.`
        }
      ],
      leftBlocks: [
        {
          heading: "Descripción General, Hábitat y Patogenia",
          bullets: [
            `<strong>Hábitat:</strong> Flagelado anaerobio aerotolerante exclusivo de mucosa urogenital humana (vagina y uretra en la mujer; uretra, próstata y vesículas seminales en el varón — frecuente portador asintomático) ${c(1, 2, 3)}.`,
            `<strong>Patogenia:</strong> Transformación ameboide con <strong>adhesinas (AP65, AP51, AP33, AP23)</strong> y LPG; citólisis por poros, <strong>factor de desprendimiento celular (CDF)</strong> y cisteína-proteasas; lisa bacilos de Döderlein (<em>Lactobacillus</em>) elevando el <strong>pH vaginal &gt; 4.5</strong>; microhemorragias ("cérvix en fresa" / <em>colpitis macularis</em>) y reclutamiento de CD4+ que <strong>incrementa riesgo de VIH</strong> ${c(1, 2, 3)}.`
          ]
        },
        {
          heading: "Morfología — Fase Vegetativa Única (Trofozoíto)",
          bullets: [
            `<strong>Flagelos y motilidad:</strong> Piriforme/ovoide con <strong>5 flagelos</strong>: 4 anteriores libres + 1 recurrente adosado a una <strong>membrana ondulante corta (1/2 a 2/3 del cuerpo, SIN flagelo libre posterior)</strong>; motilidad espasmódica <strong>"en sacudidas" o "en trompo"</strong> en fresco ${c(1, 3, 4)}.`,
            `<strong>Organelos internos:</strong> Núcleo ovalado anterior excéntrico, ${t("axostilo", "axostilo")} rígido sobresaliendo en punta posterior, cuerpo parabasal y abundantes ${t("hidrogenosoma", "hidrogenosomas")} (gránulos siderófilos; carece de mitocondrias) ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Comportamiento Diagnóstico (Sin Fase Quística)",
          bullets: [
            `<strong>Seudomorfos redondeados:</strong> Al enfriarse la muestra o en cultivos viejos retrae sus flagelos y adopta forma esférica sin pared quística; pierde su motilidad diagnóstica rápidamente ${c(1, 3, 4)}.`,
            `<strong>Regla preanalítica:</strong> Examinar secreción vaginal o sedimento urinario en <strong>fresco tibio inmediato</strong> (37 °C) antes de que los trofozoítos se inmovilicen ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Diagnóstico Diferencial",
          bullets: [
            `<strong><em>Pentatrichomonas hominis</em> (intestinal) y <em>T. tenax</em> (bucal):</strong> <em>P. hominis</em> tiene membrana ondulante que recorre <strong>todo el cuerpo y termina en un flagelo libre posterior</strong> (contaminación fecal de orina) ${c(1, 3, 4)}.`,
            `<strong>Leucocitos PMN en orina fría:</strong> Los trofozoítos redondeados e inmóviles simulan neutrófilos; buscar siempre el axostilo, el núcleo ovalado y la membrana ondulante ondulante en fresco tibio ${c(1, 3, 4)}.`
          ]
        }
      ],
      bwDiagram: {
        title: "ESQUEMA DESCRIPTIVO ANATÓMICO — CICLO Y FISIÓN BINARIA CDC (B&W)",
        src: "assets/tv_cdc_bw.png",
        alt: "Esquema lineal CDC en blanco y negro de Trichomonas vaginalis: trofozoíto en secreciones, fisión binaria longitudinal y transmisión directa.",
        caption: "(1) Trofozoíto en secreciones vaginales/prostáticas y orina (d) → (2) Fisión binaria longitudinal → (3) Trofozoíto infectante (i). CDC DPDx [4]."
      },
      microsTitle: "MICROGRAFÍAS REALES AL MICROSCOPIO — FASE VEGETATIVA ÚNICA (SIN QUISTE)",
      panelA: {
        heading: "APARTADO ÚNICO: TROFOZOÍTO / FASE VEGETATIVA (NO FORMA QUISTE)",
        items: [
          {
            tabLabel: "Tricrómica / Axostilo",
            title: "Trofozoítos piriformes de T. vaginalis (Tinción diferencial)",
            src: "assets/tv_trof_1.png",
            description: "10–20 µm, cuerpo piriforme con núcleo ovalado anterior, axostilo central que emerge en punta posterior, flagelos anteriores y gránulos de hidrogenosomas.",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Giemsa (Grupo)",
            title: "Trofozoítos de Trichomonas vaginalis (Tinción Giemsa)",
            src: "assets/tv_trof_3.png",
            description: "Múltiples trofozoítos piriformes y redondeados (seudomorfos sin quiste) mostrando 4 flagelos anteriores libres, membrana ondulante corta y núcleo excéntrico.",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Perfil Lateral",
            title: "Trofozoítos de T. vaginalis — membrana ondulante corta",
            src: "assets/tv_trof_2.png",
            description: "Vista de perfil resaltando la membrana ondulante extendida solo hasta 1/2–2/3 del cuerpo (sin flagelo libre posterior) y el axostilo posterior.",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      },
      panelB: null
    },

    /* ======================================================================
       10 / 17 · AMEBAS DE VIDA LIBRE (3 ESPECIES CON SELECTOR INTERNO)
       ====================================================================== */
    {
      id: "teoria-p10",
      code: "P10",
      orderLabel: "10 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      subgroup: "Sarcodina Anfizoico",
      taxonBadge: "PROTOZOARIO · SARCODINA ANFIZOICO (3 ESPECIES)",
      title: "Amebas de Vida Libre (AVL)",
      shortTitle: "10 / 17 · Amebas vida libre",
      disease: "Naegleria fowleri (MEAP) · Acanthamoeba spp. (Queratitis / EAG) · Balamuthia mandrillaris (EAG)",
      accent: "emerald",
      section: "teoria",
      populated: true,
      isMultiSpecies: true,
      sources: ["1", "2", "3", "4"],
      masterRow: {
        infectiveStage: "Trofozoíto (N. fowleri agua cálida) · Trofozoíto/Quiste (Acanthamoeba/Balamuthia)",
        diagnosticStage: "Trofozoítos en LCR (N. fowleri) · Trofozoítos y quistes en tejido/córnea",
        goldStandard: "Fresco LCR tibio (MEAP) · Cultivo agar no nutritivo E. coli · Biopsia/PCR",
        treatment: "Paso 4 · Clínica y Farmacología"
      },
      speciesList: [
        /* --- 10A: Naegleria fowleri --- */
        {
          key: "naegleria",
          tabLabel: "Naegleria fowleri",
          badge: "10A · MEAP FULMINANTE",
          scientificName: "Naegleria fowleri",
          disease: "Meningoencefalitis amebiana primaria (MEAP) — fulminante en inmunocompetentes (letalidad > 95% en 1–2 semanas)",
          quickCards: [
            {
              label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
              html: `<strong>Trofozoíto ameboide:</strong> 10–35 µm (redondeado en tejido: 10–15 µm). <strong>Forma flagelada:</strong> 10–15 µm. <strong>Quiste:</strong> 7–15 µm ${c(1, 3, 4)}.`
            },
            {
              label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
              html: `<strong>Sin dimorfismo sexual.</strong> División nuclear por ${t("promitosis", "promitosis")} (persiste la membrana nuclear y el nucléolo se alarga en cuerpos polares) ${c(1, 2, 4)}.`
            },
            {
              label: "QUISTE / FORMA DE RESISTENCIA",
              html: `Quiste esférico uninucleado de pared simple, lisa y delgada (7–15 µm). <strong>PERLA: NUNCA forma quistes en tejido cerebral humano</strong> (solo se ven trofozoítos) ${c(1, 3, 4)}.`
            }
          ],
          leftBlocks: [
            {
              heading: "Descripción General, Hábitat y Patogenia",
              bullets: [
                `<strong>Hábitat y vía de entrada:</strong> Ameba termófila de aguas dulces templadas (&gt; 30 °C: lagos, albercas sin cloro, aguas termales); ingresa por epitelio olfatorio y asciende por el <strong>nervio olfatorio vía lámina cribosa</strong> hacia los bulbos olfatorios y SNC ${c(1, 2, 3)}.`,
                `<strong>Patogenia:</strong> Destrucción neuronal directa por ${t("amebostomas", "amebostomas")} (estructuras en ventosa que fagocitan fragmentos tisulares), fosfolipasas, neuraminidasas, elastasas y cisteína-proteasas → necrosis hemorrágica fulminante ${c(1, 2, 3)}.`
              ]
            },
            {
              heading: "Morfología — Fase Vegetativa (Trofozoíto y Flagelada)",
              bullets: [
                `<strong>3 estadios (única AVL con fase flagelada):</strong> Trofozoíto alargado con lobópodos eruptivos rápidos y extremo posterior filamentoso (<strong>uroide</strong>); al exponerse a agua destilada/baja osmolaridad se transforma en <strong>forma biflagelada</strong> piriforme transitoria (2 flagelos anteriores) ${c(1, 2, 3, 4)}.`,
                `<strong>Núcleo diagnóstico:</strong> Núcleo único vesicular con <strong>gran cariosoma central denso</strong> rodeado de halo claro y <strong>ausencia total de cromatina periférica</strong> ${c(1, 2, 3, 4)}.`
              ]
            },
            {
              heading: "Morfología — Fase de Resistencia (Quiste Ambiental)",
              bullets: [
                `<strong>Cubierta:</strong> Esférico uninucleado (7–15 µm) con <strong>pared simple, lisa y delgada</strong>; solo existe en el ambiente o cultivo, nunca en tejido cerebral humano ${c(1, 3, 4)}.`
              ]
            },
            {
              heading: "Diagnóstico Diferencial",
              bullets: [
                `<strong>LCR purulento vs. PMN/macrófagos:</strong> No confundir trofozoítos con leucocitos en LCR (se lisan si la muestra se refrigera o centrifuga bruscamente) → examinar <strong>LCR en fresco tibio</strong> para ver motilidad ameboide y realizar prueba de flagelación ${c(1, 3)}.`
              ]
            }
          ],
          bwDiagram: {
            title: "ESQUEMA DESCRIPTIVO ANATÓMICO — 3 ESTADIOS DE NAEGLERIA FOWLERI (B&W)",
            src: "assets/nf_cdc_bw.png",
            alt: "Esquema lineal en blanco y negro de Naegleria fowleri: Trofozoíto ameboide con lobópodo y uroide, Forma flagelada biflagelada y Quiste esférico de pared lisa.",
            caption: "Izquierda: Trofozoíto ameboide (lobópodo + uroide) · Centro: Forma flagelada (2 flagelos) · Derecha: Quiste esférico de pared simple lisa. Refs. [1][4]."
          },
          panelA: {
            heading: "APARTADO A: QUISTE Y FORMA FLAGELADA (CDC DPDx)",
            items: [
              {
                tabLabel: "Quiste (7–15 µm)",
                title: "Quiste de Naegleria fowleri (Contraste de fases)",
                src: "assets/nf_quiste.png",
                description: "Quiste esférico uninucleado de pared simple, lisa y delgada (7–15 µm). Solo se forma en ambiente/cultivo; ausente en tejido cerebral humano.",
                sourceNote: "CDC DPDx [4]"
              },
              {
                tabLabel: "Forma Flagelada",
                title: "Forma biflagelada transitoria de N. fowleri (DIC)",
                src: "assets/nf_flagelada.png",
                description: "Estadio piriforme (10–15 µm) con 2 flagelos anteriores inducido en baja osmolaridad; rasgo diferencial exclusivo frente a Acanthamoeba y Balamuthia.",
                sourceNote: "CDC DPDx [4]"
              }
            ]
          },
          panelB: {
            heading: "APARTADO B: TROFOZOÍTO / FASE VEGETATIVA",
            items: [
              {
                tabLabel: "Trofozoíto (Tinción)",
                title: "Trofozoíto de Naegleria fowleri en LCR / tinción",
                src: "assets/nf_trof.png",
                description: "Trofozoíto ameboide (10–35 µm; flecha amarilla) con núcleo vesicular único, gran cariosoma central denso y ausencia total de cromatina periférica.",
                sourceNote: "CDC DPDx [4]"
              }
            ]
          }
        },

        /* --- 10B: Acanthamoeba spp. --- */
        {
          key: "acanthamoeba",
          tabLabel: "Acanthamoeba spp.",
          badge: "10B · QUERATITIS Y EAG",
          scientificName: "Acanthamoeba spp.",
          disease: "Queratitis amebiana (usuarios de lentes de contacto) y Encefalitis Amebiana Granulomatosa (EAG, letalidad > 89%)",
          quickCards: [
            {
              label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
              html: `<strong>Trofozoíto:</strong> 15–45 µm. <strong>Quiste:</strong> 10–25 µm. <strong>Solo 2 estadios</strong> (sin fase flagelada) ${c(1, 3, 4)}.`
            },
            {
              label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
              html: `<strong>Sin dimorfismo sexual.</strong> Asexual por <strong>mitosis convencional</strong> (la membrana nuclear desaparece durante la división, a diferencia de <em>Naegleria</em>) ${c(1, 2, 4)}.`
            },
            {
              label: "QUISTE / FORMA DE RESISTENCIA",
              html: `Quiste uninucleado (10–25 µm) presente en el ambiente <strong>Y en tejidos infectados</strong> (córnea y cerebro); doble pared con <strong>endoquiste poligonal/estrellado y poros (ostiolos)</strong> ${c(1, 3, 4)}.`
            }
          ],
          leftBlocks: [
            {
              heading: "Descripción General, Hábitat y Patogenia",
              bullets: [
                `<strong>Vías de entrada:</strong> Ubicua en agua, suelo y aire; provoca <strong>queratitis amebiana</strong> en inmunocompetentes (lentes de contacto enjuagados con agua corriente) y <strong>EAG subaguda/crónica</strong> en inmunodeprimidos por vía respiratoria o cutánea → diseminación hematógena al SNC ${c(1, 2, 3)}.`,
                `<strong>Patogenia:</strong> Adhesión por <strong>proteínas de unión a manosa (MBP)</strong>, metaloproteasas, serín-proteasas y fosfolipasas → infiltrado corneal en anillo con dolor intenso desproporcionado o vasculitis necrosante granulomatosa cerebral ${c(1, 2, 3)}.`
              ]
            },
            {
              heading: "Morfología — Fase Vegetativa (Trofozoíto)",
              bullets: [
                `<strong>Seudópodos característicos:</strong> Trofozoíto de 15–45 µm con proyecciones citoplasmáticas finas y espiniformes diagnósticas llamadas ${t("acantopodos", "acantópodos")} y vacuola contráctil prominente ${c(1, 3, 4)}.`,
                `<strong>Núcleo:</strong> Único vesicular con <strong>gran cariosoma central denso</strong> y ausencia de cromatina periférica ${c(1, 3, 4)}.`
              ]
            },
            {
              heading: "Morfología — Fase de Resistencia (Quiste de Doble Pared)",
              bullets: [
                `<strong>Doble cubierta diagnóstica:</strong> Ectoquiste externo fibroso y arrugado + <strong>endoquiste interno poligonal, hexagonal o estrellado</strong>; en los puntos de contacto de ambas paredes existen <strong>poros (ostiolos) operculados</strong> ${c(1, 3, 4)}.`
              ]
            },
            {
              heading: "Diagnóstico Diferencial",
              bullets: [
                `<strong>Vs. <em>Balamuthia mandrillaris</em> en tejidos:</strong> Ambos forman quistes en cerebro; <em>Acanthamoeba</em> exhibe endoquiste <strong>poligonal/estrellado con poros (ostiolos)</strong>, mientras que el quiste de <em>Balamuthia</em> es redondeado y <strong>sin poros</strong> ${c(1, 4)}.`
              ]
            }
          ],
          bwDiagram: {
            title: "ESQUEMA DESCRIPTIVO ANATÓMICO — CICLO Y VÍAS DE ENTRADA ACANTHAMOEBA CDC (B&W)",
            src: "assets/ac_cdc_bw.png",
            alt: "Esquema lineal CDC en blanco y negro de Acanthamoeba spp.: quistes de doble pared poligonal, trofozoíto con acantópodos y vías ocular, respiratoria y cutánea.",
            caption: "(1) Quistes de doble pared poligonal · (2) Trofozoíto con acantópodos → Entrada por ojo (queratitis), vías nasales o piel ulcerada. CDC DPDx [4]."
          },
          panelA: {
            heading: "APARTADO A: QUISTE / ESTADIO DE RESISTENCIA",
            items: [
              {
                tabLabel: "Quistes en Fresco",
                title: "Quistes de Acanthamoeba spp. (Montaje en fresco)",
                src: "assets/ac_quiste_fresco.png",
                description: "Quistes de 10–25 µm con ectoquiste externo arrugado y endoquiste interno poligonal/estrellado característico con ostiolos operculados.",
                sourceNote: "CDC DPDx [4]"
              },
              {
                tabLabel: "Quiste Teñido",
                title: "Quiste de Acanthamoeba spp. (Tinción)",
                src: "assets/ac_quiste_tenido.png",
                description: "Doble pared marcadamente contrastada con perfil poligonal/hexagonal y vértices de contacto (ostiolos), visible en córnea y tejido cerebral.",
                sourceNote: "CDC DPDx [4]"
              }
            ]
          },
          panelB: {
            heading: "APARTADO B: TROFOZOÍTO / FASE VEGETATIVA",
            items: [
              {
                tabLabel: "Trofozoíto (Acantópodos)",
                title: "Trofozoíto de Acanthamoeba spp. (Contraste de fases)",
                src: "assets/ac_trof.png",
                description: "15–45 µm con abundantes proyecciones finas espiniformes (acantópodos) que lo distinguen de Naegleria y Balamuthia; núcleo con gran cariosoma central.",
                sourceNote: "CDC DPDx [4]"
              }
            ]
          }
        },

        /* --- 10C: Balamuthia mandrillaris --- */
        {
          key: "balamuthia",
          tabLabel: "Balamuthia mandrillaris",
          badge: "10C · EAG SUBAGUDA / CRÓNICA",
          scientificName: "Balamuthia mandrillaris",
          disease: "Encefalitis Amebiana Granulomatosa (EAG) y lesiones cutáneas crónicas (letalidad > 89%, inmunocompetentes e inmunodeprimidos)",
          quickCards: [
            {
              label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
              html: `<strong>Trofozoíto:</strong> 15–60 µm. <strong>Quiste:</strong> 10–25 µm (media 15 µm). <strong>Solo 2 estadios</strong> (sin acantópodos ni fase flagelada) ${c(1, 3, 4)}.`
            },
            {
              label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
              html: `<strong>Sin dimorfismo sexual.</strong> Reproducción asexual por <strong>mitosis convencional</strong> (desaparece la membrana nuclear) ${c(1, 2, 4)}.`
            },
            {
              label: "QUISTE / FORMA DE RESISTENCIA",
              html: `Quiste esférico uninucleado (10–25 µm) presente en suelo y <strong>en tejido cerebral</strong>; pared trilaminar al ME, aparenta doble pared redondeada <strong>SIN poros (ostiolos)</strong> al óptico ${c(1, 3, 4)}.`
            }
          ],
          leftBlocks: [
            {
              heading: "Descripción General, Hábitat y Patogenia",
              bullets: [
                `<strong>Vías de entrada:</strong> Aislada de suelo y polvo; ingresa por inhalación respiratoria o heridas cutáneas contaminadas (frecuente placa centrofacial cutánea previa) → diseminación hematógena al SNC en inmunocompetentes e inmunodeprimidos ${c(1, 2, 3)}.`,
                `<strong>Patogenia:</strong> Invade pared de vasos sanguíneos cerebrales induciendo <strong>vasculitis necrosante, trombosis e inflamación granulomatosa crónica</strong> con células gigantes multinucleadas ${c(1, 2, 3)}.`
              ]
            },
            {
              heading: "Morfología — Fase Vegetativa (Trofozoíto)",
              bullets: [
                `<strong>Seudópodos:</strong> Pleomórfico (15–60 µm), con seudópodos amplios, lobulados o <strong>ramificados</strong> (a veces aspecto en "araña"); <strong>carece de acantópodos y de fase flagelada</strong> ${c(1, 3, 4)}.`,
                `<strong>Núcleo:</strong> Único vesicular con <strong>gran cariosoma central denso</strong> sin cromatina periférica (puede presentar más de un nucléolo ocasionalmente) ${c(1, 3, 4)}.`
              ]
            },
            {
              heading: "Morfología — Fase de Resistencia (Quiste Redondeado)",
              bullets: [
                `<strong>Cubierta trilaminar:</strong> Esférico (10–25 µm, media 15 µm); a microscopía electrónica tiene exoquiste ondulado, mesoquiste fibrilar y endoquiste redondeado; al microscopio óptico parece una doble pared esférica <strong>completamente carente de ostiolos</strong> ${c(1, 3, 4)}.`
              ]
            },
            {
              heading: "Diagnóstico Diferencial",
              bullets: [
                `<strong>Vs. <em>Acanthamoeba</em> spp.:</strong> El quiste de <em>Balamuthia</em> es <strong>redondeado y SIN poros (ostiolos)</strong> y su trofozoíto tiene seudópodos ramificados (no acantópodos espiniformes). Confirmación definitiva en tejido mediante inmunofluorescencia o PCR ${c(1, 4)}.`
              ]
            }
          ],
          bwDiagram: {
            title: "ESQUEMA DESCRIPTIVO ANATÓMICO — CICLO Y VÍAS DE ENTRADA BALAMUTHIA CDC (B&W)",
            src: "assets/bm_cdc_bw.png",
            alt: "Esquema lineal CDC en blanco y negro de Balamuthia mandrillaris: quiste esférico sin poros, trofozoíto ramificado y vías respiratoria y cutánea.",
            caption: "Quiste esférico (sin poros) · (2) Trofozoíto ramificado → Ingreso por fosas nasales/vía respiratoria (5) o piel ulcerada (6). CDC DPDx [4]."
          },
          panelA: {
            heading: "APARTADO A: QUISTE / ESTADIO DE RESISTENCIA",
            items: [
              {
                tabLabel: "Quiste en Cultivo",
                title: "Quiste de Balamuthia mandrillaris (Cultivo / fresco)",
                src: "assets/bm_quiste_cultivo.png",
                description: "Quiste esférico uninucleado (10–25 µm) de contorno redondeado sin poros/ostiolos (vs. endoquiste poligonal con poros de Acanthamoeba).",
                sourceNote: "CDC DPDx [4]"
              },
              {
                tabLabel: "Quiste en Cerebro (H&E)",
                title: "Quiste de B. mandrillaris en tejido cerebral (H&E)",
                src: "assets/bm_quiste_cerebro.png",
                description: "Quiste esférico en parénquima cerebral rodeado de necrosis y reacción inflamatoria granulomatosa característica de la EAG.",
                sourceNote: "CDC DPDx [4]"
              }
            ]
          },
          panelB: {
            heading: "APARTADO B: TROFOZOÍTO / FASE VEGETATIVA",
            items: [
              {
                tabLabel: "Trofozoíto Ramificado",
                title: "Trofozoíto de Balamuthia mandrillaris (Contraste de fases)",
                src: "assets/bm_trof.png",
                description: "15–60 µm, pleomórfico con seudópodos amplios, lobulados y ramificados (sin acantópodos espiniformes); núcleo con gran cariosoma central.",
                sourceNote: "CDC DPDx [4]"
              }
            ]
          }
        }
      ]
    },

    /* ======================================================================
       11 / 17 · PLASMODIUM VIVAX
       ====================================================================== */
    {
      id: "teoria-p11",
      code: "P11",
      orderLabel: "11 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      subgroup: "Sporozoa / Apicomplexa",
      taxonBadge: "PROTOZOARIO · SPOROZOA / APICOMPLEXA",
      title: "Plasmodium vivax",
      shortTitle: "11 / 17 · P. vivax",
      disease: "Paludismo / Malaria terciana benigna (fiebre periódica cada 48 h y recaídas por hipnozoítos)",
      accent: "emerald",
      section: "teoria",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterRow: {
        infectiveStage: "Esporozoíto (saliva de hembra Anopheles)",
        diagnosticStage: "Trofozoíto ameboide + Schüffner / Esquizonte (12–24) / Gametocito redondo",
        goldStandard: "Gota gruesa (sensibilidad) + Frotis fino (especie) teñidos con Giemsa",
        treatment: "Paso 4 · Clínica y Farmacología"
      },
      quickCards: [
        {
          label: "TAMAÑO DE REFERENCIA (CDC DPDx)",
          html: `<strong>Eritrocito parasitado:</strong> agrandado <strong>1.5–2×</strong> (~11–16 µm) y deformado. <strong>Esporozoíto:</strong> ~10–15 µm. <strong>Microgametocito (♂):</strong> ~1× eritrocito (~7–8 µm) ${c(1, 3, 4)}.`
        },
        {
          label: "DIMORFISMO SEXUAL Y REPRODUCCIÓN",
          html: `Ciclo ${t("polixeno", "heteroxeno")} obligado: asexual (${t("esquizogonia", "esquizogonia")} hepática y eritrocítica c/48 h) en humano (H. intermediario); sexual (${t("singamia", "singamia")} de <strong>gametocitos ♀ y ♂ dimórficos</strong>) en hembra <strong><em>Anopheles</em></strong> (H. definitivo) ${c(1, 2, 3, 4)}.`
        },
        {
          label: "RESISTENCIA Y LATENCIA (HIPNOZOÍTOS)",
          html: `<strong>Sin quistes fecales ambientales</strong> (único ooquiste en pared gástrica de <em>Anopheles</em>). En hígado humano forma ${t("hipnozoito", "hipnozoítos")} latentes causantes de <strong>recaídas verdaderas</strong> ${c(1, 2, 3, 4)}.`
        }
      ],
      leftBlocks: [
        {
          heading: "Descripción General, Hábitat y Patogenia",
          bullets: [
            `<strong>Tropismo celular:</strong> Hepatocitos (esquizontes e hipnozoítos) + tropismo estricto por <strong>reticulocitos</strong> (limita la parasitemia a &lt; 2%); invasión dependiente del ${t("antigeno_duffy", "antígeno Duffy (Fyᵃ/Fyᵇ)")} vía proteína PvDBP (individuos Duffy-negativos tienen resistencia natural) ${c(1, 2, 3)}.`,
            `<strong>Patogenia:</strong> Rotura sincrónica eritrocitaria cada <strong>48 horas</strong> libera merozoítos, GPI y ${t("hemozoina", "hemozoína")} → TNF-α, IL-1, IL-6 → paroxismo terciano (escalofrío, fiebre alta, sudoración), anemia hemolítica, esplenomegalia y trombocitopenia; <strong>sin secuestro microvascular</strong> (no malaria cerebral clásica) ${c(1, 2, 3)}.`
          ]
        },
        {
          heading: "Morfología — Fase Eritrocítica (Trofozoítos y Esquizontes)",
          bullets: [
            `<strong>Cambios del eritrocito:</strong> Eritrocito agrandado (<strong>1.5–2×</strong>), pálido y deformado con punteado rosado-rojizo diagnóstico (${t("granulaciones_schuffner", "granulaciones de Schüffner")}) ${c(1, 2, 3, 4)}.`,
            `<strong>Estadios asexuales:</strong> Trofozoíto joven en <strong>anillo grueso</strong> (~1/3 del eritrocito); trofozoíto maduro marcadamente <strong>ameboide irregular</strong> con pigmento pardo-dorado (hemozoína); esquizonte maduro con <strong>12–24 merozoítos (promedio 16)</strong> rodeando un cúmulo de hemozoína ${c(1, 2, 3, 4)}.`
          ]
        },
        {
          heading: "Morfología — Fase Sexual y Diagnóstica (Gametocitos)",
          bullets: [
            `<strong>Morfología general:</strong> Redondos u ovalados (nunca en banana), con halo de granulaciones de Schüffner y pigmento disperso ${c(1, 3, 4)}.`,
            `<strong>Dimorfismo sexual en Giemsa:</strong> <strong>Macrogametocito (♀)</strong> grande (1.5–2×), citoplasma azul oscuro y cromatina compacta excéntrica; <strong>Microgametocito (♂)</strong> ~1× eritrocito, citoplasma pálido gris-rosado y cromatina laxa difusa central ${c(1, 3, 4)}.`
          ]
        },
        {
          heading: "Diagnóstico Diferencial",
          bullets: [
            `<strong>Vs. <em>Plasmodium falciparum</em>:</strong> En <em>P. falciparum</em> el eritrocito conserva tamaño normal (1×), carece de Schüffner (hendiduras de Maurer), predominan anillos finos con doble cromatina y poliparasitismo, casi no hay esquizontes en sangre periférica (secuestro) y los gametocitos tienen forma de <strong>banana/semiluna</strong> ${c(1, 2, 3, 4)}.`
          ]
        }
      ],
      bwDiagram: {
        title: "ESQUEMA DESCRIPTIVO ANATÓMICO — CICLO HEPÁTICO Y ERITROCÍTICO 48 h CDC (B&W)",
        src: "assets/pv_cdc_bw.svg",
        alt: "Esquema anatómico en blanco y negro de Plasmodium vivax: esquizonte hepático e hipnozoíto, anillo joven, trofozoíto ameboide con granulaciones de Schüffner, esquizonte de 12-24 merozoítos y gametocitos ♀ y ♂.",
        caption: "(1) Fase hepática + hipnozoíto → (2) Anillo joven → (3) Trofozoíto ameboide + Schüffner → (4) Esquizonte 12–24 merozoítos (c/48 h) → (5) Gametocitos ♀/♂. CDC DPDx [4]."
      },
      microsTitle: "MICROGRAFÍAS REALES AL MICROSCOPIO — ESTADIOS EN SANGRE (GIEMSA · SIN QUISTE FECAL)",
      panelA: {
        heading: "APARTADO ÚNICO: FASE ERITROCÍTICA Y SEXUAL EN SANGRE PERIFÉRICA",
        items: [
          {
            tabLabel: "Trofozoíto Maduro",
            title: "Trofozoíto maduro ameboide de P. vivax + Schüffner (Giemsa)",
            src: "assets/pv_trof_maduro.png",
            description: "Eritrocito agrandado (1.5–2×) y pálido repleto de granulaciones de Schüffner rosado-rojizas y citoplasma marcadamente ameboide irregular.",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Trofozoíto Joven",
            title: "Trofozoíto joven en anillo de Plasmodium vivax (Giemsa)",
            src: "assets/pv_anillo.png",
            description: "Estadio temprano en anillo grueso (~1/3 del diámetro eritrocitario) con punto único de cromatina en reticulocito infectado vía antígeno Duffy.",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Esquizonte (12–24)",
            title: "Esquizonte maduro de Plasmodium vivax (Giemsa)",
            src: "assets/pv_esquizonte.png",
            description: "Eritrocito agrandado conteniendo 12–24 merozoítos (promedio 16) organizados alrededor de un cúmulo central de hemozoína.",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Gametocito",
            title: "Gametocito redondo de Plasmodium vivax (Giemsa)",
            src: "assets/pv_gametocito.png",
            description: "Gametocito redondo/ovalado (nunca en banana) ocupando eritrocito agrandado con pigmento hemozoína pardo-dorado y halo de Schüffner.",
            sourceNote: "CDC DPDx [4]"
          },
          {
            tabLabel: "Merozoítos",
            title: "Esquizonte roto liberando merozoítos de P. vivax (Giemsa)",
            src: "assets/pv_merozoitos.png",
            description: "Ruptura sincrónica cada 48 h que libera merozoítos libres y pigmento hemozoína, desencadenando el paroxismo febril terciano.",
            sourceNote: "CDC DPDx [4]"
          }
        ]
      },
      panelB: null
    }
  ];
})();
