/* ==========================================================================
   DATOS CIENTÍFICOS VERIFICADOS — 03 LABORATORIO (CICLOS CDC, CLÍNICA Y FARMACOLOGÍA)
   17 secciones / 19 especies (01 Entamoeba histolytica a 17 Paragonimus mexicanus)
   Fuentes exclusivas: [1] Romero Cabello (2018), [2] Murray et al. (2017),
   [3] Becerril Flores (2019), [4] CDC DPDx (2024) y apuntes del docente.
   ========================================================================== */

window.PARASITO_LABORATORIO = (function () {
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
      id: "lab-01",
      teoriaSlideId: "teoria-p01",
      code: "L01",
      orderLabel: "01 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      taxonBadge: "PROTOZOARIO · SARCODINA",
      title: "Entamoeba histolytica",
      shortTitle: "01 / 17 · E. histolytica (Ciclo)",
      disease: "Amebiasis intestinal invasiva (disentería amebiana) y absceso hepático amebiano",
      accent: "emerald",
      section: "laboratorio",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterTreatment: "Metronidazol/Tinidazol + luminal (Paromomicina/Yodoquinol)",
      quickCards: [
        {
          label: "TIPO DE CICLO BIOLÓGICO",
          html: `Ciclo <strong>${t("monoxeno", "monoxeno")} (directo)</strong> sin reproducción sexual ni migración pulmonar; alterna entre quiste ambiental y trofozoíto colónico ${c(1, 3, 4)}.`
        },
        {
          label: "HOSPEDEROS Y RESERVORIOS",
          html: `<strong>Hospedero definitivo y único reservorio natural:</strong> el ser humano (incluidos portadores asintomáticos excretores de quistes). Sin vectores biológicos ${c(1, 3, 4)}.`
        },
        {
          label: "VÍA DE ENTRADA Y TRANSMISIÓN",
          html: `<strong>Vía digestiva fecal-oral:</strong> ingestión de <strong>quistes maduros tetranucleados</strong> en agua, verduras o manos contaminadas (y contacto oro-anal) ${c(1, 2, 3, 4)}.`
        }
      ],
      clinicaBlock: {
        heading: "Cuadro Clínico Pivote y Complicaciones",
        bullets: [
          `<strong>Incubación y portadores:</strong> 2 a 4 semanas (rango de días a meses); hasta ~90 % cursa como <strong>colonización luminal asintomática</strong> que mantiene la transmisión ${c(1, 2, 3)}.`,
          `<strong>Colitis invasiva (disentería amebiana):</strong> Dolor cólico abdominal, <strong>tenesmo franco</strong> y evacuaciones frecuentes con <strong>moco y sangre</strong> ("en jalea de grosella"), habitualmente afebril o con febrícula ${c(1, 2, 3)}.`,
          `<strong>Absceso hepático amebiano (signo pivote):</strong> <strong>Fiebre en picos + dolor intenso en hipocondrio derecho</strong> irradiado al hombro y hepatomegalia dolorosa, <strong>aun en ausencia de diarrea previa</strong> (leucocitosis sin eosinofilia) ${c(1, 2, 3)}.`,
          `<strong>Complicaciones graves:</strong> Úlcera en "botón de camisa" con perforación colónica (peritonitis), <strong>ameboma</strong> cecal, megacolon tóxico y rotura de absceso hepático a pleura o pericardio ${c(1, 3)}.`
        ]
      },
      tratamientoBlock: {
        heading: "Tratamiento de Elección, Diana Molecular y Prevención",
        bullets: [
          `<strong>Primera línea (amebiasis tisular e intestinal invasiva):</strong> ${t("nitroimidazoles", "Metronidazol o Tinidazol")} (acción tisular) <strong>seguido obligatoriamente</strong> de un ${t("amebicida_luminal", "amebicida luminal")} (<strong>Paromomicina</strong> o <strong>Yodoquinol</strong>) para erradicar quistes residuales y evitar recaídas/portadores ${c(1, 2, 3)}.`,
          `<strong>Portador asintomático:</strong> Monoterapia con <strong>amebicida luminal</strong> (paromomicina o yodoquinol) para cortar la cadena de transmisión fecal-oral ${c(1, 2, 3)}.`,
          `<strong>Diana molecular:</strong> Los nitroimidazoles son activados por <strong>ferredoxinas</strong> en anaerobios generando <strong>radicales nitro citotóxicos</strong> que fragmentan el ADN parasitario; la paromomicina bloquea la <strong>subunidad ribosómica 30S</strong> inhibiendo la síntesis proteica ${c(1, 2, 3)}.`,
          `<strong>Prevención clave:</strong> Agua potable (ebullición/filtración — el quiste resiste cloración habitual), lavado de manos, saneamiento y evitar riego con aguas residuales ${c(1, 3)}.`
        ]
      },
      cycleImage: {
        src: "assets/ciclos/01_entamoeba_histolytica.png",
        alt: "Ciclo biológico oficial CDC DPDx en español de Entamoeba histolytica (Amebiasis).",
        caption: "(1) Quistes/trofozoítos en heces (d) → (2) Ingestión de quistes maduros (i) → (3) Desenquistamiento en íleon → (4) Trofozoítos en colon (colonización A, invasión intestinal B o hepática portal C) → (5) Enquistamiento. CDC DPDx [4]."
      },
      routeSteps: [
        {
          num: 1,
          title: "1. Ingestión",
          bullets: [
            "Entrada digestiva por agua, verduras o manos contaminadas.",
            "El quiste maduro tetranucleado resiste el pH gástrico."
          ],
          phaseType: "infectante",
          phaseLabel: "FASE INFECTANTE"
        },
        {
          num: 2,
          title: "2. Desenquistamiento",
          bullets: [
            "Intestino delgado (íleon terminal).",
            "Se disuelve la pared quística y emergen trofozoítos móviles."
          ],
          phaseType: "transito",
          phaseLabel: "TRÁNSITO / DESARROLLO"
        },
        {
          num: 3,
          title: "3. Colonización Colónica",
          bullets: [
            "Luz de ciego, colon ascendente y rectosigmoide.",
            "Multiplicación asexual activa por fisión binaria."
          ],
          phaseType: "vegetativa",
          phaseLabel: "FASE VEGETATIVA / ADULTA"
        },
        {
          num: 4,
          title: "4. Invasión y Vena Porta",
          bullets: [
            "Lectina Gal/GalNAc, amebaporos y proteasas → úlcera en botón de camisa.",
            "Rama extraintestinal portal hacia hígado (absceso hepático)."
          ],
          phaseType: "patogena",
          phaseLabel: "FASE PATÓGENA / ALERTA"
        },
        {
          num: 5,
          title: "5. Enquistamiento y Salida",
          bullets: [
            "Colon distal → heces formadas (quistes) o diarreicas (trofozoítos).",
            "Solo el quiste maduro sobrevive en el ambiente y cierra el ciclo."
          ],
          phaseType: "diagnostica",
          phaseLabel: "FASE DIAGNÓSTICA"
        }
      ]
    },

    /* ======================================================================
       02 / 17 · GIARDIA DUODENALIS
       ====================================================================== */
    {
      id: "lab-02",
      teoriaSlideId: "teoria-p02",
      code: "L02",
      orderLabel: "02 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      taxonBadge: "PROTOZOARIO · MASTIGOPHORA",
      title: "Giardia duodenalis",
      shortTitle: "02 / 17 · G. duodenalis (Ciclo)",
      disease: "Giardiasis (síndrome malabsortivo, esteatorrea e intolerancia secundaria a la lactosa)",
      accent: "emerald",
      section: "laboratorio",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterTreatment: "Metronidazol / Tinidazol · Alt: Nitazoxanida",
      quickCards: [
        {
          label: "TIPO DE CICLO BIOLÓGICO",
          html: `Ciclo <strong>${t("monoxeno", "monoxeno")} (directo)</strong> estrictamente luminal en intestino delgado proximal (<strong>NO invade tejidos</strong>) ${c(1, 3, 4)}.`
        },
        {
          label: "HOSPEDEROS Y RESERVORIOS",
          html: `<strong>Humanos y mamíferos reservorios</strong> (perros, gatos, castores, ganado — potencial zoonótico en ensamblajes A y B). Sin vectores biológicos ${c(1, 2, 4)}.`
        },
        {
          label: "VÍA DE ENTRADA Y TRANSMISIÓN",
          html: `<strong>Vía fecal-oral</strong> por ingestión de <strong>quistes ovalados maduros</strong> en agua, alimentos o persona-persona (guarderías); <strong>dosis infectante baja: 10–25 quistes</strong> ${c(1, 2, 3, 4)}.`
        }
      ],
      clinicaBlock: {
        heading: "Cuadro Clínico Pivote y Complicaciones",
        bullets: [
          `<strong>Incubación y portación:</strong> 1 a 3 semanas (promedio 7–14 días); son frecuentes los portadores asintomáticos en guarderías y áreas endémicas ${c(1, 2, 3)}.`,
          `<strong>Síndrome malabsortivo pivote:</strong> <strong>Diarrea acuosa fétida sin sangre ni moco</strong>, heces pálidas, grasosas y flotantes (<strong>esteatorrea</strong>), distensión abdominal, flatulencia sulfurosa y eructos fétidos ${c(1, 2, 3)}.`,
          `<strong>Secuela característica:</strong> <strong>Intolerancia secundaria a la lactosa</strong> por pérdida de disacaridasas del borde en cepillo que puede persistir semanas tras la erradicación ${c(1, 3)}.`,
          `<strong>Complicaciones:</strong> Desnutrición calórico-proteica, déficit de vitaminas liposolubles (A, D, E, K), pérdida ponderal y retraso del crecimiento en escolares; infección refractaria en déficit de <strong>IgA</strong> ${c(1, 2, 3)}.`
        ]
      },
      tratamientoBlock: {
        heading: "Tratamiento de Elección, Diana Molecular y Prevención",
        bullets: [
          `<strong>Primera línea:</strong> ${t("nitroimidazoles", "Tinidazol o Metronidazol")} por vía oral; alternativa pediátrica o en refractarios: ${t("nitazoxanida", "Nitazoxanida")}; en embarazo (1.er trimestre): <strong>Paromomicina</strong> (no absorbible) ${c(1, 2, 3)}.`,
          `<strong>Diana molecular:</strong> Los nitroimidazoles son activados por la enzima <strong>piruvato:ferredoxina oxidorreductasa (PFOR)</strong> del protozoario anaerobio (que posee <strong>mitosomas</strong>, no hidrogenosomas funcionales), generando radicales libres que dañan el ADN y el citoesqueleto; la nitazoxanida bloquea directamente la transferencia electrónica dependiente de <strong>PFOR</strong> ${c(1, 2, 3)}.`,
          `<strong>Prevención clave:</strong> Hervir o filtrar agua de consumo (quiste resistente a cloración estándar), higiene estricta en guarderías, cambio de pañales y lavado de alimentos crudos ${c(1, 3)}.`
        ]
      },
      cycleImage: {
        src: "assets/ciclos/02_giardia_duodenalis.png",
        alt: "Ciclo biológico oficial CDC DPDx en español de Giardia duodenalis (Giardiasis).",
        caption: "(1) Quistes eliminados en heces (d) → (2) Ingestión por agua/alimentos/manos (i) → (3) Desenquistamiento en duodeno (2 trofozoítos/quiste) → (4) Adhesión y fisión binaria longitudinal → (5) Enquistamiento distal. CDC DPDx [4]."
      },
      routeSteps: [
        {
          num: 1,
          title: "1. Ingestión de Quistes",
          bullets: [
            "Agua, alimentos o contacto fecal-oral (guarderías).",
            "Dosis mínima (10–25 quistes); doble pared resiste ácido gástrico."
          ],
          phaseType: "infectante",
          phaseLabel: "FASE INFECTANTE"
        },
        {
          num: 2,
          title: "2. Desenquistamiento",
          bullets: [
            "Duodeno proximal estimulado por pH gástrico y bilis.",
            "Cada quiste tetranucleado origina 2 trofozoítos binucleados."
          ],
          phaseType: "transito",
          phaseLabel: "TRÁNSITO / DESARROLLO"
        },
        {
          num: 3,
          title: "3. Adhesión y Fisión",
          bullets: [
            "Duodeno y yeyuno: fijación con disco suctorio ventral.",
            "Multiplicación por fisión binaria longitudinal sin invadir mucosa."
          ],
          phaseType: "vegetativa",
          phaseLabel: "FASE VEGETATIVA / ADULTA"
        },
        {
          num: 4,
          title: "4. Malabsorción",
          bullets: [
            "Atrofia vellositaria, ruptura de ZO-1 y pérdida de disacaridasas.",
            "Origina esteatorrea, distensión e intolerancia a lactosa."
          ],
          phaseType: "patogena",
          phaseLabel: "FASE PATÓGENA / ALERTA"
        },
        {
          num: 5,
          title: "5. Enquistamiento Distal",
          bullets: [
            "Íleon distal y colon → quistes en heces formadas (trofozoítos en diarrea).",
            "Quiste inmediatamente infectante al excretarse."
          ],
          phaseType: "diagnostica",
          phaseLabel: "FASE DIAGNÓSTICA"
        }
      ]
    },

    /* ======================================================================
       03 / 17 · CRYPTOSPORIDIUM SPP.
       ====================================================================== */
    {
      id: "lab-03",
      teoriaSlideId: "teoria-p03",
      code: "L03",
      orderLabel: "03 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      taxonBadge: "PROTOZOARIO · SPOROZOA / APICOMPLEXA",
      title: "Cryptosporidium spp.",
      shortTitle: "03 / 17 · Cryptosporidium (Ciclo)",
      disease: "Criptosporidiosis (diarrea acuosa secretora; diarrea crónica grave y colangitis en VIH/CD4 < 100)",
      accent: "emerald",
      section: "laboratorio",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterTreatment: "Rehidratación + Nitazoxanida · TAR en VIH (restaurar CD4+)",
      quickCards: [
        {
          label: "TIPO DE CICLO BIOLÓGICO",
          html: `Ciclo <strong>${t("monoxeno", "monoxeno")}</strong> completo (asexual <strong>merogonia</strong> + sexual <strong>gametogonia</strong>) con <strong>autoinfección interna</strong> en el mismo hospedero ${c(1, 2, 4)}.`
        },
        {
          label: "HOSPEDEROS Y RESERVORIOS",
          html: `<strong>Humanos</strong> (<em>C. hominis</em>, antroponótico) y <strong>ganado bovino joven / mamíferos</strong> (<em>C. parvum</em>, zoonótico) ${c(1, 2, 3, 4)}.`
        },
        {
          label: "VÍA DE ENTRADA Y TRANSMISIÓN",
          html: `<strong>Vía fecal-oral hídrica</strong> (agua potable, albercas recreativas — resiste cloro) o contacto directo; ingresa el <strong>ooquiste esporulado</strong> ya infectante al excretarse ${c(1, 2, 3, 4)}.`
        }
      ],
      clinicaBlock: {
        heading: "Cuadro Clínico Pivote y Complicaciones",
        bullets: [
          `<strong>Incubación:</strong> 5 a 10 días (rango 2–14 días) tras la exposición hídrica o zoonótica ${c(1, 2)}.`,
          `<strong>Inmunocompetentes:</strong> <strong>Diarrea acuosa profusa no sanguinolenta</strong>, dolor cólico abdominal, náuseas y febrícula; habitualmente <strong>autolimitada</strong> en 1 a 2 semanas ${c(1, 2, 3)}.`,
          `<strong>Inmunocomprometidos (VIH/SIDA con CD4+ &lt; 100 células/µL — pivote de examen):</strong> Diarrea acuosa secretora crónica y voluminosa (varios litros/día), <strong>deshidratación grave, caquexia</strong> y malabsorción persistente por ciclo de <strong>autoinfección</strong> ${c(1, 2, 3)}.`,
          `<strong>Complicaciones extraintestinales:</strong> Diseminación al epitelio biliar (<strong>colangitis esclerosante</strong>, colecistitis alitiásica) y, raramente, al tracto respiratorio ${c(1, 2, 3)}.`
        ]
      },
      tratamientoBlock: {
        heading: "Tratamiento de Elección, Diana Molecular y Prevención",
        bullets: [
          `<strong>Inmunocompetentes:</strong> Rehidratación oral/hidroelectrolítica + ${t("nitazoxanida", "Nitazoxanida")} (acorta duración de diarrea y excreción de ooquistes) ${c(1, 2, 3)}.`,
          `<strong>VIH / Inmunodepresión grave:</strong> La medida curativa definitiva es la <strong>restauración inmunitaria (Terapia Antirretroviral, TAR)</strong> para elevar linfocitos T CD4+ (&gt; 100/µL), junto con soporte hidroelectrolítico y nitazoxanida adyuvante ${c(1, 2, 3)}.`,
          `<strong>Diana molecular:</strong> La <strong>nitazoxanida</strong> inhibe la enzima <strong>piruvato:ferredoxina oxidorreductasa (PFOR)</strong> esencial en el metabolismo energético anaerobio del parásito ${c(1, 2, 3)}.`,
          `<strong>Prevención clave:</strong> Los ooquistes son <strong>altamente resistentes a la cloración convencional</strong>; priorizar <strong>ebullición</strong> del agua o filtración (&lt; 1 µm), higiene de manos y evitar albercas durante episodios diarreicos ${c(1, 2, 3)}.`
        ]
      },
      cycleImage: {
        src: "assets/ciclos/03_cryptosporidium.png",
        alt: "Ciclo biológico oficial CDC DPDx en español de Cryptosporidium spp. mostrando ciclo asexual, sexual y autoinfección.",
        caption: "(1) Ooquiste pared gruesa en heces (d) → (2–3) Ingestión (i) → Merogonia I/II y Gametogonia en borde apical del enterocito → Ooquistes de pared gruesa (excreción) y pared delgada (autoinfección). CDC DPDx [4]."
      },
      routeSteps: [
        {
          num: 1,
          title: "1. Ingestión de Ooquiste",
          bullets: [
            "Agua potable, albercas recreativas o contacto zoonótico.",
            "Ooquiste esporulado (4 esporozoítos) ya infectante al excretarse."
          ],
          phaseType: "infectante",
          phaseLabel: "FASE INFECTANTE"
        },
        {
          num: 2,
          title: "2. Invasión del Enterocito",
          bullets: [
            "Íleon y yeyuno: liberación de 4 esporozoítos móviles.",
            "Ubicación intracelular pero extracitoplasmática en borde en cepillo."
          ],
          phaseType: "transito",
          phaseLabel: "TRÁNSITO / DESARROLLO"
        },
        {
          num: 3,
          title: "3. Merogonia y Gametogonia",
          bullets: [
            "Merontes tipo I y II (asexual) + micro/macrogamontes (sexual).",
            "Fecundación y esporulación in situ dentro del epitelio."
          ],
          phaseType: "vegetativa",
          phaseLabel: "FASE VEGETATIVA / ADULTA"
        },
        {
          num: 4,
          title: "4. Autoinfección Interna",
          bullets: [
            "Ooquistes de pared delgada (20 %) eclosionan dentro del mismo huésped.",
            "Perpetúa diarrea profusa crónica si hay déficit de T CD4+."
          ],
          phaseType: "patogena",
          phaseLabel: "FASE PATÓGENA / ALERTA"
        },
        {
          num: 5,
          title: "5. Excreción Pared Gruesa",
          bullets: [
            "Ooquistes de pared gruesa (80 %) salen en heces.",
            "Detectables por Ziehl-Neelsen modificado / Kinyoun (4.2–5.4 µm)."
          ],
          phaseType: "diagnostica",
          phaseLabel: "FASE DIAGNÓSTICA"
        }
      ]
    },

    /* ======================================================================
       04 / 17 · BALANTIOIDES COLI
       ====================================================================== */
    {
      id: "lab-04",
      teoriaSlideId: "teoria-p04",
      code: "L04",
      orderLabel: "04 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      taxonBadge: "PROTOZOARIO · CILIOPHORA",
      title: "Balantioides coli",
      shortTitle: "04 / 17 · B. coli (Ciclo)",
      disease: "Balantidiasis (disentería balantidiana y colitis ulcerativa zoonótica)",
      accent: "emerald",
      section: "laboratorio",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterTreatment: "Tetraciclina / Doxiciclina · Alt: Metronidazol o Yodoquinol",
      quickCards: [
        {
          label: "TIPO DE CICLO BIOLÓGICO",
          html: `Ciclo <strong>${t("monoxeno", "monoxeno")} zoonótico</strong> directo; el trofozoíto se divide por fisión binaria transversal y realiza ${t("conjugacion", "conjugación")} ${c(1, 3, 4)}.`
        },
        {
          label: "HOSPEDEROS Y RESERVORIOS",
          html: `<strong>Reservorio natural principal: el cerdo</strong> (donde suele ser comensal; NO es hospedero intermediario). El humano es hospedero susceptible ${c(1, 2, 3, 4)}.`
        },
        {
          label: "VÍA DE ENTRADA Y TRANSMISIÓN",
          html: `<strong>Vía fecal-oral:</strong> ingestión de <strong>quistes esféricos</strong> en agua o alimentos contaminados con heces porcinas o humanas (NO por comer carne de cerdo) ${c(1, 2, 3, 4)}.`
        }
      ],
      clinicaBlock: {
        heading: "Cuadro Clínico Pivote y Complicaciones",
        bullets: [
          `<strong>Formas asintomática y crónica:</strong> Numerosos portadores asintomáticos; forma crónica con episodios alternantes de diarrea mucosa y estreñimiento con dolor cólico ${c(1, 2, 3)}.`,
          `<strong>Disentería balantidiana aguda (pivote):</strong> Evacuaciones diarreicas con <strong>moco, sangre y pus</strong>, tenesmo, náusea y pérdida de peso (clínicamente similar a la colitis amebiana) en personas expuestas a granjas porcinas ${c(1, 2, 3)}.`,
          `<strong>Factores predisponentes:</strong> Aclorhidria/hipoclorhidria, desnutrición, alcoholismo crónico e inmunodepresión ${c(1, 3)}.`,
          `<strong>Complicaciones graves:</strong> Úlceras colónicas amplias de base ancha con <strong>hemorragia digestiva masiva</strong>, apendicitis balantidiana y <strong>perforación colónica</strong> con peritonitis (alta letalidad) ${c(1, 3)}.`
        ]
      },
      tratamientoBlock: {
        heading: "Tratamiento de Elección, Diana Molecular y Prevención",
        bullets: [
          `<strong>Primera línea:</strong> <strong>Tetraciclinas</strong> (tetraciclina o doxiciclina; contraindicadas en embarazo y menores de 8 años) ${c(1, 2, 3)}.`,
          `<strong>Alternativas:</strong> ${t("nitroimidazoles", "Metronidazol")} o <strong>Yodoquinol</strong> (útiles en embarazadas y población pediátrica) ${c(1, 2, 3)}.`,
          `<strong>Diana molecular:</strong> Las <strong>tetraciclinas</strong> se unen reversiblemente a la <strong>subunidad ribosómica 30S</strong> (sitio A), bloqueando la unión del aminoacil-ARNt e inhibiendo la síntesis proteica del ciliado; el metronidazol daña el ADN por radicales nitro ${c(1, 2, 3)}.`,
          `<strong>Prevención clave:</strong> Saneamiento ambiental, separación higiénica de porquerizas respecto a fuentes de agua potable, ebullición del agua y lavado de manos en trabajadores porcinos ${c(1, 3)}.`
        ]
      },
      cycleImage: {
        src: "assets/ciclos/04_balantioides_coli.png",
        alt: "Ciclo biológico oficial CDC DPDx en español de Balantioides coli (Balantidiasis).",
        caption: "(1) Quistes/trofozoítos eliminados en heces (d) → (2) Ingestión de quistes contaminantes (i) → (3) Desenquistamiento en intestino delgado → (4) Colonización colónica y fisión binaria transversal → (5) Enquistamiento. CDC DPDx [4]."
      },
      routeSteps: [
        {
          num: 1,
          title: "1. Contaminación e Ingestión",
          bullets: [
            "Heces porcinas (reservorio) o humanas contaminan agua/alimentos.",
            "Ingestión fecal-oral de quistes esféricos de doble pared gruesa."
          ],
          phaseType: "infectante",
          phaseLabel: "FASE INFECTANTE"
        },
        {
          num: 2,
          title: "2. Desenquistamiento",
          bullets: [
            "Intestino delgado.",
            "El quiste libera un trofozoíto ciliado móvil (40–200 µm)."
          ],
          phaseType: "transito",
          phaseLabel: "TRÁNSITO / DESARROLLO"
        },
        {
          num: 3,
          title: "3. Colonización Colónica",
          bullets: [
            "Luz de ciego y colon rectosigmoide.",
            "Reproducción por fisión binaria transversal y conjugación."
          ],
          phaseType: "vegetativa",
          phaseLabel: "FASE VEGETATIVA / ADULTA"
        },
        {
          num: 4,
          title: "4. Invasión Mucosa",
          bullets: [
            "Secreción de hialuronidasa + acción abrasiva de cilios.",
            "Úlceras colónicas amplias con riesgo de hemorragia o perforación."
          ],
          phaseType: "patogena",
          phaseLabel: "FASE PATÓGENA / ALERTA"
        },
        {
          num: 5,
          title: "5. Enquistamiento y Salida",
          bullets: [
            "Quistes resistentes en heces formadas; trofozoítos en diarrea.",
            "Identificación diagnóstica a 10× por macronúcleo arriñonado."
          ],
          phaseType: "diagnostica",
          phaseLabel: "FASE DIAGNÓSTICA"
        }
      ]
    },

    /* ======================================================================
       05 / 17 · BLASTOCYSTIS SP.
       ====================================================================== */
    {
      id: "lab-05",
      teoriaSlideId: "teoria-p05",
      code: "L05",
      orderLabel: "05 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      taxonBadge: "STRAMENOPILES · REINO CHROMISTA",
      title: "Blastocystis sp.",
      shortTitle: "05 / 17 · Blastocystis sp. (Ciclo)",
      disease: "Blastocistosis (significado clínico debatido; colonización frecuente y disbiosis por subtipos)",
      accent: "emerald",
      section: "laboratorio",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterTreatment: "No tratar asintomáticos · Sintomáticos persistentes: Metronidazol / TMP-SMX",
      quickCards: [
        {
          label: "TIPO DE CICLO BIOLÓGICO",
          html: `<strong>Ciclo propuesto (no completamente establecido por CDC DPDx):</strong> probable transmisión fecal-oral directa con formas pleomórficas intestinales ${c(1, 3, 4)}.`
        },
        {
          label: "HOSPEDEROS Y RESERVORIOS",
          html: `<strong>Humanos y múltiples animales</strong> (mamíferos y aves) comparten subtipos genéticos (ST1–ST17+; potencial zoonótico) ${c(1, 3, 4)}.`
        },
        {
          label: "VÍA DE ENTRADA Y TRANSMISIÓN",
          html: `<strong>Vía fecal-oral propuesta:</strong> se postula al <strong>quiste de pared gruesa</strong> como estadio infectante (hipótesis no confirmada definitivamente) ${c(1, 3, 4)}.`
        }
      ],
      clinicaBlock: {
        heading: "Cuadro Clínico Pivote y Complicaciones",
        bullets: [
          `<strong>Colonización asintomática (regla pivote):</strong> Hallazgo sumamente frecuente en personas sanas; <strong>detección en heces NO equivale automáticamente a enfermedad</strong> (descartar siempre otros patógenos) ${c(1, 3, 4)}.`,
          `<strong>Cuadro sintomático asociado a subtipos (ST1, ST3, ST4) y alta carga (&gt; 5 formas/campo 40×):</strong> Diarrea acuosa no sanguinolenta, dolor abdominal cólico, meteorismo, flatulencia y náusea ${c(1, 3)}.`,
          `<strong>Manifestaciones asociadas en estudio:</strong> Posible relación con síndrome de intestino irritable (SII), alteración de la microbiota (disbiosis) y episodios de urticaria aguda/crónica ${c(1, 3)}.`
        ]
      },
      tratamientoBlock: {
        heading: "Tratamiento de Elección, Diana Molecular y Prevención",
        bullets: [
          `<strong>Criterio terapéutico clave:</strong> <strong>NO tratar portadores asintomáticos</strong>. Indicar terapia solo en pacientes con síntomas gastrointestinales persistentes tras descartar otras etiologías ${c(1, 3, 4)}.`,
          `<strong>Opciones en sintomáticos:</strong> ${t("nitroimidazoles", "Metronidazol")} (primera opción clásica, aunque existe variabilidad de respuesta por subtipo); alternativas: <strong>Trimetoprim-sulfametoxazol (TMP-SMX)</strong> o ${t("nitazoxanida", "Nitazoxanida")} ${c(1, 3)}.`,
          `<strong>Diana molecular:</strong> Metronidazol genera radicales nitro que dañan el ADN en anaerobios estrictos; TMP-SMX ejerce ${t("bloqueo_folatos", "bloqueo secuencial de folatos")} (DHPS + DHFR); nitazoxanida inhibe la vía energética PFOR ${c(1, 2, 3)}.`,
          `<strong>Prevención clave:</strong> Lavado de manos, agua potable segura, manejo higiénico de alimentos y control sanitario al convivir con animales ${c(1, 3)}.`
        ]
      },
      cycleImage: {
        src: "assets/ciclos/05_blastocystis.png",
        alt: "Ciclo biológico propuesto CDC DPDx en español de Blastocystis sp.",
        caption: "Esquema CDC DPDx: transmisión fecal-oral propuesta con estadio infectante aún no confirmado; formas observadas en heces y cultivo (quiste, vacuolar, fisión binaria, granular y ameboide). CDC DPDx [4]."
      },
      routeSteps: [
        {
          num: 1,
          title: "1. Ingestión Propuesta",
          bullets: [
            "Agua, alimentos o manos contaminadas (hipótesis fecal-oral).",
            "Se propone al quiste de pared gruesa como forma resistente."
          ],
          phaseType: "infectante",
          phaseLabel: "FASE INFECTANTE (HIPÓTESIS)"
        },
        {
          num: 2,
          title: "2. Desenquistamiento",
          bullets: [
            "Tránsito gastrointestinal hacia intestino grueso.",
            "Etapa propuesta de transformación a formas vegetativas."
          ],
          phaseType: "transito",
          phaseLabel: "TRÁNSITO / DESARROLLO"
        },
        {
          num: 3,
          title: "3. Colonización Vacuolar",
          bullets: [
            "Luz y mucosa de ciego y colon sin invasión profunda.",
            "Multiplicación principal por fisión binaria."
          ],
          phaseType: "vegetativa",
          phaseLabel: "FASE VEGETATIVA / ADULTA"
        },
        {
          num: 4,
          title: "4. Alteración Epitelial",
          bullets: [
            "Cisteína-proteasas degradan IgA y alteran ocludina / ZO-1.",
            "Dependiente de subtipo (ST1/ST3/ST4) y carga parasitaria."
          ],
          phaseType: "patogena",
          phaseLabel: "FASE PATÓGENA / ALERTA"
        },
        {
          num: 5,
          title: "5. Excreción Fecal",
          bullets: [
            "Eliminación de formas vacuolares y quistes en heces.",
            "Diagnóstico por forma vacuolar en \"anillo de sello\" (8–10 µm)."
          ],
          phaseType: "diagnostica",
          phaseLabel: "FASE DIAGNÓSTICA"
        }
      ]
    },

    /* ======================================================================
       06 / 17 · TRYPANOSOMA CRUZI
       ====================================================================== */
    {
      id: "lab-06",
      teoriaSlideId: "teoria-p06",
      code: "L06",
      orderLabel: "06 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      taxonBadge: "PROTOZOARIO · MASTIGOPHORA",
      title: "Trypanosoma cruzi",
      shortTitle: "06 / 17 · T. cruzi (Ciclo)",
      disease: "Enfermedad de Chagas (tripanosomiasis americana: fase aguda, indeterminada y crónica cardíaca/digestiva)",
      accent: "emerald",
      section: "laboratorio",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterTreatment: "Benznidazol (elección) o Nifurtimox (fase aguda / crónica temprana)",
      quickCards: [
        {
          label: "TIPO DE CICLO BIOLÓGICO",
          html: `Ciclo <strong>${t("polixeno", "heteroxeno")} vectorial</strong> sin fase quística; multiplicación exclusiva en <strong>amastigotes</strong> (mamífero) y <strong>epimastigotes</strong> (insecto) ${c(1, 3, 4)}.`
        },
        {
          label: "HOSPEDEROS Y RESERVORIOS",
          html: `<strong>Vector biológico:</strong> chinches triatominas ("besuconas": <em>Triatoma, Rhodnius, Meccus</em>). <strong>Reservorios:</strong> humanos y numerosos mamíferos domésticos/silvestres ${c(1, 2, 3, 4)}.`
        },
        {
          label: "VÍA DE ENTRADA Y TRANSMISIÓN",
          html: `<strong>Contaminación por heces del vector</strong> (NO por saliva/picadura): <strong>tripomastigote metacíclico</strong> entra por rascado o conjuntiva. Vías alternas: congénita, transfusión, trasplante y oral ${c(1, 2, 3, 4)}.`
        }
      ],
      clinicaBlock: {
        heading: "Cuadro Clínico Pivote y Complicaciones",
        bullets: [
          `<strong>Fase aguda (1–2 sem de incubación; alta parasitemia):</strong> Fiebre, malestar, hepatoesplenomegalia, <strong>chagoma de inoculación</strong> cutáneo o el patognomónico ${t("signo_romana", "signo de Romaña")} (edema bipalpebral unilateral indoloro + adenopatía preauricular); riesgo de miocarditis o meningoencefalitis aguda ${c(1, 2, 3)}.`,
          `<strong>Fase indeterminada:</strong> Latencia clínica asintomática de 10 a 30 años con serología positiva y parasitemia muy escasa (el 70 % permanece aquí toda la vida) ${c(1, 2, 3)}.`,
          `<strong>Fase crónica (~30 % — pivote de examen):</strong> <strong>Miocardiopatía chagásica dilatada</strong> (bloqueo de rama derecha, hemibloqueo anterior izquierdo, arritmias malignas, aneurisma apical, muerte súbita) y <strong>megavísceras</strong> (megaesófago y megacolon por denervación de plexos de Auerbach y Meissner) ${c(1, 2, 3)}.`
        ]
      },
      tratamientoBlock: {
        heading: "Tratamiento de Elección, Diana Molecular y Prevención",
        bullets: [
          `<strong>Primera línea:</strong> ${t("benznidazol", "Benznidazol")} (elección por mejor tolerabilidad) o <strong>Nifurtimox</strong>; máxima eficacia en <strong>fase aguda, infección congénita, reactivaciones y fase crónica temprana</strong> (reducen carga parasitaria, pero <strong>no revierten la fibrosis cardíaca establecida</strong>) ${c(1, 2, 3)}.`,
          `<strong>Diana molecular:</strong> Ambos son profármacos activados por la <strong>nitrorreductasa tipo I (NTR)</strong> del parásito: el <strong>benznidazol</strong> forma metabolitos electrofílicos que aducen ADN, proteínas y lípidos inhibiendo la síntesis de ácidos nucleicos; el <strong>nifurtimox</strong> genera radicales nitro y especies reactivas de oxígeno (O₂⁻, H₂O₂) que superan la limitada defensa antioxidante (tripanotión) de <em>T. cruzi</em> ${c(1, 2, 3)}.`,
          `<strong>Prevención clave:</strong> Mejoramiento de vivienda rural (sellado de grietas en adobe/techos de palma), control vectorial con insecticidas, tamizaje obligatorio en bancos de sangre/trasplantes y control prenatal ${c(1, 2, 3)}.`
        ]
      },
      cycleImage: {
        src: "assets/ciclos/06_trypanosoma_cruzi.png",
        alt: "Ciclo biológico oficial CDC DPDx en español de Trypanosoma cruzi (Enfermedad de Chagas).",
        caption: "(1) Triatomino defeca tripomastigotes metacíclicos (i) → (2–3) Invasión celular y fisión de amastigotes → (4) Tripomastigotes sanguíneos (d) → (5–8) Ingestión por vector, epimastigotes en intestino medio y metacíclicos en recto. CDC DPDx [4]."
      },
      routeSteps: [
        {
          num: 1,
          title: "1. Deyección Vectorial",
          bullets: [
            "Triatomino defeca tripomastigotes metacíclicos cerca de la picadura.",
            "Entran por rascado de piel lesionada o mucosa conjuntival."
          ],
          phaseType: "infectante",
          phaseLabel: "FASE INFECTANTE"
        },
        {
          num: 2,
          title: "2. Transformación Celular",
          bullets: [
            "Invasión de células nucleadas (cardiomiocitos, músculo liso, glía).",
            "Escape de vacuola (Tc-TOX) y diferenciación a amastigotes."
          ],
          phaseType: "transito",
          phaseLabel: "TRÁNSITO / DESARROLLO"
        },
        {
          num: 3,
          title: "3. Replicación Intracelular",
          bullets: [
            "Fisión binaria de amastigotes formando pseudoquistes tisulares.",
            "Diferenciación a tripomastigotes y lisis de la célula hospedera."
          ],
          phaseType: "vegetativa",
          phaseLabel: "FASE VEGETATIVA / ADULTA"
        },
        {
          num: 4,
          title: "4. Daño Cardíaco y Digestivo",
          bullets: [
            "Inflamación crónica CD8+ y autoinmunidad por mimetismo molecular.",
            "Fibrosis miocárdica, arritmias y megaesófago/megacolon."
          ],
          phaseType: "patogena",
          phaseLabel: "FASE PATÓGENA / ALERTA"
        },
        {
          num: 5,
          title: "5. Sangre y Ciclo en Chinche",
          bullets: [
            "Tripomastigotes sanguíneos en aguda (NO se dividen en sangre).",
            "En el vector: epimastigotes (intestino medio) → metacíclicos (recto)."
          ],
          phaseType: "diagnostica",
          phaseLabel: "FASE DIAGNÓSTICA"
        }
      ]
    },

    /* ======================================================================
       07 / 17 · LEISHMANIA MEXICANA
       ====================================================================== */
    {
      id: "lab-07",
      teoriaSlideId: "teoria-p07",
      code: "L07",
      orderLabel: "07 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      taxonBadge: "PROTOZOARIO · MASTIGOPHORA",
      title: "Leishmania mexicana",
      shortTitle: "07 / 17 · L. mexicana (Ciclo)",
      disease: "Leishmaniasis cutánea localizada (\"úlcera de los chicleros\") y cutánea difusa",
      accent: "emerald",
      section: "laboratorio",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterTreatment: "Antimoniales pentavalentes (Glucantime) · Alt: Miltefosina / Termoterapia",
      quickCards: [
        {
          label: "TIPO DE CICLO BIOLÓGICO",
          html: `Ciclo <strong>${t("polixeno", "heteroxeno")} vectorial</strong> sin fase quística; alterna entre <strong>promastigote</strong> (flebótomo) y <strong>amastigote intracelular</strong> (macrófago) ${c(1, 3, 4)}.`
        },
        {
          label: "HOSPEDEROS Y RESERVORIOS",
          html: `<strong>Vector biológico:</strong> hembra de flebótomo <strong><em>Lutzomyia</em></strong> ("mosca chiclera"/papalotilla). <strong>Reservorios silvestres:</strong> roedores selváticos y marsupiales (sureste de México) ${c(1, 2, 3, 4)}.`
        },
        {
          label: "VÍA DE ENTRADA Y TRANSMISIÓN",
          html: `<strong>Inoculación directa por picadura</strong> del flebótomo hembra (contraste con <em>T. cruzi</em>), que inyecta <strong>promastigotes metacíclicos</strong> en la dermis ${c(1, 2, 3, 4)}.`
        }
      ],
      clinicaBlock: {
        heading: "Cuadro Clínico Pivote y Complicaciones",
        bullets: [
          `<strong>Incubación:</strong> 2 semanas a varios meses tras exposición en zonas selváticas o rurales endémicas ${c(1, 2, 3)}.`,
          `<strong>Leishmaniasis cutánea localizada (LCL — respuesta Th1):</strong> Pápula eritematosa en zona expuesta que evoluciona a <strong>úlcera crónica indolora de fondo limpio y bordes elevados indurados ("en cráter")</strong>; cuando afecta el pabellón auricular destruye el cartílago (<strong>"úlcera de los chicleros"</strong>) ${c(1, 2, 3)}.`,
          `<strong>Leishmaniasis cutánea difusa (LCD — anergia Th2):</strong> Forma rara grave en pacientes con respuesta celular deficiente (IL-4/IL-10): múltiples placas y nódulos infiltrados <strong>no ulcerados</strong> ricos en amastigotes que simulan lepra lepromatosa ${c(1, 2, 3)}.`,
          `<strong>Complicaciones:</strong> Sobreinfección bacteriana secundaria, cicatrices deformantes y mutilación del pabellón auricular ${c(1, 3)}.`
        ]
      },
      tratamientoBlock: {
        heading: "Tratamiento de Elección, Diana Molecular y Prevención",
        bullets: [
          `<strong>Primera línea:</strong> <strong>Antimoniales pentavalentes</strong> (antimoniato de meglumina / Glucantime® o estibogluconato de sodio, intralesional o sistémico según extensión) ${c(1, 2, 3)}.`,
          `<strong>Alternativas:</strong> <strong>Miltefosina</strong> (vía oral; teratogénica), <strong>Anfotericina B liposomal</strong> o terapias locales (termoterapia / crioterapia en lesiones únicas pequeñas) ${c(1, 2, 3)}.`,
          `<strong>Diana molecular:</strong> Los <strong>antimoniales pentavalentes (Sb⁵⁺)</strong> se reducen a <strong>Sb³⁺</strong> activo, que inhibe la <strong>tripanotión reductasa</strong>, la glucólisis y la β-oxidación de ácidos grasos induciendo estrés oxidativo y apoptosis del amastigote; la <strong>miltefosina</strong> altera el metabolismo de fosfolípidos de membrana y la vía PI3K/Akt; la anfotericina B se une al <strong>ergosterol</strong> formando poros ${c(1, 2, 3)}.`,
          `<strong>Prevención clave:</strong> Repelentes cutáneos, ropa protectora de manga larga, pabellones/mosquiteros de malla fina (los flebótomos atraviesan mallas comunes) y evitar actividad selvática crepuscular ${c(1, 3)}.`
        ]
      },
      cycleImage: {
        src: "assets/ciclos/07_leishmania_mexicana.png",
        alt: "Ciclo biológico oficial CDC DPDx en español de Leishmania spp. (Leishmaniasis).",
        caption: "(1) Picadura de flebótomo inocula promastigotes (i) → (2–4) Fagocitosis por macrófagos y replicación de amastigotes (d) → (5–8) Ingestión por flebótomo, transformación a promastigotes y migración a probóscide. CDC DPDx [4]."
      },
      routeSteps: [
        {
          num: 1,
          title: "1. Inoculación por Picadura",
          bullets: [
            "Hembra de Lutzomyia inyecta promastigotes metacíclicos en dermis.",
            "Exposición selvática en áreas expuestas (cara, oreja, extremidades)."
          ],
          phaseType: "infectante",
          phaseLabel: "FASE INFECTANTE"
        },
        {
          num: 2,
          title: "2. Fagocitosis Silenciosa",
          bullets: [
            "gp63 (leishmanolisina) y LPG evitan lisis y estallido oxidativo.",
            "Dentro del fagolisosoma el promastigote se vuelve amastigote."
          ],
          phaseType: "transito",
          phaseLabel: "TRÁNSITO / DESARROLLO"
        },
        {
          num: 3,
          title: "3. Replicación en Macrófagos",
          bullets: [
            "Amastigotes (1–5 µm) se dividen por fisión binaria longitudinal.",
            "Lisis del macrófago e infección de fagocitos dérmicos vecinos."
          ],
          phaseType: "vegetativa",
          phaseLabel: "FASE VEGETATIVA / ADULTA"
        },
        {
          num: 4,
          title: "4. Úlcera del Chiclero",
          bullets: [
            "Respuesta Th1 → úlcera indolora de bordes elevados (destruye cartílago).",
            "Anergia Th2 → nódulos diseminados (leishmaniasis cutánea difusa)."
          ],
          phaseType: "patogena",
          phaseLabel: "FASE PATÓGENA / ALERTA"
        },
        {
          num: 5,
          title: "5. Diagnóstico y Vector",
          bullets: [
            "Amastigotes en raspado del borde activo (Giemsa / PCR).",
            "Flebótomo ingiere macrófagos → promastigotes metacíclicos en probóscide."
          ],
          phaseType: "diagnostica",
          phaseLabel: "FASE DIAGNÓSTICA"
        }
      ]
    },

    /* ======================================================================
       08 / 17 · TOXOPLASMA GONDII
       ====================================================================== */
    {
      id: "lab-08",
      teoriaSlideId: "teoria-p08",
      code: "L08",
      orderLabel: "08 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      taxonBadge: "PROTOZOARIO · SPOROZOA / APICOMPLEXA",
      title: "Toxoplasma gondii",
      shortTitle: "08 / 17 · T. gondii (Ciclo)",
      disease: "Toxoplasmosis (congénita — tétrada de Sabin; ocular y encefalitis en VIH/CD4 < 100)",
      accent: "emerald",
      section: "laboratorio",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterTreatment: "Pirimetamina + Sulfadiazina + Leucovorina · Gestación temprana: Espiramicina",
      quickCards: [
        {
          label: "TIPO DE CICLO BIOLÓGICO",
          html: `Ciclo <strong>${t("polixeno", "heteroxeno")} facultativo</strong> (${t("eurixeno", "eurixeno")}): sexual exclusivamente en intestino de félidos; asexual por ${t("endodiogenia", "endodiogenia")} en intermediarios ${c(1, 2, 3, 4)}.`
        },
        {
          label: "HOSPEDEROS Y RESERVORIOS",
          html: `<strong>Hospederos definitivos (únicos que excretan ooquistes):</strong> félidos (gato doméstico y silvestres). <strong>Intermediarios:</strong> humano, ganado, cerdos, roedores y aves ${c(1, 2, 3, 4)}.`
        },
        {
          label: "VÍA DE ENTRADA Y TRANSMISIÓN",
          html: `<strong>3 vías infectantes:</strong> (1) <strong>quistes tisulares</strong> en carne cruda/mal cocida, (2) <strong>ooquistes esporulados</strong> (agua/verduras/arena de gato) y (3) <strong>taquizoítos transplacentarios</strong> (o trasplante) ${c(1, 2, 3, 4)}.`
        }
      ],
      clinicaBlock: {
        heading: "Cuadro Clínico Pivote y Complicaciones",
        bullets: [
          `<strong>Inmunocompetente (80–90 % asintomático):</strong> Cuadro pseudomononucleósico leve con <strong>linfadenopatía cervical indolora</strong>, febrícula y astenia; evoluciona a quistes tisulares latentes de por vida ${c(1, 2, 3)}.`,
          `<strong>Toxoplasmosis congénita (primoinfección materna):</strong> Transmisión menos frecuente pero más grave en el 1.er trimestre; signo pivote: ${t("tetrada_sabin", "tétrada de Sabin")} (<strong>coriorretinitis, hidrocefalia, calcificaciones intracraneales y convulsiones</strong>) ${c(1, 2, 3)}.`,
          `<strong>Reactivación en VIH/SIDA (CD4+ &lt; 100/µL):</strong> <strong>Encefalitis toxoplásmica</strong> con fiebre, cefalea, focalidad neurológica, convulsiones y <strong>lesiones cerebrales múltiples con realce en anillo</strong> en RM/TC ${c(1, 2, 3)}.`,
          `<strong>Toxoplasmosis ocular:</strong> Coriorretinitis necrosante recurrente (lesión blanquecina retiniana con visión borrosa y riesgo de ceguera) ${c(1, 2, 3)}.`
        ]
      },
      tratamientoBlock: {
        heading: "Tratamiento de Elección, Diana Molecular y Prevención",
        bullets: [
          `<strong>Primera línea (encefalitis, ocular grave, congénita):</strong> <strong>Pirimetamina + Sulfadiazina + Ácido folínico (Leucovorina)</strong> para prevenir mielosupresión; alternativa en alergia a sulfas: <strong>Pirimetamina + Clindamicina</strong> o <strong>TMP-SMX</strong> ${c(1, 2, 3)}.`,
          `<strong>Primoinfección gestacional (&lt; 18 semanas sin infección fetal):</strong> <strong>Espiramicina</strong> (macrólido que se concentra en placenta reduciendo transmisión vertical; no cruza bien al feto) ${c(1, 2, 3)}.`,
          `<strong>Diana molecular:</strong> Sinergismo por ${t("bloqueo_folatos", "bloqueo secuencial de la síntesis de folatos")}: la <strong>sulfadiazina</strong> inhibe la <strong>dihidropteroato sintasa (DHPS)</strong> y la <strong>pirimetamina</strong> inhibe la <strong>dihidrofolato reductasa (DHFR)</strong>, impidiendo la síntesis de purinas/ADN del taquizoíto (actúan sobre taquizoítos, no erradican quistes tisulares) ${c(1, 2, 3)}.`,
          `<strong>Prevención clave:</strong> Cocción completa de carnes, lavado de frutas/verduras, higiene diaria de areneros de gatos (el ooquiste tarda 1–5 días en esporular) y evitar manipulación de heces felinas en gestantes ${c(1, 2, 3)}.`
        ]
      },
      cycleImage: {
        src: "assets/ciclos/08_toxoplasma_gondii.png",
        alt: "Ciclo biológico oficial CDC DPDx en español de Toxoplasma gondii (Toxoplasmosis).",
        caption: "(1) Félidos eliminan ooquistes no esporulados → (2) Esporulación 1–5 d → (3–4) Quistes tisulares en intermediarios → (6–9) Infección humana por carne, ooquistes o transplacentaria (10–11). CDC DPDx [4]."
      },
      routeSteps: [
        {
          num: 1,
          title: "1. Ciclo Felino y Esporulación",
          bullets: [
            "Fase sexual exclusiva en epitelio intestinal de félidos.",
            "Ooquistes maduran en el suelo en 1–5 días (2×4 esporozoítos)."
          ],
          phaseType: "transito",
          phaseLabel: "TRÁNSITO / DESARROLLO"
        },
        {
          num: 2,
          title: "2. Vías de Infección Humana",
          bullets: [
            "Ingestión de quistes tisulares en carne cruda u ooquistes fecales.",
            "También por taquizoítos vía transplacentaria o trasplante."
          ],
          phaseType: "infectante",
          phaseLabel: "FASE INFECTANTE"
        },
        {
          num: 3,
          title: "3. Diseminación Aguda",
          bullets: [
            "Taquizoítos en media luna invaden cualquier célula nucleada.",
            "Replicación rápida por endodiogenia con focos de necrosis."
          ],
          phaseType: "vegetativa",
          phaseLabel: "FASE VEGETATIVA / ADULTA"
        },
        {
          num: 4,
          title: "4. Latencia y Reactivación",
          bullets: [
            "Quistes tisulares con bradizoítos en cerebro, retina y músculo.",
            "En CD4+ < 100/µL se reactivan (encefalitis); en feto → tétrada de Sabin."
          ],
          phaseType: "patogena",
          phaseLabel: "FASE PATÓGENA / ALERTA"
        },
        {
          num: 5,
          title: "5. Diagnóstico Clínico",
          bullets: [
            "Serología IgM/IgG + prueba de avidez de IgG.",
            "PCR en LCR o líquido amniótico y biopsia tisular (el humano NO excreta ooquistes)."
          ],
          phaseType: "diagnostica",
          phaseLabel: "FASE DIAGNÓSTICA"
        }
      ]
    },

    /* ======================================================================
       09 / 17 · TRICHOMONAS VAGINALIS
       ====================================================================== */
    {
      id: "lab-09",
      teoriaSlideId: "teoria-p09",
      code: "L09",
      orderLabel: "09 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      taxonBadge: "PROTOZOARIO · MASTIGOPHORA",
      title: "Trichomonas vaginalis",
      shortTitle: "09 / 17 · T. vaginalis (Ciclo)",
      disease: "Tricomoniasis (ITS no viral más frecuente; vaginitis espumosa y cérvix en fresa)",
      accent: "emerald",
      section: "laboratorio",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterTreatment: "Metronidazol o Tinidazol oral (tratar siempre a la pareja sexual)",
      quickCards: [
        {
          label: "TIPO DE CICLO BIOLÓGICO",
          html: `Ciclo <strong>${t("monoxeno", "monoxeno")} directo</strong> con <strong>estadio único de trofozoíto</strong> (ausencia total de fase quística, ambiental o tisular profunda) ${c(1, 3, 4)}.`
        },
        {
          label: "HOSPEDEROS Y RESERVORIOS",
          html: `<strong>Exclusivamente el ser humano</strong> (tracto urogenital); el varón suele ser portador asintomático y principal reservorio transmisor. Sin vectores ${c(1, 2, 3, 4)}.`
        },
        {
          label: "VÍA DE ENTRADA Y TRANSMISIÓN",
          html: `<strong>Transmisión sexual directa</strong> por secreciones genitales con <strong>trofozoítos viables</strong> (estadio infectante = estadio diagnóstico); transmisión por fómites húmedos es excepcional ${c(1, 2, 3, 4)}.`
        }
      ],
      clinicaBlock: {
        heading: "Cuadro Clínico Pivote y Complicaciones",
        bullets: [
          `<strong>Incubación y portadores:</strong> 5 a 28 días; ~70–85 % de los varones y hasta 50 % de las mujeres cursan asintomáticos ${c(1, 2, 3)}.`,
          `<strong>Vaginitis tricomoniásica (pivote):</strong> <strong>Leucorrea abundante amarillo-verdosa, espumosa y maloliente</strong>, prurito vulvar intenso, disuria, dispareunia y <strong>pH vaginal &gt; 4.5</strong> ${c(1, 2, 3)}.`,
          `<strong>Signo patognomónico:</strong> ${t("cervix_en_fresa", "Cérvix en fresa (colpitis macularis)")} por hemorragias puntiformes subepiteliales en el cuello uterino ${c(1, 2, 3)}.`,
          `<strong>Complicaciones:</strong> En varón: uretritis no gonocócica y prostatitis. En gestación: ruptura prematura de membranas y parto pretérmino; <strong>incrementa sustancialmente la susceptibilidad y transmisión del VIH</strong> ${c(1, 2, 3)}.`
        ]
      },
      tratamientoBlock: {
        heading: "Tratamiento de Elección, Diana Molecular y Prevención",
        bullets: [
          `<strong>Primera línea:</strong> ${t("nitroimidazoles", "Metronidazol o Tinidazol")} por vía oral (<strong>nunca solo tópico</strong> por reservorio uretral/glandular); <strong>regla obligatoria: tratamiento simultáneo de la(s) pareja(s) sexual(es)</strong> y abstinencia hasta completar terapia ${c(1, 2, 3)}.`,
          `<strong>Diana molecular:</strong> Dentro de los ${t("hidrogenosoma", "hidrogenosomas")} del parásito anaerobio, la enzima <strong>PFOR y la ferredoxina</strong> reducen el grupo nitro del metronidazol/tinidazol generando <strong>radicales nitro citotóxicos</strong> que fragmentan el ADN helicoidal y detienen la replicación ${c(1, 2, 3)}.`,
          `<strong>Prevención clave:</strong> Uso sistemático de preservativo (barrera sexual), tamizaje de ITS concomitantes y abordaje terapéutico de contactos sexuales ${c(1, 2, 3)}.`
        ]
      },
      cycleImage: {
        src: "assets/ciclos/09_trichomonas_vaginalis.png",
        alt: "Ciclo biológico oficial CDC DPDx en español de Trichomonas vaginalis (Tricomoniasis).",
        caption: "(1) Trofozoíto en secreciones vaginales/prostáticas y orina (d) → (2) Fisión binaria longitudinal → (3) Transmisión sexual directa del trofozoíto (i). Sin fase quística. CDC DPDx [4]."
      },
      routeSteps: [
        {
          num: 1,
          title: "1. Transmisión Sexual",
          bullets: [
            "Contacto sexual directo persona a persona en medio húmedo.",
            "El trofozoíto lábil es el estadio infectante (NO existe quiste)."
          ],
          phaseType: "infectante",
          phaseLabel: "FASE INFECTANTE"
        },
        {
          num: 2,
          title: "2. Colonización Urogenital",
          bullets: [
            "Vagina, cérvix y uretra (mujer); uretra y próstata (varón).",
            "Adhesinas (AP65/51/33/23) y transformación ameboide sobre epitelio."
          ],
          phaseType: "vegetativa",
          phaseLabel: "FASE VEGETATIVA / ADULTA"
        },
        {
          num: 3,
          title: "3. Fisión Binaria",
          bullets: [
            "Replicación asexual longitudinal exclusiva del trofozoíto.",
            "Metabolismo anaerobio dependiente de hidrogenosomas."
          ],
          phaseType: "transito",
          phaseLabel: "TRÁNSITO / DESARROLLO"
        },
        {
          num: 4,
          title: "4. Inflamación y pH > 4.5",
          bullets: [
            "Lisis de Lactobacillus, proteasas y factor de desprendimiento (CDF).",
            "Flujo espumoso, cérvix en fresa y mayor riesgo de adquirir VIH."
          ],
          phaseType: "patogena",
          phaseLabel: "FASE PATÓGENA / ALERTA"
        },
        {
          num: 5,
          title: "5. Secreciones y Diagnóstico",
          bullets: [
            "Trofozoítos en exudado vaginal u orina (NAAT/PCR o fresco tibio).",
            "Pasan a la siguiente pareja sexual cerrando el ciclo."
          ],
          phaseType: "diagnostica",
          phaseLabel: "FASE DIAGNÓSTICA"
        }
      ]
    },

    /* ======================================================================
       10 / 17 · AMEBAS DE VIDA LIBRE (3 ESPECIES CON SELECTOR INTERNO)
       ====================================================================== */
    {
      id: "lab-10",
      teoriaSlideId: "teoria-p10",
      code: "L10",
      orderLabel: "10 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      taxonBadge: "PROTOZOARIO · SARCODINA ANFIZOICO (3 ESPECIES)",
      title: "Amebas de Vida Libre (AVL)",
      shortTitle: "10 / 17 · Amebas vida libre (Ciclo)",
      disease: "Naegleria fowleri (MEAP fulminante) · Acanthamoeba spp. (Queratitis / EAG) · Balamuthia mandrillaris (EAG)",
      accent: "emerald",
      section: "laboratorio",
      populated: true,
      isMultiSpecies: true,
      sources: ["1", "2", "3", "4"],
      masterTreatment: "MEAP/EAG: Politerapia (Miltefosina + Anfotericina B/Azoles) · Queratitis: PHMB/Clorhexidina",
      speciesList: [
        /* --- 10A: Naegleria fowleri --- */
        {
          key: "naegleria",
          tabLabel: "Naegleria fowleri",
          badge: "10A · MEAP FULMINANTE",
          scientificName: "Naegleria fowleri",
          disease: "Meningoencefalitis Amebiana Primaria (MEAP) — fulminante en niños y jóvenes inmunocompetentes",
          quickCards: [
            {
              label: "TIPO DE CICLO BIOLÓGICO",
              html: `Organismo <strong>anfizoico de vida libre</strong> (3 estadios ambientales: trofozoíto, flagelada y quiste); NO requiere humano para completar su ciclo ${c(1, 2, 4)}.`
            },
            {
              label: "HOSPEDEROS Y RESERVORIOS",
              html: `<strong>Reservorio ambiental:</strong> aguas dulces cálidas (&gt; 30 °C: lagos, albercas sin cloro, aguas termales). <strong>Humano: hospedero accidental y terminal</strong> ${c(1, 2, 3, 4)}.`
            },
            {
              label: "VÍA DE ENTRADA Y TRANSMISIÓN",
              html: `<strong>Entrada nasal forzada</strong> de agua dulce templada con <strong>trofozoítos</strong> (buceo, clavados, lavados nasales) → <strong>NO por beber agua</strong> ${c(1, 2, 3, 4)}.`
            }
          ],
          clinicaBlock: {
            heading: "Cuadro Clínico Pivote y Complicaciones",
            bullets: [
              `<strong>Incubación ultrarrápida:</strong> 1 a 9 días (promedio 5 días) tras nadar en agua dulce cálida ${c(1, 2, 3)}.`,
              `<strong>Síndrome pivote (MEAP):</strong> Inicio brusco con <strong>alteración del olfato/gusto (parosmia/ageusia)</strong>, cefalea frontal intensa, fiebre alta, náuseas, vómitos y rigidez de nuca (simula meningitis bacteriana aguda con Gram negativo) ${c(1, 2, 3)}.`,
              `<strong>Evolución y complicaciones:</strong> Progresión rápida a confusión, convulsiones, edema cerebral difuso, herniación y coma; <strong>letalidad &gt; 95 % en 1 a 2 semanas</strong> ${c(1, 2, 3)}.`
            ]
          },
          tratamientoBlock: {
            heading: "Tratamiento de Elección, Diana Molecular y Prevención",
            bullets: [
              `<strong>Terapia combinada de rescate (sin pauta universal garantizada):</strong> <strong>Anfotericina B</strong> (IV e intratecal) + <strong>Miltefosina</strong> + <strong>Fluconazol</strong> + <strong>Rifampicina</strong> + <strong>Azitromicina</strong> + hipotermia/control del edema cerebral ${c(1, 2, 3, 4)}.`,
              `<strong>Diana molecular:</strong> <strong>Anfotericina B</strong> se une al ergosterol formando poros letales en la membrana amebiana; <strong>fluconazol</strong> inhibe la 14α-desmetilasa de esteroles; <strong>miltefosina</strong> disrumpe fosfolípidos y señalización lipídica; <strong>azitromicina/rifampicina</strong> bloquean síntesis proteica/ARN ${c(1, 2, 3)}.`,
              `<strong>Prevención clave:</strong> Evitar inmersión/entrada de agua dulce estancada o termal por nariz (pinzas nasales), cloración adecuada de albercas y usar exclusivamente agua hervida o estéril para lavados nasales ${c(1, 3, 4)}.`
            ]
          },
          cycleImage: {
            src: "assets/ciclos/10a_naegleria_fowleri.png",
            alt: "Ciclo biológico oficial CDC DPDx en español de Naegleria fowleri (MEAP).",
            caption: "Ambiente: quiste (1) ↔ trofozoíto (2) ↔ forma flagelada (3) → (4) Trofozoíto penetra mucosa nasal (i) → (5) Ascenso por nervios olfatorios a encéfalo (trofozoítos en LCR/tejido, d; NUNCA quistes en cerebro). CDC DPDx [4]."
          },
          routeSteps: [
            {
              num: 1,
              title: "1. Ciclo Ambiental",
              bullets: [
                "Aguas dulces templadas (> 30 °C) y sedimentos.",
                "Alterna entre trofozoíto, forma biflagelada y quiste liso."
              ],
              phaseType: "transito",
              phaseLabel: "TRÁNSITO / DESARROLLO"
            },
            {
              num: 2,
              title: "2. Entrada por Mucosa Nasal",
              bullets: [
                "Inmersión, clavados o lavados nasales con agua no estéril.",
                "El trofozoíto es el estadio infectante (beber agua no infecta)."
              ],
              phaseType: "infectante",
              phaseLabel: "FASE INFECTANTE"
            },
            {
              num: 3,
              title: "3. Ascenso Olfatorio",
              bullets: [
                "Penetra neuroepitelio nasal y atraviesa la lámina cribosa.",
                "Sigue fibras del nervio olfatorio hacia bulbos olfatorios."
              ],
              phaseType: "vegetativa",
              phaseLabel: "FASE VEGETATIVA / ADULTA"
            },
            {
              num: 4,
              title: "4. MEAP Necrosante",
              bullets: [
                "Amebostomas y proteasas destruyen parénquima cerebral.",
                "Meningoencefalitis hemorrágica fulminante (letalidad > 95 %)."
              ],
              phaseType: "patogena",
              phaseLabel: "FASE PATÓGENA / ALERTA"
            },
            {
              num: 5,
              title: "5. Diagnóstico en LCR",
              bullets: [
                "Trofozoítos móviles en LCR en fresco tibio y PCR.",
                "NUNCA forma quistes en tejido cerebral humano."
              ],
              phaseType: "diagnostica",
              phaseLabel: "FASE DIAGNÓSTICA"
            }
          ]
        },

        /* --- 10B: Acanthamoeba spp. --- */
        {
          key: "acanthamoeba",
          tabLabel: "Acanthamoeba spp.",
          badge: "10B · QUERATITIS Y EAG",
          scientificName: "Acanthamoeba spp.",
          disease: "Queratitis amebiana (usuarios de lentes de contacto) y Encefalitis Amebiana Granulomatosa (EAG)",
          quickCards: [
            {
              label: "TIPO DE CICLO BIOLÓGICO",
              html: `Organismo <strong>anfizoico de vida libre</strong> con <strong>solo 2 estadios</strong> (trofozoíto con acantópodos y quiste de doble pared poligonal; sin fase flagelada) ${c(1, 3, 4)}.`
            },
            {
              label: "HOSPEDEROS Y RESERVORIOS",
              html: `<strong>Ubicua en agua corriente, suelo, aire y estuches de lentes.</strong> El humano es <strong>hospedero accidental</strong> (inmunocompetente en queratitis; inmunodeprimido en EAG) ${c(1, 2, 3, 4)}.`
            },
            {
              label: "VÍA DE ENTRADA Y TRANSMISIÓN",
              html: `<strong>Ocular:</strong> microtrauma corneal + lentes lavados con agua corriente. <strong>Sistémica:</strong> tracto respiratorio inferior o piel ulcerada (entran trofozoítos o quistes) ${c(1, 2, 3, 4)}.`
            }
          ],
          clinicaBlock: {
            heading: "Cuadro Clínico Pivote y Complicaciones",
            bullets: [
              `<strong>Queratitis amebiana (inmunocompetentes — pivote):</strong> <strong>Dolor ocular intenso desproporcionado</strong> a los hallazgos iniciales, ojo rojo, fotofobia, lagrimeo y característico <strong>infiltrado estromal en anillo</strong>; riesgo de perforación corneal y ceguera ${c(1, 2, 3)}.`,
              `<strong>Encefalitis Amebiana Granulomatosa (EAG — inmunocomprometidos):</strong> Curso subagudo a crónico (semanas a meses) por diseminación hematógena: cefalea, fiebre, alteraciones conductuales, hemiparesia, convulsiones y lesiones ocupantes cerebrales ${c(1, 2, 3)}.`,
              `<strong>Infección diseminada:</strong> Nódulos o úlceras cutáneas crónicas y sinusitis necrosante en VIH/trasplantados; letalidad de la EAG &gt; 89 % ${c(1, 2, 3)}.`
            ]
          },
          tratamientoBlock: {
            heading: "Tratamiento de Elección, Diana Molecular y Prevención",
            bullets: [
              `<strong>Queratitis amebiana:</strong> Colirios tópicos prolongados con biguanidas (<strong>Polihexametilen biguanida — PHMB 0.02 %</strong> o <strong>Clorhexidina</strong>) ± diamidinas (propamidina/hexamidina); los quistes de doble pared son muy refractarios ${c(1, 2, 3, 4)}.`,
              `<strong>EAG (politerapia especializada):</strong> Combinación de <strong>Miltefosina + Fluconazol/Voriconazol + Pentamidina + Sulfadiazina + Flucitosina</strong> ${c(1, 2, 3, 4)}.`,
              `<strong>Diana molecular:</strong> <strong>PHMB y clorhexidina</strong> (catiónicos) interactúan con fosfolípidos aniónicos de membrana provocando pérdida de permeabilidad y lisis; los <strong>azoles</strong> inhiben la síntesis de ergosterol y la <strong>flucitosina</strong> bloquea la síntesis de ADN/ARN ${c(1, 2, 3)}.`,
              `<strong>Prevención clave:</strong> Higiene estricta de lentes de contacto: <strong>NUNCA enjuagar lentes ni estuches con agua del grifo</strong> ni usarlos al nadar o ducharse ${c(1, 3, 4)}.`
            ]
          },
          cycleImage: {
            src: "assets/ciclos/10b_acanthamoeba.png",
            alt: "Ciclo biológico oficial CDC DPDx en español de Acanthamoeba spp. (Queratitis y EAG).",
            caption: "(1) Quiste doble pared ↔ (2–3) Trofozoíto y mitosis → (4) Ingreso por ojo (5, queratitis), vía respiratoria (6) o piel ulcerada (7) → Quistes y trofozoítos en tejidos (d). CDC DPDx [4]."
          },
          routeSteps: [
            {
              num: 1,
              title: "1. Ciclo Ambiental Ubicuo",
              bullets: [
                "Agua potable, suelo, polvo y soluciones contaminadas.",
                "Alterna entre trofozoíto (acantópodos) y quiste poligonal."
              ],
              phaseType: "transito",
              phaseLabel: "TRÁNSITO / DESARROLLO"
            },
            {
              num: 2,
              title: "2. Puertas de Entrada",
              bullets: [
                "Córnea (lentes de contacto) → queratitis localizada.",
                "Vías respiratorias bajas o piel ulcerada → vía sistémica."
              ],
              phaseType: "infectante",
              phaseLabel: "FASE INFECTANTE"
            },
            {
              num: 3,
              title: "3. Replicación Tisular",
              bullets: [
                "Trofozoítos se dividen por mitosis convencional en córnea o pulmón.",
                "Adhesión mediada por proteínas de unión a manosa (MBP)."
              ],
              phaseType: "vegetativa",
              phaseLabel: "FASE VEGETATIVA / ADULTA"
            },
            {
              num: 4,
              title: "4. Queratitis o EAG",
              bullets: [
                "Ojo: infiltrado en anillo con dolor intenso y riesgo de ceguera.",
                "SNC: diseminación hematógena → vasculitis granulomatosa (EAG)."
              ],
              phaseType: "patogena",
              phaseLabel: "FASE PATÓGENA / ALERTA"
            },
            {
              num: 5,
              title: "5. Trofozoítos y Quistes",
              bullets: [
                "Ambos estadios se hallan en córnea o biopsia cerebral.",
                "Confirmación por raspado corneal, microscopía confocal o PCR."
              ],
              phaseType: "diagnostica",
              phaseLabel: "FASE DIAGNÓSTICA"
            }
          ]
        },

        /* --- 10C: Balamuthia mandrillaris --- */
        {
          key: "balamuthia",
          tabLabel: "Balamuthia mandrillaris",
          badge: "10C · EAG SUBAGUDA / CRÓNICA",
          scientificName: "Balamuthia mandrillaris",
          disease: "Encefalitis Amebiana Granulomatosa (EAG) y lesiones cutáneas centrofaciales",
          quickCards: [
            {
              label: "TIPO DE CICLO BIOLÓGICO",
              html: `Organismo <strong>anfizoico de vida libre</strong> con <strong>solo 2 estadios</strong> (trofozoíto ramificado y quiste esférico sin poros; sin acantópodos ni fase flagelada) ${c(1, 3, 4)}.`
            },
            {
              label: "HOSPEDEROS Y RESERVORIOS",
              html: `<strong>Reservorio ambiental: suelo y polvo.</strong> Afecta tanto a <strong>inmunocompetentes</strong> (niños y adultos sanos) como a <strong>inmunocomprometidos</strong> ${c(1, 2, 3, 4)}.`
            },
            {
              label: "VÍA DE ENTRADA Y TRANSMISIÓN",
              html: `<strong>Inhalación respiratoria</strong> de polvo o inoculación en <strong>heridas cutáneas contaminadas con tierra</strong> (rara transmisión por trasplante de órganos) ${c(1, 2, 3, 4)}.`
            }
          ],
          clinicaBlock: {
            heading: "Cuadro Clínico Pivote y Complicaciones",
            bullets: [
              `<strong>Lesión cutánea prodrómica (pivote):</strong> Placa eritemato-violácea infiltrada e indolora, frecuentemente en la <strong>región centrofacial (nariz/mejillas)</strong> o extremidades, que puede preceder por meses al cuadro neurológico ${c(1, 2, 3)}.`,
              `<strong>Encefalitis Amebiana Granulomatosa (EAG):</strong> Diseminación hematógena al SNC (no sigue la vía olfatoria rápida de <em>Naegleria</em>): cefalea progresiva, fiebre, parálisis de pares craneales, focalidad motora, convulsiones e hipertensión intracraneal ${c(1, 2, 3)}.`,
              `<strong>Complicaciones:</strong> Vasculitis cerebral necrosante, trombosis e infartos hemorrágicos; evolución subaguda/crónica con <strong>letalidad &gt; 89 %</strong> ${c(1, 2, 3)}.`
            ]
          },
          tratamientoBlock: {
            heading: "Tratamiento de Elección, Diana Molecular y Prevención",
            bullets: [
              `<strong>Politerapia combinada especializada (CDC):</strong> <strong>Miltefosina + Fluconazol + Pentamidina + Sulfadiazina + Flucitosina + Azitromicina/Claritromicina</strong> (esquema intensivo prolongado) ${c(1, 2, 3, 4)}.`,
              `<strong>Diana molecular:</strong> Sinergismo multicelular: <strong>miltefosina</strong> altera lípidos de membrana y señalización Akt; <strong>flucitosina</strong> se convierte en 5-fluorouracilo inhibiendo la timidilato sintasa y síntesis de ADN/ARN; <strong>azoles</strong> bloquean ergosterol y <strong>macrólidos</strong> inhiben la subunidad ribosómica 50S ${c(1, 2, 3)}.`,
              `<strong>Prevención clave:</strong> Lavado y protección inmediata de heridas expuestas a tierra o polvo, uso de guantes en jardinería/agricultura y tamizaje riguroso en donadores con encefalitis de etiología incierta ${c(1, 3, 4)}.`
            ]
          },
          cycleImage: {
            src: "assets/ciclos/10c_balamuthia_mandrillaris.png",
            alt: "Ciclo biológico oficial CDC DPDx en español de Balamuthia mandrillaris (EAG).",
            caption: "(1) Quiste esférico sin poros ↔ (2–3) Trofozoíto y mitosis → (4) Ingreso por tracto respiratorio inferior (5) o piel ulcerada (6) → Diseminación hematógena al SNC (quistes y trofozoítos en tejidos, d). CDC DPDx [4]."
          },
          routeSteps: [
            {
              num: 1,
              title: "1. Reservorio en Suelo",
              bullets: [
                "Vive libre en tierra y polvo ambiental.",
                "Alterna entre trofozoíto ramificado y quiste trilaminar."
              ],
              phaseType: "transito",
              phaseLabel: "TRÁNSITO / DESARROLLO"
            },
            {
              num: 2,
              title: "2. Piel o Inhalación",
              bullets: [
                "Entrada por heridas cutáneas contaminadas o vía respiratoria.",
                "Puede infectar a personas inmunocompetentes."
              ],
              phaseType: "infectante",
              phaseLabel: "FASE INFECTANTE"
            },
            {
              num: 3,
              title: "3. Infección Local Cutánea",
              bullets: [
                "Replicación por mitosis convencional en dermis o pulmón.",
                "Placa cutánea firme rojiza centrofacial previa al SNC."
              ],
              phaseType: "vegetativa",
              phaseLabel: "FASE VEGETATIVA / ADULTA"
            },
            {
              num: 4,
              title: "4. Vasculitis y EAG",
              bullets: [
                "Diseminación hematógena al encéfalo.",
                "Granulomas, trombosis vascular y necrosis subaguda/crónica."
              ],
              phaseType: "patogena",
              phaseLabel: "FASE PATÓGENA / ALERTA"
            },
            {
              num: 5,
              title: "5. Biopsia e IHQ / PCR",
              bullets: [
                "Trofozoítos y quistes redondeados sin poros en cerebro/piel.",
                "Confirmación definitiva por PCR o inmunofluorescencia."
              ],
              phaseType: "diagnostica",
              phaseLabel: "FASE DIAGNÓSTICA"
            }
          ]
        }
      ]
    },

    /* ======================================================================
       11 / 17 · PLASMODIUM VIVAX
       ====================================================================== */
    {
      id: "lab-11",
      teoriaSlideId: "teoria-p11",
      code: "L11",
      orderLabel: "11 / 17",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      taxonBadge: "PROTOZOARIO · SPOROZOA / APICOMPLEXA",
      title: "Plasmodium vivax",
      shortTitle: "11 / 17 · P. vivax (Ciclo)",
      disease: "Paludismo / Malaria terciana benigna (paroxismos febriles c/48 h y recaídas por hipnozoítos)",
      accent: "emerald",
      section: "laboratorio",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterTreatment: "Cloroquina (fase sanguínea) + Primaquina/Tafenoquina (hipnozoítos, previo G6PD)",
      quickCards: [
        {
          label: "TIPO DE CICLO BIOLÓGICO",
          html: `Ciclo <strong>${t("polixeno", "heteroxeno")} obligado</strong>: asexual (${t("esquizogonia", "esquizogonia")} hepática y eritrocítica c/48 h) en humano; sexual (esporogonia) en mosquito ${c(1, 2, 3, 4)}.`
        },
        {
          label: "HOSPEDEROS Y RESERVORIOS",
          html: `<strong>Hospedero definitivo (fase sexual):</strong> hembra del mosquito <strong><em>Anopheles</em></strong>. <strong>Hospedero intermediario y reservorio:</strong> el ser humano ${c(1, 2, 3, 4)}.`
        },
        {
          label: "VÍA DE ENTRADA Y TRANSMISIÓN",
          html: `<strong>Picadura de hembra <em>Anopheles</em></strong> que inocula <strong>esporozoítos salivales</strong> (para el mosquito, el estadio infectante son los gametocitos). Vías alternas: transfusión o congénita ${c(1, 2, 3, 4)}.`
        }
      ],
      clinicaBlock: {
        heading: "Cuadro Clínico Pivote y Complicaciones",
        bullets: [
          `<strong>Incubación:</strong> 12 a 17 días (puede prolongarse meses en cepas templadas por latencia hepática) ${c(1, 2)}.`,
          `<strong>Paroxismo palúdico terciano (cada 48 horas — pivote):</strong> Tríada clásica desencadenada por ruptura sincrónica de esquizontes: (1) <strong>fase fría</strong> con escalofrío intenso, (2) <strong>fase febril</strong> alta (&gt; 39–40 °C) y (3) <strong>fase de sudoración profusa</strong> con defervescencia ${c(1, 2, 3)}.`,
          `<strong>Recaídas verdaderas:</strong> Reactivación de ${t("hipnozoito", "hipnozoítos hepáticos")} meses o años después <strong>sin nueva picadura</strong> (diferente de recrudescencia o reinfección) ${c(1, 2, 3)}.`,
          `<strong>Complicaciones:</strong> <strong>Anemia hemolítica</strong>, trombocitopenia y <strong>esplenomegalia</strong> (riesgo de rotura esplénica); sin secuestro microvascular clásico (a diferencia de <em>P. falciparum</em>) ${c(1, 2, 3)}.`
        ]
      },
      tratamientoBlock: {
        heading: "Tratamiento de Elección, Diana Molecular y Prevención",
        bullets: [
          `<strong>Erradicación en 2 pasos (cura radical):</strong> (1) <strong>Fase sanguínea:</strong> <strong>Cloroquina</strong> (en zonas sensibles; o terapia combinada con artemisinina si hay resistencia) + (2) <strong>Fase hepática (hipnozoítos):</strong> ${t("primaquina_g6pd", "Primaquina o Tafenoquina")} <strong>exclusivamente tras descartar deficiencia de G6PD y embarazo</strong> ${c(1, 2, 3)}.`,
          `<strong>Diana molecular:</strong> La <strong>cloroquina</strong> se acumula en la vacuola digestiva ácida del parásito e inhibe la <strong>polimerización del grupo hemo tóxico en ${t("hemozoina", "hemozoína")}</strong>, provocando lisis oxidativa de membranas; la <strong>primaquina</strong> genera especies reactivas de oxígeno que destruyen las mitocondrias de hipnozoítos hepáticos y gametocitos ${c(1, 2, 3)}.`,
          `<strong>Prevención clave:</strong> Mosquiteros impregnados con insecticida, repelentes, eliminación de criaderos de <em>Anopheles</em> y quimioprofilaxis en viajeros a áreas endémicas ${c(1, 2, 3)}.`
        ]
      },
      cycleImage: {
        src: "assets/ciclos/11_plasmodium_vivax.png",
        alt: "Ciclo biológico oficial CDC DPDx en español de Plasmodium spp. (Paludismo / Malaria).",
        caption: "(1) Anopheles inocula esporozoítos (i) → (2–4) Esquizogonia hepática e hipnozoítos latentes → (5–7) Ciclo eritrocítico c/48 h y gametocitos (d) → (8–12) Reproducción sexual y esporogonia en mosquito. CDC DPDx [4]."
      },
      routeSteps: [
        {
          num: 1,
          title: "1. Picadura de Anopheles",
          bullets: [
            "Hembra hematófaga inocula esporozoítos salivales.",
            "Alcanzan hepatocitos en minutos vía circulación sanguínea."
          ],
          phaseType: "infectante",
          phaseLabel: "FASE INFECTANTE"
        },
        {
          num: 2,
          title: "2. Fase Hepática e Hipnozoítos",
          bullets: [
            "Esquizogonia exoeritrocítica libera miles de merozoítos.",
            "Hipnozoítos durmientes en hígado → recaídas verdaderas."
          ],
          phaseType: "patogena",
          phaseLabel: "FASE PATÓGENA / ALERTA"
        },
        {
          num: 3,
          title: "3. Ciclo Eritrocítico (48 h)",
          bullets: [
            "Invasión de reticulocitos vía antígeno Duffy (Fyᵃ/Fyᵇ).",
            "Anillo → trofozoíto ameboide → esquizonte → ruptura febril c/48 h."
          ],
          phaseType: "vegetativa",
          phaseLabel: "FASE VEGETATIVA / ADULTA"
        },
        {
          num: 4,
          title: "4. Gametocitos y Frotis",
          bullets: [
            "Eritrocitos agrandados (1.5–2×) con granulaciones de Schüffner.",
            "Diagnóstico en gota gruesa y frotis fino con Giemsa."
          ],
          phaseType: "diagnostica",
          phaseLabel: "FASE DIAGNÓSTICA"
        },
        {
          num: 5,
          title: "5. Esporogonia en Mosquito",
          bullets: [
            "Fecundación sexual (cigoto → ooquineto → ooquiste gástrico).",
            "Esporozoítos migran a glándulas salivales cerrando el ciclo."
          ],
          phaseType: "transito",
          phaseLabel: "TRÁNSITO / DESARROLLO"
        }
      ]
    },

    /* ======================================================================
       12 / 17 · ASCARIS LUMBRICOIDES
       ====================================================================== */
    {
      id: "lab-12",
      teoriaSlideId: "teoria-n01",
      code: "L12",
      orderLabel: "12 / 17",
      group: "nematodos",
      groupLabel: "Nematodos",
      taxonBadge: "NEMATODO · ASCARIDIDAE",
      title: "Ascaris lumbricoides",
      shortTitle: "12 / 17 · A. lumbricoides (Ciclo)",
      disease: "Ascariasis (Síndrome de Löeffler pulmonar y obstrucción intestinal / migración biliar)",
      accent: "cobalt",
      section: "laboratorio",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterTreatment: "Albendazol (dosis única) o Mebendazol · Embarazo: Pamoato de pirantel",
      quickCards: [
        {
          label: "TIPO DE CICLO BIOLÓGICO",
          html: `Ciclo <strong>${t("monoxeno", "monoxeno")}</strong> (geohelmintiasis) con maduración obligada en suelo (2–4 sem) y migración cardiopulmonar (${t("ciclo_loos", "ciclo de Loos")}) ${c(1, 2, 3, 4)}.`
        },
        {
          label: "HOSPEDEROS Y RESERVORIOS",
          html: `<strong>Hospedero definitivo y único natural:</strong> el ser humano (adultos dioicos en intestino delgado). Sin hospedero intermediario ni vector ${c(1, 3, 4)}.`
        },
        {
          label: "VÍA DE ENTRADA Y TRANSMISIÓN",
          html: `<strong>Ingestión fecal-oral de huevos fértiles embrionados (L₂/L₃)</strong> desde suelo (geofagia), agua o verduras contaminadas (huevos recién excretados <strong>NO son infectantes</strong>) ${c(1, 2, 3, 4)}.`
        }
      ],
      clinicaBlock: {
        heading: "Cuadro Clínico Pivote y Complicaciones",
        bullets: [
          `<strong>Fase larvaria pulmonar (7–14 días posinfección — precede a huevos en heces):</strong> ${t("sindrome_loeffler", "Síndrome de Löeffler")}: tos seca o productiva, disnea, sibilancias, febrícula, infiltrados pulmonares migratorios y <strong>eosinofilia sanguínea marcada</strong> ${c(1, 2, 3)}.`,
          `<strong>Fase intestinal (2–3 meses después):</strong> Cargas bajas suelen ser asintomáticas; cargas moderadas/altas causan dolor abdominal, distensión, náusea, <strong>malnutrición infantil</strong> (déficit de vitamina A y proteínas) y expulsión ocasional de adultos ${c(1, 2, 3)}.`,
          `<strong>Complicaciones quirúrgicas graves (pivote):</strong> Ovillos de adultos en íleon terminal provocan <strong>obstrucción intestinal aguda</strong> (vólvulo o invaginación); fiebre o fármacos provocan <strong>migración errática</strong> al colédoco (colangitis), conducto pancreático (pancreatitis) o apéndice ${c(1, 2, 3)}.`
        ]
      },
      tratamientoBlock: {
        heading: "Tratamiento de Elección, Diana Molecular y Prevención",
        bullets: [
          `<strong>Primera línea:</strong> ${t("benzimidazoles", "Albendazol")} (dosis única oral) o <strong>Mebendazol</strong>; alternativas: <strong>Ivermectina</strong> o <strong>Pamoato de pirantel</strong> (elección segura en embarazo). En obstrucción intestinal masiva: manejo hospitalario y valoración quirúrgica (evitar migración errática) ${c(1, 2, 3)}.`,
          `<strong>Diana molecular:</strong> Los <strong>benzimidazoles (albendazol/mebendazol)</strong> se unen selectivamente a la <strong>β-tubulina</strong> del nematodo inhibiendo la polimerización de <strong>microtúbulos</strong>, lo que bloquea el transporte intracelular y la <strong>captación de glucosa</strong> con agotamiento de glucógeno y muerte lenta; el <strong>pamoato de pirantel</strong> actúa como agonista colinérgico nicotínico causando parálisis espástica ${c(1, 2, 3)}.`,
          `<strong>Prevención clave:</strong> Saneamiento básico (letrinas, evitar defecación al ras del suelo), lavado/desinfección de frutas y verduras, lavado de manos y evitar geofagia infantil ${c(1, 3)}.`
        ]
      },
      cycleImage: {
        src: "assets/ciclos/12_ascaris_lumbricoides.png",
        alt: "Ciclo biológico oficial CDC DPDx en español de Ascaris lumbricoides (Ascariasis).",
        caption: "(1) Adultos en intestino delgado → (2) Huevos fértil e infértil en heces (d) → (3) Embrionación en suelo → (4) Ingestión de huevo larvado (i) → (5–7) Ciclo de Loos pulmonar y deglución. CDC DPDx [4]."
      },
      routeSteps: [
        {
          num: 1,
          title: "1. Maduración en Suelo",
          bullets: [
            "Huevos fértiles maduran 2–4 semanas en tierra húmeda.",
            "Solo el huevo embrionado con larva L₂/L₃ es infectante."
          ],
          phaseType: "transito",
          phaseLabel: "TRÁNSITO / DESARROLLO"
        },
        {
          num: 2,
          title: "2. Ingestión Fecal-Oral",
          bullets: [
            "Consumo de verduras, agua o tierra (geofagia) contaminada.",
            "La larva eclosiona en el intestino delgado proximal."
          ],
          phaseType: "infectante",
          phaseLabel: "FASE INFECTANTE"
        },
        {
          num: 3,
          title: "3. Ciclo de Loos (Pulmón)",
          bullets: [
            "Larva migra: pared intestinal → porta → hígado → corazón → alvéolos.",
            "Causa Síndrome de Löeffler; asciende por tráquea y se deglute."
          ],
          phaseType: "patogena",
          phaseLabel: "FASE PATÓGENA / ALERTA"
        },
        {
          num: 4,
          title: "4. Adultos Intestinales",
          bullets: [
            "Maduran en yeyuno e íleon (♀ 20–35 cm; ♂ 15–30 cm).",
            "Cópula (~200,000 huevos/día); ovillos causan obstrucción."
          ],
          phaseType: "vegetativa",
          phaseLabel: "FASE VEGETATIVA / ADULTA"
        },
        {
          num: 5,
          title: "5. Huevos en Heces (CPS)",
          bullets: [
            "Eliminación de huevos fértiles mamelonados o infértiles.",
            "Diagnóstico por CPS / Kato-Katz (negativo en fase pulmonar)."
          ],
          phaseType: "diagnostica",
          phaseLabel: "FASE DIAGNÓSTICA"
        }
      ]
    },

    /* ======================================================================
       13 / 17 · ENTEROBIUS VERMICULARIS
       ====================================================================== */
    {
      id: "lab-13",
      teoriaSlideId: "teoria-n02",
      code: "L13",
      orderLabel: "13 / 17",
      group: "nematodos",
      groupLabel: "Nematodos",
      taxonBadge: "NEMATODO · OXYURIDAE",
      title: "Enterobius vermicularis",
      shortTitle: "13 / 17 · E. vermicularis (Ciclo)",
      disease: "Enterobiasis / Oxiuriasis (prurito anal nocturno, insomnio y contagio intrafamiliar)",
      accent: "cobalt",
      section: "laboratorio",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterTreatment: "Albendazol / Mebendazol o Pirantel (dosis inicial + refuerzo a las 2 sem + familia)",
      quickCards: [
        {
          label: "TIPO DE CICLO BIOLÓGICO",
          html: `Ciclo <strong>${t("monoxeno", "monoxeno")} directo sin migración pulmonar ni tisular</strong>; embrionación rapidísima (<strong>4–6 horas</strong>) en piel perianal ${c(1, 2, 3, 4)}.`
        },
        {
          label: "HOSPEDEROS Y RESERVORIOS",
          html: `<strong>Exclusivamente el ser humano</strong> (nematodo ${t("estenoxeno", "estenoxeno")}; frecuente en escolares y núcleos familiares). Sin reservorios animales ni vectores ${c(1, 2, 3, 4)}.`
        },
        {
          label: "VÍA DE ENTRADA Y TRANSMISIÓN",
          html: `<strong>Autoinfección ano-mano-boca</strong>, heteroinfección por ${t("fomite", "fómites")} (ropa de cama, juguetes, polvo inhalado/deglutido) y retroinfección anal con <strong>huevos embrionados en "D"</strong> ${c(1, 2, 3, 4)}.`
        }
      ],
      clinicaBlock: {
        heading: "Cuadro Clínico Pivote y Complicaciones",
        bullets: [
          `<strong>Síntoma patognomónico (pivote):</strong> <strong>Prurito anal y perianal nocturno intenso</strong> (coincide con la migración y oviposición de la hembra grávida en los pliegues perianales durante el sueño) ${c(1, 2, 3)}.`,
          `<strong>Repercusión en escolares:</strong> <strong>Insomnio, irritabilidad, bruxismo</strong> y bajo rendimiento escolar (también existen portadores asintomáticos en el hogar) ${c(1, 2, 3)}.`,
          `<strong>Complicaciones locales y ectópicas:</strong> Excoriaciones perianales y <strong>sobreinfección bacteriana (impétigo/dermatitis)</strong> por rascado; en niñas, migración de hembras a vulva/vagina produciendo <strong>vulvovaginitis con leucorrea y prurito vulvar</strong> (raramente granulomas pélvicos o apendicitis) ${c(1, 2, 3)}.`
        ]
      },
      tratamientoBlock: {
        heading: "Tratamiento de Elección, Diana Molecular y Prevención",
        bullets: [
          `<strong>Primera línea (regla del refuerzo y grupo familiar):</strong> ${t("benzimidazoles", "Albendazol")}, <strong>Mebendazol</strong> o <strong>Pamoato de pirantel</strong> en dosis única, <strong>REPETIDA obligatoriamente a las 2 semanas</strong> (los antihelmínticos destruyen adultos pero NO todos los huevos ambientales) + <strong>tratamiento simultáneo de todos los convivientes</strong> ${c(1, 2, 3)}.`,
          `<strong>Diana molecular:</strong> <strong>Albendazol y mebendazol</strong> inhiben la polimerización de <strong>β-tubulina / microtúbulos</strong> agotando las reservas de glucógeno del gusano; <strong>pamoato de pirantel</strong> bloquea la unión neuromuscular provocando parálisis espástica y expulsión fecal ${c(1, 2, 3)}.`,
          `<strong>Prevención clave:</strong> Baño matutino (elimina huevos perianales), recorte de uñas, lavado de manos antes de comer y después de ir al baño, y lavado en agua caliente de sábanas y pijamas <strong>sin sacudirlas</strong> (evita aerosolizar huevos) ${c(1, 3)}.`
        ]
      },
      cycleImage: {
        src: "assets/ciclos/13_enterobius_vermicularis.png",
        alt: "Ciclo biológico oficial CDC DPDx en español de Enterobius vermicularis (Oxiuriasis).",
        caption: "(1) Huevos en pliegues perianales (d) → embrionan en 4–6 h → (2) Ingestión (i) → (3) Eclosión en intestino delgado → (4) Adultos en ciego → (5) Migración nocturna de hembra grávida al periné. CDC DPDx [4]."
      },
      routeSteps: [
        {
          num: 1,
          title: "1. Ingestión / Inhalación",
          bullets: [
            "Huevos embrionados en manos, uñas, ropa de cama o polvo.",
            "Alto contagio intrafamiliar y en escuelas."
          ],
          phaseType: "infectante",
          phaseLabel: "FASE INFECTANTE"
        },
        {
          num: 2,
          title: "2. Eclosión Directa",
          bullets: [
            "Intestino delgado: la larva emerge del huevo en \"D\".",
            "NO realiza migración hepática ni pulmonar (sin ciclo de Loos)."
          ],
          phaseType: "transito",
          phaseLabel: "TRÁNSITO / DESARROLLO"
        },
        {
          num: 3,
          title: "3. Adultos en Ciego",
          bullets: [
            "Ciego, apéndice y colon ascendente (♀ 8–13 mm; ♂ 2–5 mm).",
            "Cópula; el macho muere y la hembra grávida migra hacia el ano."
          ],
          phaseType: "vegetativa",
          phaseLabel: "FASE VEGETATIVA / ADULTA"
        },
        {
          num: 4,
          title: "4. Oviposición y Prurito",
          bullets: [
            "Hembra deposita 10,000–15,000 huevos perianales de noche.",
            "Prurito nocturno → rascado → autoinfección mano-ano-boca (4–6 h)."
          ],
          phaseType: "patogena",
          phaseLabel: "FASE PATÓGENA / ALERTA"
        },
        {
          num: 5,
          title: "5. Método de Graham",
          bullets: [
            "Cinta adhesiva perianal matutina antes de bañarse o defecar.",
            "Captura huevos planoconvexos en \"D\" (CPS convencional falla 85–95 %)."
          ],
          phaseType: "diagnostica",
          phaseLabel: "FASE DIAGNÓSTICA"
        }
      ]
    },

    /* ======================================================================
       14 / 17 · TAENIA SOLIUM (ADULTO INTESTINAL)
       ====================================================================== */
    {
      id: "lab-14",
      teoriaSlideId: "teoria-c01",
      code: "L14",
      orderLabel: "14 / 17",
      group: "cestodos",
      groupLabel: "Cestodos",
      taxonBadge: "CESTODO · TAENIIDAE (FASE ADULTA)",
      title: "Taenia solium (adulto intestinal)",
      displayTitleHtml: "<em>Taenia solium</em> (adulto intestinal)",
      shortTitle: "14 / 17 · T. solium adulto (Ciclo)",
      disease: "Teniasis intestinal (\"solitaria del cerdo\"; foco epidemiológico de neurocisticercosis)",
      accent: "ink",
      section: "laboratorio",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterTreatment: "Praziquantel (dosis única) o Niclosamida (eliminar portador de huevos)",
      quickCards: [
        {
          label: "TIPO DE CICLO BIOLÓGICO",
          html: `Ciclo <strong>${t("polixeno", "heteroxeno")} obligado</strong> de 2 hospederos: el adulto hermafrodita vive en el intestino humano y la larva (cisticerco) en el músculo del cerdo ${c(1, 2, 3, 4)}.`
        },
        {
          label: "HOSPEDEROS Y RESERVORIOS",
          html: `<strong>Hospedero definitivo único natural:</strong> el ser humano (teniasis). <strong>Hospedero intermediario habitual:</strong> el cerdo (cisticercosis porcina) ${c(1, 2, 3, 4)}.`
        },
        {
          label: "VÍA DE ENTRADA Y TRANSMISIÓN",
          html: `<strong>Ingestión de carne de cerdo cruda o mal cocida con cisticercos viables</strong> → produce <strong>TENIASIS</strong> (NO neurocisticercosis directa) ${c(1, 2, 3, 4)}.`
        }
      ],
      clinicaBlock: {
        heading: "Cuadro Clínico Pivote y Complicaciones",
        bullets: [
          `<strong>Incubación (período prepatente):</strong> 2 a 3 meses desde la ingesta del cisticerco hasta la eliminación de proglótidos y huevos en heces ${c(1, 2, 3)}.`,
          `<strong>Cuadro clínico habitual (oligosintomático):</strong> Frecuentemente asintomático o con molestias digestivas leves e inespecíficas (dolor epigástrico/abdominal vago, náusea, meteorismo, alteración del apetito) y <strong>expulsión pasiva de proglótidos blanquecinos</strong> con las heces ${c(1, 2, 3)}.`,
          `<strong>Complicación epidemiológica crítica (pivote de examen):</strong> El portador humano elimina continuamente <strong>huevos inmediatamente infectantes</strong> (~50,000/proglótido), constituyendo el <strong>foco directo de neurocisticercosis</strong> para sus convivientes y para sí mismo (autoinfección) ${c(1, 2, 3)}.`
        ]
      },
      tratamientoBlock: {
        heading: "Tratamiento de Elección, Diana Molecular y Prevención",
        bullets: [
          `<strong>Primera línea:</strong> ${t("praziquantel", "Praziquantel")} (dosis única oral; valorar precaución si se sospecha neurocisticercosis oculta concomitante) o <strong>Niclosamida</strong> (no absorbible, ideal si hay duda de cisticercos cerebrales) ${c(1, 2, 3)}.`,
          `<strong>Objetivo clínico:</strong> Erradicar el gusano adulto (incluido el escólex) para detener la excreción de huevos; vigilar heces tras terapia y confirmar curación a los 3 meses ${c(1, 3)}.`,
          `<strong>Diana molecular:</strong> El <strong>praziquantel</strong> aumenta abruptamente la <strong>permeabilidad del tegumento al Ca²⁺</strong> provocando contracción tetánica/parálisis espástica, desprendimiento del escólex y vacuolización tegumentaria; la <strong>niclosamida</strong> desacopla la <strong>fosforilación oxidativa mitocondrial</strong> y bloquea la captación de glucosa del cestodo ${c(1, 2, 3)}.`,
          `<strong>Prevención clave:</strong> Cocción completa de la carne de cerdo (&gt; 65 °C internos) o congelación prolongada, inspección veterinaria de rastros, crianza porcina confinada y tratamiento de portadores humanos ${c(1, 2, 3)}.`
        ]
      },
      cycleImage: {
        src: "assets/ciclos/14_taenia_solium_adulto.png",
        alt: "Ciclo biológico oficial CDC DPDx en español de Taenia solium / Taenia saginata (Teniasis).",
        caption: "(1) Huevos/proglótides en heces (d) → (2–3) Cerdo ingiere huevos → oncosferas forman cisticercos en músculo → (4) Humano come carne porcina mal cocida (i) → (5–6) Escólex armado y adulto en yeyuno. CDC DPDx [4]."
      },
      routeSteps: [
        {
          num: 1,
          title: "1. Ingestión de Carne",
          bullets: [
            "Consumo de carne de cerdo cruda o mal cocida.",
            "Estadio infectante: cisticerco viable (produce TENIASIS)."
          ],
          phaseType: "infectante",
          phaseLabel: "FASE INFECTANTE"
        },
        {
          num: 2,
          title: "2. Evaginación del Escólex",
          bullets: [
            "Intestino delgado proximal (yeyuno) por acción biliar.",
            "El escólex armado (4 ventosas + doble corona de ganchos) se fija."
          ],
          phaseType: "transito",
          phaseLabel: "TRÁNSITO / DESARROLLO"
        },
        {
          num: 3,
          title: "3. Estróbilo Adulto (2–4 m)",
          bullets: [
            "Crecimiento de ~1,000 proglótidos hermafroditas en 2–3 meses.",
            "Absorbe nutrientes por tegumento (carece de tubo digestivo)."
          ],
          phaseType: "vegetativa",
          phaseLabel: "FASE VEGETATIVA / ADULTA"
        },
        {
          num: 4,
          title: "4. Riesgo de Cisticercosis",
          bullets: [
            "Portador libera millones de huevos infectantes al ambiente.",
            "Fuente directa de neurocisticercosis familiar o por autoinfección."
          ],
          phaseType: "patogena",
          phaseLabel: "FASE PATÓGENA / ALERTA"
        },
        {
          num: 5,
          title: "5. Proglótidos y Huevos",
          bullets: [
            "Huevos radiados (30–35 µm) y proglótidos grávidos (7–13 ramas).",
            "El cerdo ingiere huevos cerrando el ciclo heteroxeno."
          ],
          phaseType: "diagnostica",
          phaseLabel: "FASE DIAGNÓSTICA"
        }
      ]
    },

    /* ======================================================================
       15 / 17 · CYSTICERCUS CELLULOSAE (METACESTODO DE T. SOLIUM)
       ====================================================================== */
    {
      id: "lab-15",
      teoriaSlideId: "teoria-c02",
      code: "L15",
      orderLabel: "15 / 17",
      group: "cestodos",
      groupLabel: "Cestodos",
      taxonBadge: "CESTODO · METACESTODO DE T. SOLIUM",
      title: "Cysticercus cellulosae (metacestodo de T. solium)",
      displayTitleHtml: "<em>Cysticercus cellulosae</em> (metacestodo de <em>T. solium</em>)",
      shortTitle: "15 / 17 · C. cellulosae (Ciclo)",
      disease: "Cisticercosis humana y Neurocisticercosis (causa principal de epilepsia adquirida en zonas endémicas)",
      accent: "ink",
      section: "laboratorio",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterTreatment: "Albendazol (± Praziquantel) + Corticoesteroides + Antiepilépticos (individualizado)",
      quickCards: [
        {
          label: "TIPO DE CICLO BIOLÓGICO",
          html: `<strong>Desviación larvaria del ciclo heteroxeno:</strong> el humano sustituye al cerdo como <strong>hospedero intermediario accidental</strong> (callejón sin salida biológico) ${c(1, 2, 3, 4)}.`
        },
        {
          label: "HOSPEDEROS Y RESERVORIOS",
          html: `<strong>Fuente real de contagio:</strong> un <strong>portador humano de <em>T. solium</em> adulta</strong> (incluso una persona vegetariana puede adquirir neurocisticercosis) ${c(1, 2, 3, 4)}.`
        },
        {
          label: "VÍA DE ENTRADA Y TRANSMISIÓN",
          html: `<strong>Vía fecal-oral por ingestión de HUEVOS de <em>T. solium</em></strong> (agua, verduras, manos de manipulador portador o autoinfección) — <strong>NUNCA por comer carne de cerdo</strong> ${c(1, 2, 3, 4)}.`
        }
      ],
      clinicaBlock: {
        heading: "Cuadro Clínico Pivote y Complicaciones",
        bullets: [
          `<strong>Período de latencia:</strong> Meses a años (el quiste viable induce <strong>silencio inmunológico</strong>); los síntomas estallan al iniciar la <strong>degeneración e inflamación perilesional</strong> ${c(1, 2, 3)}.`,
          `<strong>Neurocisticercosis parenquimatosa (pivote de examen):</strong> <strong>Crisis epilépticas de inicio tardío en adultos</strong> (primera causa de epilepsia adquirida en México y Latinoamérica), cefalea crónica y déficit neurológico focal ${c(1, 2, 3)}.`,
          `<strong>Neurocisticercosis extraparenquimatosa (ventricular / subaracnoidea racemosa):</strong> Obstrucción del flujo de LCR, <strong>hidrocefalia obstructiva</strong>, hipertensión intracraneal, aracnoiditis basal y ${t("sindrome_bruns", "síndrome de Bruns")} (riesgo de muerte súbita) ${c(1, 2, 3)}.`,
          `<strong>Formas extraneurales:</strong> <strong>Cisticercosis ocular</strong> (uveítis, desprendimiento de retina y ceguera) y nódulos musculares/subcutáneos indoloros ${c(1, 2, 3)}.`
        ]
      },
      tratamientoBlock: {
        heading: "Tratamiento de Elección, Diana Molecular y Prevención",
        bullets: [
          `<strong>Manejo individualizado (depende de número, viabilidad y localización):</strong> Cisticida de elección: ${t("benzimidazoles", "Albendazol")} (combinado con ${t("praziquantel", "Praziquantel")} si hay &gt; 2 quistes viables parenquimatosos) <strong>SIEMPRE acompañado de Corticoesteroides</strong> (dexametasona/prednisona para controlar el edema por muerte larvaria) + <strong>Antiepilépticos</strong> ${c(1, 2, 3)}.`,
          `<strong>Contraindicaciones críticas de cisticidas:</strong> <strong>NO administrar cisticidas</strong> en quistes exclusivamente calcificados (ya muertos), en <strong>cisticercosis ocular</strong> (inflamación destructiva; requiere cirugía) ni en hidrocefalia sin derivación previa ${c(1, 2, 3)}.`,
          `<strong>Diana molecular:</strong> <strong>Albendazol</strong> (mejor penetración en LCR) inhibe la <strong>β-tubulina</strong> y el transporte de glucosa del metacestodo; <strong>praziquantel</strong> incrementa el influjo de <strong>Ca²⁺</strong> lesionando el tegumento; los <strong>corticoesteroides</strong> suprimen NF-κB y la cascada inflamatoria perilesional ${c(1, 2, 3)}.`,
          `<strong>Prevención clave:</strong> Lavado de manos, agua potable, higiene de verduras y <strong>detección/tratamiento oportuno de portadores humanos de teniasis</strong> (corta la fuente de huevos) ${c(1, 2, 3)}.`
        ]
      },
      cycleImage: {
        src: "assets/ciclos/15_cysticercus_cellulosae.png",
        alt: "Ciclo biológico oficial CDC DPDx en español de Taenia solium (Cisticercosis y Neurocisticercosis).",
        caption: "Rama superior (Cisticercosis): (1) Humano ingiere huevos embrionados de portador humano (i) → (2) Oncosferas atraviesan mucosa intestinal y pasan a circulación → (3) Cisticercos en cerebro, músculo y ojo (d). CDC DPDx [4]."
      },
      routeSteps: [
        {
          num: 1,
          title: "1. Ingestión de Huevos",
          bullets: [
            "Vía fecal-oral desde un portador humano con teniasis.",
            "Huevo de T. solium = estadio infectante (NO carne de cerdo)."
          ],
          phaseType: "infectante",
          phaseLabel: "FASE INFECTANTE"
        },
        {
          num: 2,
          title: "2. Invasión por Oncosfera",
          bullets: [
            "Embrión hexacanto (6 ganchos) eclosiona en intestino delgado.",
            "Perfora mucosa intestinal y disemina por vía hematógena."
          ],
          phaseType: "transito",
          phaseLabel: "TRÁNSITO / DESARROLLO"
        },
        {
          num: 3,
          title: "3. Quiste Viable (Latencia)",
          bullets: [
            "Desarrollo de cisticerco celuloso (5–20 mm) en SNC, ojo o músculo.",
            "Inmunomodulación activa permite años sin síntomas."
          ],
          phaseType: "vegetativa",
          phaseLabel: "FASE VEGETATIVA / ADULTA"
        },
        {
          num: 4,
          title: "4. Degeneración e Inflamación",
          bullets: [
            "Al morir el quiste: edema vasogénico y gliosis → convulsiones.",
            "Forma racemosa/ventricular → hidrocefalia y síndrome de Bruns."
          ],
          phaseType: "patogena",
          phaseLabel: "FASE PATÓGENA / ALERTA"
        },
        {
          num: 5,
          title: "5. Neuroimagen y EITB",
          bullets: [
            "Diagnóstico por RM/TC (vesícula con escólex) + Western blot (EITB).",
            "El CPS NO diagnostica cisticercosis (ciclo interrumpido)."
          ],
          phaseType: "diagnostica",
          phaseLabel: "FASE DIAGNÓSTICA"
        }
      ]
    },

    /* ======================================================================
       16 / 17 · FASCIOLA HEPATICA
       ====================================================================== */
    {
      id: "lab-16",
      teoriaSlideId: "teoria-t01",
      code: "L16",
      orderLabel: "16 / 17",
      group: "trematodos",
      groupLabel: "Trematodos",
      taxonBadge: "TREMATODO · FASCIOLIDAE",
      title: "Fasciola hepatica",
      shortTitle: "16 / 17 · F. hepatica (Ciclo)",
      disease: "Fascioliasis hepatobiliar (fase migratoria aguda febril con eosinofilia y fase crónica obstructiva)",
      accent: "carmine",
      section: "laboratorio",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterTreatment: "Triclabendazol (único de elección; Praziquantel NO es eficaz)",
      quickCards: [
        {
          label: "TIPO DE CICLO BIOLÓGICO",
          html: `Ciclo <strong>${t("polixeno", "heteroxeno")} indirecto con 1 hospedero intermediario</strong> (caracol dulceacuícola); las plantas acuáticas son solo sustrato de enquistamiento ${c(1, 2, 3, 4)}.`
        },
        {
          label: "HOSPEDEROS Y RESERVORIOS",
          html: `<strong>Hospederos definitivos:</strong> rumiantes (ovinos/bovinos) y accidentalmente el humano. <strong>Intermediario:</strong> caracoles pulmonados <strong><em>Lymnaea</em> (<em>Galba</em>)</strong> ${c(1, 2, 3, 4)}.`
        },
        {
          label: "VÍA DE ENTRADA Y TRANSMISIÓN",
          html: `<strong>Ingestión oral de ${t("metacercaria", "metacercarias")} enquistadas</strong> adheridas a <strong>berros</strong> u otras plantas acuáticas crudas (o agua contaminada); NO por ingerir huevos ${c(1, 2, 3, 4)}.`
        }
      ],
      clinicaBlock: {
        heading: "Cuadro Clínico Pivote y Complicaciones",
        bullets: [
          `<strong>Fase aguda o invasiva parenquimatosa (2–4 meses; CPS aún negativo):</strong> Tríada pivote de <strong>fiebre prolongada, dolor en hipocondrio derecho con hepatomegalia dolorosa e intensa eosinofilia periférica (&gt; 40 %)</strong> por migración de juveniles a través del hígado ${c(1, 2, 3)}.`,
          `<strong>Fase crónica o biliar obstructiva (meses a años):</strong> Adultos en conductos biliares producen <strong>cólico biliar, ictericia obstructiva, colangitis, colecistitis y litiasis biliar</strong>; hiperplasia ductal y fibrosis peribiliar ${c(1, 2, 3)}.`,
          `<strong>Fascioliasis ectópica y halzoun:</strong> Migración ocasional a tejido subcutáneo/peritoneo o fijación faríngea aguda tras comer hígado crudo parasitado ${c(1, 3)}.`
        ]
      },
      tratamientoBlock: {
        heading: "Tratamiento de Elección, Diana Molecular y Prevención",
        bullets: [
          `<strong>Único fármaco de primera línea (regla absoluta de examen):</strong> ${t("triclabendazol", "Triclabendazol")} por vía oral (eficaz contra <strong>formas inmaduras migratorias y adultos biliares</strong>). <strong>PERLA CRÍTICA: el Praziquantel NO es eficaz frente a <em>Fasciola hepatica</em></strong> ${c(1, 2, 3, 4)}.`,
          `<strong>Alternativa limitada:</strong> Nitazoxanida (eficacia menor que triclabendazol); en obstrucción biliar severa puede requerirse CPRE para extracción de duelas ${c(1, 2, 3)}.`,
          `<strong>Diana molecular:</strong> El <strong>triclabendazol</strong> (derivado benzimidazólico) y su metabolito sulfóxido se unen a la <strong>β-tubulina</strong> y desorganizan el sistema microtubular y la <strong>adenilato ciclasa del tegumento</strong>, destruyendo la superficie absortiva e inhibiendo la síntesis proteica tanto en juveniles como en adultos ${c(1, 2, 3)}.`,
          `<strong>Prevención clave:</strong> Evitar el consumo de <strong>berros silvestres o plantas acuáticas crudas</strong> (el lavado simple no desprende fácilmente la metacercaria; requiere cocción), control veterinario en ganado y manejo de caracoles <em>Lymnaea</em> ${c(1, 3)}.`
        ]
      },
      cycleImage: {
        src: "assets/ciclos/16_fasciola_hepatica.png",
        alt: "Ciclo biológico oficial CDC DPDx en español de Fasciola hepatica (Fascioliasis).",
        caption: "(1) Huevos no embrionados en heces (d) → (2–4) Miracidio en caracol Lymnaea (esporocisto → redia → cercaria) → (5–6) Metacercaria en plantas acuáticas ingerida por humano/rumiante (i) → (7–8) Migración hepática y adultos biliares. CDC DPDx [4]."
      },
      routeSteps: [
        {
          num: 1,
          title: "1. Caracol Lymnaea",
          bullets: [
            "Huevo madura en agua (~2 sem) → miracidio penetra caracol.",
            "Amplificación asexual: esporocisto → redias → cercarias."
          ],
          phaseType: "transito",
          phaseLabel: "TRÁNSITO / DESARROLLO"
        },
        {
          num: 2,
          title: "2. Berros con Metacercaria",
          bullets: [
            "Cercaria se enquista sobre plantas acuáticas (berros).",
            "Ingestión humana de metacercaria enquistada (estadio infectante)."
          ],
          phaseType: "infectante",
          phaseLabel: "FASE INFECTANTE"
        },
        {
          num: 3,
          title: "3. Migración Hepática Aguda",
          bullets: [
            "Juveniles perforan duodeno, peritoneo y cápsula de Glisson.",
            "Trayectos necróticos, fiebre, hepatomegalia y eosinofilia > 40 %."
          ],
          phaseType: "patogena",
          phaseLabel: "FASE PATÓGENA / ALERTA"
        },
        {
          num: 4,
          title: "4. Adulto en Vía Biliar",
          bullets: [
            "Duela foliácea (2–3 cm) madura en conductos biliares (6–8 sem).",
            "Espinas irritan epitelio → colangitis, fibrosis e ictericia."
          ],
          phaseType: "vegetativa",
          phaseLabel: "FASE VEGETATIVA / ADULTA"
        },
        {
          num: 5,
          title: "5. Huevo Gigante (130–150 µm)",
          bullets: [
            "Huevo operculado sin embrionar sale por bilis en heces.",
            "Fase aguda → serología; fase crónica → sedimentación fecal."
          ],
          phaseType: "diagnostica",
          phaseLabel: "FASE DIAGNÓSTICA"
        }
      ]
    },

    /* ======================================================================
       17 / 17 · PARAGONIMUS MEXICANUS
       ====================================================================== */
    {
      id: "lab-17",
      teoriaSlideId: "teoria-t02",
      code: "L17",
      orderLabel: "17 / 17",
      group: "trematodos",
      groupLabel: "Trematodos",
      taxonBadge: "TREMATODO · PARAGONIMIDAE",
      title: "Paragonimus mexicanus",
      shortTitle: "17 / 17 · P. mexicanus (Ciclo)",
      disease: "Paragonimiasis pulmonar (\"duela pulmonar mexicana\"; hemoptisis crónica simulando tuberculosis)",
      accent: "carmine",
      section: "laboratorio",
      populated: true,
      sources: ["1", "2", "3", "4"],
      masterTreatment: "Praziquantel (elección) · Alt: Triclabendazol",
      quickCards: [
        {
          label: "TIPO DE CICLO BIOLÓGICO",
          html: `Ciclo <strong>${t("polixeno", "heteroxeno")} complejo con 2 hospederos intermediarios acuáticos</strong> (caracol + crustáceo) y migración transdiafragmática a pulmón ${c(1, 2, 3, 4)}.`
        },
        {
          label: "HOSPEDEROS Y RESERVORIOS",
          html: `<strong>Definitivos:</strong> humano y mamíferos silvestres (tlacuaches, felinos). <strong>1.er intermediario:</strong> caracol <em>Aroapyrgus</em>. <strong>2.º intermediario:</strong> cangrejo de río / acocil (<em>Pseudothelphusa, Tehuana</em>) ${c(1, 2, 3, 4)}.`
        },
        {
          label: "VÍA DE ENTRADA Y TRANSMISIÓN",
          html: `<strong>Ingestión de cangrejos o acociles dulceacuícolas crudos, mal cocidos o en cebiche</strong> con <strong>metacercaria DESNUDA</strong> (el limón NO inactiva al parásito) ${c(1, 2, 3, 4)}.`
        }
      ],
      clinicaBlock: {
        heading: "Cuadro Clínico Pivote y Complicaciones",
        bullets: [
          `<strong>Fase aguda migratoria (semanas):</strong> Dolor abdominal, fiebre, diarrea, urticaria y <strong>eosinofilia marcada</strong> mientras las larvas atraviesan peritoneo, diafragma y pleura (derrame pleural exudativo) ${c(1, 2, 3)}.`,
          `<strong>Fase crónica pulmonar (pivote de examen — "falsa tuberculosis"):</strong> <strong>Tos crónica productiva, dolor torácico, esputo herrumbroso/achocolatado y hemoptisis recurrente</strong> con infiltrados o cavernas pulmonares que simulan tuberculosis (baciloscopias BAAR negativas) ${c(1, 2, 3)}.`,
          `<strong>Complicaciones y formas ectópicas:</strong> Fibrosis pulmonar, bronquiectasias y empiema; la <strong>paragonimiasis cerebral</strong> (migración aberrante por agujeros de la base del cráneo) produce granulomas hemorrágicos, cefalea, convulsiones e hipertensión intracraneal ${c(1, 2, 3)}.`
        ]
      },
      tratamientoBlock: {
        heading: "Tratamiento de Elección, Diana Molecular y Prevención",
        bullets: [
          `<strong>Primera línea:</strong> ${t("praziquantel", "Praziquantel")} por vía oral (alta eficacia curativa frente a adultos pulmonares; en paragonimiasis cerebral asociar corticoesteroides para reducir edema perilesional) ${c(1, 2, 3)}.`,
          `<strong>Alternativa:</strong> ${t("triclabendazol", "Triclabendazol")} oral ${c(1, 2, 3)}.`,
          `<strong>Diana molecular:</strong> El <strong>praziquantel</strong> abre canales de calcio voltaje-dependientes induciendo una <strong>entrada masiva de Ca²⁺</strong> hacia el tegumento y musculatura del trematodo, provocando <strong>parálisis espástica, vacuolización y disrupción tegumentaria</strong> que expone antígenos ocultos al sistema inmune ${c(1, 2, 3)}.`,
          `<strong>Prevención clave:</strong> <strong>Cocción completa de cangrejos de río y acociles</strong> antes de consumirlos (advertir que el marinado con limón, sal o vinagre en cebiches NO destruye las metacercarias) y lavado de utensilios de cocina ${c(1, 3)}.`
        ]
      },
      cycleImage: {
        src: "assets/ciclos/17_paragonimus_mexicanus.png",
        alt: "Ciclo biológico oficial CDC DPDx en español de Paragonimus spp. (Paragonimiasis).",
        caption: "(1) Huevos no embrionados en esputo/heces (d) → (2–4) Miracidio en caracol → (5) Cercaria penetra crustáceo dulceacuícola → (6) Ingestión de cangrejo crudo con metacercarias (i) → (7–8) Migración transdiafragmática a pulmón. CDC DPDx [4]."
      },
      routeSteps: [
        {
          num: 1,
          title: "1. Caracol y Crustáceo",
          bullets: [
            "1.er intermediario: caracol Aroapyrgus (esporocisto/redia/cercaria).",
            "2.º intermediario: cangrejo de río (metacercaria DESNUDA)."
          ],
          phaseType: "transito",
          phaseLabel: "TRÁNSITO / DESARROLLO"
        },
        {
          num: 2,
          title: "2. Consumo de Cangrejo",
          bullets: [
            "Ingesta de crustáceos dulceacuícolas crudos o en cebiche.",
            "El limón no inactiva la metacercaria (estadio infectante)."
          ],
          phaseType: "infectante",
          phaseLabel: "FASE INFECTANTE"
        },
        {
          num: 3,
          title: "3. Migración Transdiafragmática",
          bullets: [
            "Juveniles atraviesan duodeno, peritoneo, diafragma y pleura.",
            "Trayectos hemorrágicos, derrame pleural o migración cerebral."
          ],
          phaseType: "patogena",
          phaseLabel: "FASE PATÓGENA / ALERTA"
        },
        {
          num: 4,
          title: "4. Adultos en Pulmón",
          bullets: [
            "Parejas hermafroditas en cápsulas fibrosas peribronquiales.",
            "Ulceración a bronquiolos → tos crónica y hemoptisis (simula TB)."
          ],
          phaseType: "vegetativa",
          phaseLabel: "FASE VEGETATIVA / ADULTA"
        },
        {
          num: 5,
          title: "5. Huevos en Esputo / Heces",
          bullets: [
            "Huevo operculado dorado con hombros y engrosamiento polar.",
            "Expectorado en esputo herrumbroso o deglutido hacia heces."
          ],
          phaseType: "diagnostica",
          phaseLabel: "FASE DIAGNÓSTICA"
        }
      ]
    }
  ];
})();
