/* ==========================================================================
   REGISTRO MODULAR DE DATOS — GUÍA DE PARASITOLOGÍA MÉDICA
   Paso 1 (Portada) + Paso 2 (01 Generalidades) + Paso 3 (02 Teoría: 11 Protozoarios)
   ========================================================================== */

window.PARASITO_DATA = (function () {
  const COVER = {
    badge: "PLATAFORMA INTERACTIVA · CDC DPDX & CLÍNICA",
    title: "Guía de Parasitología Médica",
    description:
      "Explora los 19 agentes etiológicos organizados por grupo taxonómico con sus fundamentos biológicos, morfología comparada (trofozoíto, quiste, huevo y adulto), micrografías reales de CDC DPDx, esquemas vectoriales etiquetados, ciclos de vida con fases infectante y diagnóstica, farmacología molecular, técnicas de laboratorio y simulador de examen.",
    metrics: [
      { value: "17", label: "Secciones dedicadas (19 especies)" },
      { value: "42", label: "Micrografías reales CDC DPDx" },
      { value: "9 + 2", label: "Técnicas de laboratorio y síntesis" },
      { value: "100%", label: "Con citas APA 7 y Modo Examen" }
    ],
    taxaPills: [
      { id: "protozoarios", label: "PROTOZOARIOS · 11 SECCIONES", targetSlideId: "teoria-p01" },
      { id: "nematodos", label: "NEMATODOS · 2 SECCIONES", targetSlideId: "teoria-n01" },
      { id: "cestodos", label: "CESTODOS · 2 SECCIONES", targetSlideId: "teoria-c01" },
      { id: "trematodos", label: "TREMATODOS · 2 SECCIONES", targetSlideId: "teoria-t01" }
    ]
  };

  /* Registro oficial de las 4 referencias APA 7 verificadas [1]–[4] */
  const REFERENCES = {
    1: {
      id: "1",
      shortTitle: "Romero Cabello (2018) — Microbiología y parasitología humana (4.ª ed.)",
      apa: "Romero Cabello, R. (2018). Microbiología y parasitología humana: Bases etiológicas de las enfermedades infecciosas y parasitarias (4.ª ed.). Editorial Médica Panamericana."
    },
    2: {
      id: "2",
      shortTitle: "Murray, Rosenthal & Pfaller (2017) — Microbiología médica (8.ª ed.)",
      apa: "Murray, P. R., Rosenthal, K. S., & Pfaller, M. A. (2017). Microbiología médica (8.ª ed.). Elsevier."
    },
    3: {
      id: "3",
      shortTitle: "Becerril Flores (2019) — Parasitología médica (5.ª ed.)",
      apa: "Becerril Flores, M. A. (2019). Parasitología médica (5.ª ed.). McGraw-Hill Education."
    },
    4: {
      id: "4",
      shortTitle: "CDC DPDx (2024) — Laboratory Identification of Parasites of Public Health Concern",
      apa: "Centers for Disease Control and Prevention (CDC). (2024). DPDx — Laboratory Identification of Parasites of Public Health Concern [Base de datos morfológica y ciclos biológicos]. U.S. Department of Health and Human Services. https://www.cdc.gov/dpdx/"
    }
  };

  /* Glosario científico interactivo (Generalidades + 11 Protozoarios) */
  const GLOSSARY = {
    trofozoito: {
      term: "Trofozoíto",
      definition:
        "Forma vegetativa, metabólicamente activa y móvil de los protozoarios; se alimenta, se reproduce y es la responsable directa de causar daño tisular en el hospedero.",
      ref: "Refs. [1][3][4] · Generalidades y Protozoarios"
    },
    quiste: {
      term: "Quiste (u ooquiste)",
      definition:
        "Estructura de resistencia y permanencia en el ambiente externo, metabólicamente inactiva, exclusiva de los protozoarios (los helmintos no se enquistan). Suele constituir la fase infectante por vía oral.",
      ref: "Refs. [1][3][4] · Generalidades y Protozoarios"
    },
    hidrogenosoma: {
      term: "Hidrogenosoma",
      definition:
        "Organelo presente en ciertos protozoarios anaerobios carentes de mitocondrias que produce ATP e hidrógeno molecular (H₂) sin realizar ciclo de Krebs (ej. Trichomonas vaginalis).",
      ref: "Refs. [1][3] · Biología de Protozoarios"
    },
    esquizogonia: {
      term: "Esquizogonia (o merogonia)",
      definition:
        "Tipo de reproducción asexual por división nuclear múltiple previa a la segmentación citoplasmática, originando numerosas células hijas (merozoítos) simultáneamente a partir de un esquizonte (típica de Plasmodium y Cryptosporidium).",
      ref: "Refs. [1][2][4] · Apicomplexa"
    },
    endodiogenia: {
      term: "Endodiogenia",
      definition:
        "Proceso asexual de gemación interna en el cual se forman dos células hijas idénticas dentro de la célula madre, consumiéndola al emerger (característica de Toxoplasma gondii).",
      ref: "Refs. [1][2][3] · Toxoplasma gondii"
    },
    eurixeno: {
      term: "Eurixeno",
      definition:
        "Parásito con baja especificidad de hospedero, capaz de infectar un amplio rango de especies animales susceptibles (ej. Toxoplasma gondii).",
      ref: "Refs. [1][3] · Generalidades"
    },
    estenoxeno: {
      term: "Estenoxeno",
      definition:
        "Parásito con alta especificidad de hospedero, adaptado exclusivamente a una o muy pocas especies susceptibles (ej. Enterobius vermicularis en humanos).",
      ref: "Refs. [1][3] · Generalidades"
    },
    monoxeno: {
      term: "Ciclo monoxeno (directo)",
      definition:
        "Ciclo biológico que se completa íntegramente en un solo hospedero, sin necesidad de hospederos intermediarios.",
      ref: "Refs. [1][3] · Generalidades"
    },
    polixeno: {
      term: "Ciclo polixeno o heteroxeno (indirecto)",
      definition:
        "Ciclo biológico que requiere dos o más hospederos para completarse: un hospedero definitivo (fase adulta o reproducción sexual) y al menos un hospedero intermediario (fases larvarias o reproducción asexual).",
      ref: "Refs. [1][3] · Generalidades"
    },
    fomite: {
      term: "Fómite",
      definition:
        "Objeto inanimado contaminado (ropa, peines, suelo, utensilios) capaz de transmitir pasivamente un agente infeccioso, a diferencia de un vector vivo.",
      ref: "Refs. [1][3] · Generalidades"
    },
    undulipodio: {
      term: "Undulipodio (flagelo y cilio eucariota)",
      definition:
        "Organelo locomotor eucariota (flagelo o cilio) compuesto por microtúbulos y rodeado por membrana plasmática, estructuralmente distinto del flagelo procariota. Caracteriza a Mastigophora y Ciliophora.",
      ref: "Refs. [1][3] · Clasificación Taxonómica"
    },
    singamia: {
      term: "Singamia",
      definition:
        "Modalidad de reproducción sexual consistente en la fusión de gametos masculinos y femeninos para formar un cigoto (ej. en el mosquito Anopheles para Plasmodium).",
      ref: "Refs. [1][2][4] · Apicomplexa"
    },
    conjugacion: {
      term: "Conjugación",
      definition:
        "Reproducción sexual mediante intercambio temporal de material genético micronuclear entre dos individuos, propia de protozoarios ciliados como Balantioides coli.",
      ref: "Refs. [1][3][4] · Ciliophora"
    },
    hospedero_definitivo: {
      term: "Hospedero definitivo",
      definition:
        "Organismo que alberga la fase adulta o donde el parásito lleva a cabo su reproducción sexual dentro de un ciclo polixeno.",
      ref: "Refs. [1][3] · Generalidades"
    },
    hospedero_intermediario: {
      term: "Hospedero intermediario",
      definition:
        "Organismo que alberga las fases larvarias o donde ocurre la reproducción asexual del parásito en un ciclo polixeno.",
      ref: "Refs. [1][3] · Generalidades"
    },
    estadio_infectante: {
      term: "Estadio infectante",
      definition:
        "Fase evolutiva específica del parásito capaz de ingresar al hospedero humano e iniciar la infección (ej. quiste u ooquiste por vía oral, esporozoíto por picadura).",
      ref: "Ref. [4] · CDC DPDx"
    },
    estadio_diagnostico: {
      term: "Estadio diagnóstico",
      definition:
        "Fase morfológica identificable en muestras clínicas (heces, sangre, tejidos o líquidos corporales) mediante microscopía, tinciones o métodos especializados.",
      ref: "Ref. [4] · CDC DPDx"
    },
    amebaporos: {
      term: "Amebaporos (A, B y C)",
      definition:
        "Péptidos formadores de poros (77 aa) liberados por Entamoeba histolytica tras la adhesión por lectina Gal/GalNAc; abren canales iónicos que provocan entrada masiva de Ca²⁺ y lisis/apoptosis del enterocito.",
      ref: "Refs. [1][2][3] · Entamoeba histolytica"
    },
    cariosoma: {
      term: "Cariosoma (endosoma)",
      definition:
        "Cúmulo de cromatina/nucléolo intranuclear cuya posición y tamaño son decisivos para diferenciar amebas: central puntiforme en E. histolytica vs. grande excéntrico en E. coli.",
      ref: "Refs. [1][3][4] · Sarcodina"
    },
    eritrofagocitosis: {
      term: "Eritrofagocitosis",
      definition:
        "Ingestión de eritrocitos humanos dentro del endoplasma del trofozoíto invasivo de Entamoeba histolytica; constituye el único criterio óptico microscópico que lo diferencia de E. dispar.",
      ref: "Refs. [1][2][4] · Entamoeba histolytica"
    },
    cuerpos_cromatoidales: {
      term: "Cuerpos cromatoidales",
      definition:
        "Agregados cristalinos de ribosomas presentes en quistes inmaduros de amebas: en forma de barra o cigarro de extremos romos/redondeados en E. histolytica vs. astillados en aguja en E. coli.",
      ref: "Refs. [1][3][4] · Entamoeba histolytica"
    },
    disco_suctorio: {
      term: "Disco suctorio ventral",
      definition:
        "Estructura rígida citoesquelética (tubulina y giardinas) en la cara ventral del trofozoíto de Giardia duodenalis que permite su fijación mecánica firme al borde en cepillo duodenal.",
      ref: "Refs. [1][2][3] · Giardia duodenalis"
    },
    vsp: {
      term: "Proteínas variables de superficie (VSP)",
      definition:
        "Familia de proteínas ricas en cisteína que recubren al trofozoíto de Giardia duodenalis; su recambio antigénico continuo evade la respuesta de IgA secretora intestinal.",
      ref: "Refs. [1][2][3] · Giardia duodenalis"
    },
    organelo_alimentador: {
      term: "Organelo alimentador (feeder organelle)",
      definition:
        "Estructura membranosa multilamelar en la base de la vacuola parasitófora de Cryptosporidium spp. que absorbe nutrientes directamente del enterocito desde su nicho intracelular extracitoplasmático.",
      ref: "Refs. [1][2][3] · Cryptosporidium spp."
    },
    macronucleo: {
      term: "Macronúcleo",
      definition:
        "Núcleo vegetativo de gran tamaño y forma arriñonada (frijol) característico de Balantioides coli; controla las funciones metabólicas y es clave para diferenciar su quiste de huevos de helmintos.",
      ref: "Refs. [1][3][4] · Balantioides coli"
    },
    citostoma: {
      term: "Citostoma",
      definition:
        "Abertura o hendidura celular especializada en la captación de alimento presente en el extremo anterior del trofozoíto de Balantioides coli.",
      ref: "Refs. [1][3][4] · Balantioides coli"
    },
    cinetoplasto: {
      term: "Cinetoplasto",
      definition:
        "Red densa de ADN mitocondrial visible en tinciones de Giemsa propia de Kinetoplastida (Trypanosoma cruzi y Leishmania spp.); su presencia en barra distingue amastigotes de Histoplasma y Toxoplasma.",
      ref: "Refs. [1][3][4] · Mastigophora hemotisulares"
    },
    pseudoquiste: {
      term: "Pseudoquiste",
      definition:
        "Cúmulo intracelular de amastigotes de Trypanosoma cruzi dentro de cardiomiocitos o músculo liso; carece de pared quística propia del parásito.",
      ref: "Refs. [1][3][4] · Trypanosoma cruzi"
    },
    gp63: {
      term: "gp63 (leishmanolisina)",
      definition:
        "Metaloproteasa de superficie de Leishmania spp. que escinde C3b a iC3b para inducir fagocitosis silenciosa vía receptores CR1/CR3 del macrófago sin desencadenar estallido respiratorio.",
      ref: "Refs. [1][2][3] · Leishmania mexicana"
    },
    taquizoito: {
      term: "Taquizoíto",
      definition:
        "Fase proliferativa rápida en forma de media luna (4–8 × 2–3 µm) de Toxoplasma gondii durante la infección aguda; se divide por endodiogenia y puede atravesar la barrera placentaria.",
      ref: "Refs. [1][2][3][4] · Toxoplasma gondii"
    },
    bradizoito: {
      term: "Bradizoíto",
      definition:
        "Fase metabólicamente lenta de Toxoplasma gondii alojada por miles dentro de quistes tisulares latentes en encéfalo, retina y músculo; posee núcleo posterior y gránulos de amilopectina PAS-positivos.",
      ref: "Refs. [1][2][3][4] · Toxoplasma gondii"
    },
    axostilo: {
      term: "Axostilo",
      definition:
        "Estructura tubular rígida de microtúbulos que recorre longitudinalmente el cuerpo de Trichomonas vaginalis y sobresale en punta por el extremo posterior.",
      ref: "Refs. [1][3][4] · Trichomonas vaginalis"
    },
    promitosis: {
      term: "Promitosis",
      definition:
        "Tipo de mitosis intranuclear de Naegleria fowleri en la que la membrana nuclear permanece intacta y el nucléolo se alarga formando cuerpos polares (a diferencia de Acanthamoeba y Balamuthia).",
      ref: "Refs. [1][2][4] · Naegleria fowleri"
    },
    amebostomas: {
      term: "Amebostomas",
      definition:
        "Estructuras citoplasmáticas en forma de ventosa del trofozoíto de Naegleria fowleri que fagocitan fragmentos de neuronas y células gliales durante la MEAP.",
      ref: "Refs. [1][2][3] · Naegleria fowleri"
    },
    acantopodos: {
      term: "Acantópodos",
      definition:
        "Proyecciones citoplasmáticas finas y espiniformes en la superficie del trofozoíto de Acanthamoeba spp., rasgo morfológico diagnóstico frente a otras amebas de vida libre.",
      ref: "Refs. [1][3][4] · Acanthamoeba spp."
    },
    hipnozoito: {
      term: "Hipnozoíto",
      definition:
        "Estadio hepático latente exclusivo de Plasmodium vivax y P. ovale que permanece inactivo en hepatocitos durante meses o años y origina recaídas verdaderas al reactivarse.",
      ref: "Refs. [1][2][3][4] · Plasmodium vivax"
    },
    antigeno_duffy: {
      term: "Antígeno Duffy (Fyᵃ/Fyᵇ)",
      definition:
        "Receptor de quimiocinas en la membrana de los reticulocitos requerido por Plasmodium vivax (vía PvDBP) para invadir el eritrocito; los individuos Duffy-negativos presentan resistencia natural.",
      ref: "Refs. [1][2][3] · Plasmodium vivax"
    },
    hemozoina: {
      term: "Hemozoína (pigmento malárico)",
      definition:
        "Cristales pardo-dorados insolubles formados por Plasmodium al detoxificar el grupo hemo liberado durante la digestión de hemoglobina; al liberarse en la ruptura esquizogónica potencia la respuesta febril.",
      ref: "Refs. [1][2][3] · Plasmodium vivax"
    },
    granulaciones_schuffner: {
      term: "Granulaciones de Schüffner",
      definition:
        "Punteado fino rosado-rojizo característico en el citoplasma de eritrocitos agrandados (1.5–2×) infectados por Plasmodium vivax (y P. ovale) en frotis fino teñido con Giemsa.",
      ref: "Refs. [1][3][4] · Plasmodium vivax"
    },
    ciclo_loos: {
      term: "Ciclo de Loos",
      definition:
        "Migración cardiopulmonar obligada de larvas de nematodos como Ascaris lumbricoides: pared intestinal → circulación portal → hígado → corazón derecho → capilares y alvéolos pulmonares → tráquea → deglución hacia intestino delgado.",
      ref: "Refs. [1][2][3] · Ascaris lumbricoides"
    },
    sindrome_loeffler: {
      term: "Síndrome de Löeffler",
      definition:
        "Neumonitis eosinofílica transitoria por hipersensibilidad tipo I desencadenada por el paso de larvas (ej. Ascaris lumbricoides) a través de capilares y alvéolos pulmonares (tos, disnea, infiltrados migratorios y eosinofilia).",
      ref: "Refs. [1][2][3] · Ascaris lumbricoides"
    },
    metodo_graham: {
      term: "Método de Graham (cinta adhesiva perianal)",
      definition:
        "Estándar diagnóstico para Enterobius vermicularis: aplicación matutina (antes del aseo) de cinta adhesiva transparente sobre los pliegues perianales para capturar huevos asimétricos en \"D\" depositados por la hembra durante la noche.",
      ref: "Refs. [1][3][4] · Enterobius vermicularis"
    },
    escolex: {
      term: "Escólex",
      definition:
        "Órgano de fijación anterior de los cestodos (\"cabeza\"); en Taenia solium es armado (4 ventosas + róstelo con doble corona de 22–32 ganchos), mientras que en T. saginata es inerme (sin ganchos).",
      ref: "Refs. [1][3][4] · Cestoda"
    },
    proglotido: {
      term: "Proglótido",
      definition:
        "Cada segmento del estróbilo de un cestodo (inmaduro, maduro hermafrodita o grávido); el recuento de ramas uterinas primarias en el proglótido grávido distingue T. solium (7–13) de T. saginata (15–30).",
      ref: "Refs. [1][3][4] · Cestoda"
    },
    embrioforo: {
      term: "Embrióforo",
      definition:
        "Cubierta gruesa de bloques de queratina con estriación radial característica de los huevos de Taenia spp. (30–35 µm) que protege a la oncosfera hexacanta en el ambiente.",
      ref: "Refs. [1][3][4] · Taenia solium"
    },
    oncosfera: {
      term: "Oncosfera (embrión hexacanto)",
      definition:
        "Embrión esférico provisto de 3 pares de ganchos quitinosos móviles (6 ganchos) encerrado en el huevo de los cestodos ciclofilídeos; al eclosionar perfora la mucosa intestinal y migra por vía hematógena.",
      ref: "Refs. [1][3][4] · Taenia solium / Cisticercosis"
    },
    cisticerco_racemoso: {
      term: "Cisticerco racemoso",
      definition:
        "Variante larvaria aberrante de Taenia solium desarrollada en cisternas basales o espacio subaracnoideo: vesícula gigante multilobulada en forma de racimo que carece de escólex y ocasiona hidrocefalia obstructiva.",
      ref: "Refs. [1][2][3][4] · Neurocisticercosis"
    },
    metacercaria: {
      term: "Metacercaria",
      definition:
        "Estadio larvario infectante de los trematodos digeneos (ej. enquistada en berros para Fasciola hepatica; desnuda sin quiste en cangrejos dulceacuícolas para Paragonimus mexicanus).",
      ref: "Refs. [1][3][4] · Trematoda"
    },
    operculo: {
      term: "Opérculo",
      definition:
        "Tapa polar diferenciada en la cáscara de los huevos de trematodos (y Diphyllobothrium) por donde emerge el miracidio ciliado; es pequeño sin hombros en Fasciola hepatica y ancho con hombros marcados en Paragonimus mexicanus.",
      ref: "Refs. [1][3][4] · Trematoda"
    },
    nitroimidazoles: {
      term: "Nitroimidazoles (Metronidazol / Tinidazol)",
      definition:
        "Profármacos antiparasitarios anaerobios de primera línea (E. histolytica tisular, G. duodenalis, T. vaginalis). Se activan por reducción del grupo nitro mediada por ferredoxinas/PFOR, generando radicales libres que fragmentan el ADN parasitario.",
      ref: "Refs. [1][2][3] · Farmacología"
    },
    amebicida_luminal: {
      term: "Amebicida luminal (Paromomicina / Yodoquinol)",
      definition:
        "Fármaco de acción intraluminal intestinal obligatorio tras el metronidazol en amebiasis invasiva (y en portadores asintomáticos) para erradicar quistes residuales y evitar recaídas o transmisión fecal-oral. La paromomicina bloquea la subunidad ribosómica 30S.",
      ref: "Refs. [1][2][3] · Entamoeba histolytica"
    },
    nitazoxanida: {
      term: "Nitazoxanida",
      definition:
        "Antiparasitario de amplio espectro (primera línea en criptosporidiosis inmunocompetente y alternativa en giardiasis). Inhibe la enzima piruvato:ferredoxina oxidorreductasa (PFOR), bloqueando el metabolismo energético anaerobio.",
      ref: "Refs. [1][2][3] · Farmacología"
    },
    signo_romana: {
      term: "Signo de Romaña",
      definition:
        "Signo patognomónico de entrada conjuntival en la enfermedad de Chagas aguda: edema bipalpebral unilateral indoloro acompañado de conjuntivitis y adenopatía satélite preauricular.",
      ref: "Refs. [1][2][3] · Trypanosoma cruzi"
    },
    benznidazol: {
      term: "Benznidazol",
      definition:
        "Fármaco de primera elección frente a Trypanosoma cruzi (fase aguda, congénita y crónica temprana). Activado por nitrorreductasa parasitaria (NTR), genera metabolitos electrofílicos que dañan el ADN y proteínas del parásito.",
      ref: "Refs. [1][2][3] · Trypanosoma cruzi"
    },
    tetrada_sabin: {
      term: "Tétrada de Sabin",
      definition:
        "Manifestación clásica de la toxoplasmosis congénita grave adquirida en el embarazo temprano: coriorretinitis, hidrocefalia, calcificaciones intracraneales difusas y convulsiones.",
      ref: "Refs. [1][2][3] · Toxoplasma gondii"
    },
    bloqueo_folatos: {
      term: "Bloqueo secuencial de folatos",
      definition:
        "Mecanismo sinérgico de pirimetamina (inhibe DHFR) + sulfadiazina (inhibe DHPS) contra taquizoítos de Toxoplasma gondii; impide la síntesis de purinas/ADN y requiere rescate con ácido folínico (leucovorina) para proteger la médula ósea humana.",
      ref: "Refs. [1][2][3] · Farmacología"
    },
    cervix_en_fresa: {
      term: "Cérvix en fresa (colpitis macularis)",
      definition:
        "Hallazgo clínico característico de la tricomoniasis urogenital causado por microhemorragias puntiformes subepiteliales en el cuello uterino junto con leucorrea espumosa amarillo-verdosa y pH vaginal > 4.5.",
      ref: "Refs. [1][2][3] · Trichomonas vaginalis"
    },
    primaquina_g6pd: {
      term: "Primaquina / Tafenoquina y tamizaje de G6PD",
      definition:
        "8-aminoquinolinas indispensables para erradicar hipnozoítos hepáticos de Plasmodium vivax (previniendo recaídas). Requieren descartar deficiencia de glucosa-6-fosfato deshidrogenasa (G6PD) antes de administrarse por riesgo de hemólisis intravascular grave.",
      ref: "Refs. [1][2][3] · Plasmodium vivax"
    },
    benzimidazoles: {
      term: "Benzimidazoles (Albendazol / Mebendazol)",
      definition:
        "Antihelmínticos de primera línea frente a nematodos (Ascaris, Enterobius) y neurocisticercosis (albendazol). Se unen a la β-tubulina inhibiendo la polimerización de microtúbulos y la captación de glucosa hasta agotar el glucógeno parasitario.",
      ref: "Refs. [1][2][3] · Farmacología"
    },
    praziquantel: {
      term: "Praziquantel",
      definition:
        "Fármaco de elección frente a cestodos (Taenia solium) y la mayoría de trematodos (Paragonimus mexicanus), pero INEFICAZ frente a Fasciola hepatica. Induce entrada masiva de Ca²⁺, parálisis espástica y vacuolización del tegumento.",
      ref: "Refs. [1][2][3] · Farmacología"
    },
    triclabendazol: {
      term: "Triclabendazol",
      definition:
        "Único fármaco de primera línea frente a Fasciola hepatica; actúa tanto sobre formas inmaduras migratorias hepáticas como sobre adultos biliares al desorganizar microtúbulos y la adenilato ciclasa del tegumento.",
      ref: "Refs. [1][2][3][4] · Fasciola hepatica"
    },
    sindrome_bruns: {
      term: "Síndrome de Bruns",
      definition:
        "Cuadro de urgencia neurológica en neurocisticercosis intraventricular (habitualmente 4.º ventrículo): hidrocefalia obstructiva aguda posicional con cefalea súbita, vértigo, vómito y riesgo de muerte súbita al mover la cabeza.",
      ref: "Refs. [1][2][3] · Neurocisticercosis"
    },
    lugol_parasitologico: {
      term: "Lugol parasitológico (solución de yodo-yoduro 1:5)",
      definition:
        "Reactivo de contraste empleado en el segundo campo del examen coproparasitoscópico directo: fija e inmoviliza instantáneamente los parásitos, tiñe el glucógeno de pardo-caoba y resalta núcleos, cariosoma y cromatina quística.",
      ref: "Refs. [1][3][4] · Técnicas Dx (01)"
    },
    flotacion_faust: {
      term: "Flotación de Faust (ZnSO₄ ρ = 1.180)",
      definition:
        "Técnica de concentración por diferencia de gravedad específica con sulfato de zinc (1.180 g/mL en heces frescas; 1.200 en formol): hace flotar quistes y huevos ligeros hacia el menisco superficial, pero pierde huevos pesados/operculados y lisa trofozoítos.",
      ref: "Refs. [1][3][4] · Técnicas Dx (02)"
    },
    sedimentacion_ritchie: {
      term: "Sedimentación de Ritchie (Formol–Acetato de Etilo)",
      definition:
        "Método de concentración universal del CDC que no selecciona por densidad: fija con formol al 10 %, extrae grasas con acetato de etilo (o éter) y concentra en el sedimento todos los huevos pesados/operculados, quistes, larvas y ooquistes.",
      ref: "Refs. [1][3][4] · Técnicas Dx (03)"
    },
    kato_katz: {
      term: "Técnica de Kato-Katz (HPG = N × 24)",
      definition:
        "Método cuantitativo estándar de la OMS con plantilla calibrada de 41.7 mg de heces y celofán embebido en glicerina–verde de malaquita: aclara detritos y permite calcular huevos por gramo (HPG) para clasificar intensidad de geohelmintiasis.",
      ref: "Refs. [1][3][4] · Técnicas Dx (05)"
    },
    tincion_kinyoun: {
      term: "Tinción de Kinyoun / Ziehl-Neelsen modificado",
      definition:
        "Tinción ácido-alcohol resistente en frío (sin calentar) con decolorante suave (H₂SO₄ 10 % en etanol o 1–3 % acuoso): tiñe de rojo-magenta los ooquistes coccidios (Cryptosporidium, Cyclospora, Cystoisospora) gracias a su pared rica en lípidos/ceras (NO ácidos micólicos).",
      ref: "Refs. [1][3][4] · Técnicas Dx (06)"
    },
    tincion_tricromica: {
      term: "Tinción Tricrómica de Wheatley / Gomori",
      definition:
        "Tinción permanente estándar de oro del CDC sobre heces fijadas en PVA/SAF: cromótropo 2R tiñe cromatina nuclear, cariosomas y barras cromatoidales de rojo-púrpura sobre citoplasma verde-azul (verde luz), ideal para diferenciar amebas intestinales a 100×.",
      ref: "Refs. [1][3][4] · Técnicas Dx (07)"
    },
    gota_gruesa: {
      term: "Gota gruesa (deshemoglobinización osmótica)",
      definition:
        "Preparación sanguínea NO fijada con metanol que se lisa osmóticamente al teñirse con Giemsa acuoso: concentra 20–40× más volumen de sangre que el frotis delgado para detectar y cuantificar parasitemias bajas de Plasmodium o Trypanosoma cruzi agudo.",
      ref: "Refs. [1][3][4] · Técnicas Dx (08)"
    },
    eitb_llgp: {
      term: "EITB con glucoproteínas LLGP (7 bandas)",
      definition:
        "Inmunoelectrotransferencia (Western blot) de referencia para neurocisticercosis basada en 7 glucoproteínas de Taenia solium purificadas por afinidad a lectina de lenteja (LLGP, 13–50 kDa): ~98 % de sensibilidad en ≥2 quistes viables y ~100 % de especificidad.",
      ref: "Refs. [1][2][4] · Técnicas Dx (09)"
    },
    avidez_igg: {
      term: "Prueba de avidez de IgG (Toxoplasma gondii)",
      definition:
        "Ensayo serológico que mide la fuerza de unión antígeno-anticuerpo: una avidez alta excluye infección materna adquirida en los ~4 meses previos (útil en el 1.er trimestre para descartar riesgo de transmisión congénita reciente).",
      ref: "Refs. [2][4] · Técnicas Dx (09)"
    },
    gsa_65: {
      term: "Coproantígeno GSA-65 (Giardia duodenalis)",
      definition:
        "Glucoproteína de 65 kDa excretada específicamente por trofozoítos y quistes de Giardia duodenalis; su detección por ELISA en heces frescas/congeladas supera al CPS cuando la eliminación quística es intermitente.",
      ref: "Refs. [1][2][4] · Técnicas Dx (09)"
    },
    baermann_harada: {
      term: "Baermann vs. Harada-Mori (larvas en heces)",
      definition:
        "Baermann recupera larvas rabditiformes L1 vivas (Strongyloides) en 1–4 h por hidrotropismo/termotropismo en agua tibia (37–45 °C; no refrigerar heces). Harada-Mori incuba huevos 5–10 días hasta larvas filariformes L3 infectantes para distinguir especies.",
      ref: "Refs. [1][3][4] · Técnicas Dx (Síntesis)"
    }
  };

  /* ========================================================================
     SECCIONES DE 02 TEORÍA (17 SECCIONES · 19 ESPECIES)
     Protozoarios 01–11 cargados desde js/protozoarios_data.js
     Helmintos 12–17 cargados desde js/helmintos_data.js
     03 Laboratorio (17 secciones · 19 especies) desde js/laboratorio_data.js
     ======================================================================== */
  const PROTOZOARIOS = window.PARASITO_PROTOZOARIOS || [];
  const HELMINTOS = window.PARASITO_HELMINTOS || {};
  const NEMATODOS = HELMINTOS.nematodos || [];
  const CESTODOS = HELMINTOS.cestodos || [];
  const TREMATODOS = HELMINTOS.trematodos || [];
  const LABORATORIO = window.PARASITO_LABORATORIO || [];

  /* 9 temas + 2 síntesis de Técnicas de Laboratorio cargados desde js/tecnicas_data.js */
  const TECNICAS_SRC = window.PARASITO_TECNICAS || {};
  const TECNICAS = [...(TECNICAS_SRC.temas || []), ...(TECNICAS_SRC.sintesis || [])];

  /* Datos estructurados de 01 Generalidades (Diapositivas 02 y 03) */
  const GENERALIDADES = {
    biologia: {
      topCards: [
        {
          kicker: "DEFINICIÓN CELULAR",
          accent: "emerald",
          title: "¿Qué es un protozoario?",
          html:
            "Organismos <strong>eucariontes unicelulares</strong> (Reino <em>Protoctista</em>), carentes de pared celular, pleomórficos y con tamaños promedio de <strong>10–50 μm</strong>."
        },
        {
          kicker: "METABOLISMO Y BIOENERGÉTICA",
          accent: "cobalt",
          title: "Metabolismo e Hidrogenosoma",
          html:
            "<strong>Quimioorganoheterótrofos</strong> (transporte de membrana o fagocitosis; aerobios, anaerobios o microaerófilos). Anaerobios sin mitocondrias poseen <button type=\"button\" class=\"term-link\" data-term=\"hidrogenosoma\">hidrogenosoma</button>: generan ATP e <strong>H₂</strong> sin ciclo de Krebs (ej. <em>T. vaginalis</em>)."
        },
        {
          kicker: "PRINCIPIO DIFERENCIAL CLAVE",
          accent: "carmine",
          title: "Regla Helmintos vs. Protozoarios",
          html:
            "Los helmintos son animales pluricelulares (metazoarios) y <strong>NO se enquistan</strong> (exclusivo de protozoarios). Sus formas de resistencia, dispersión y diagnóstico son <strong>huevos y estadios larvarios</strong> (o metacestodos)."
        }
      ],
      conceptos: [
        {
          label: "Parásito (dependencia y sitio)",
          html:
            "Vive a expensas del hospedero y le causa daño. <strong>Obligado</strong> (requiere huésped para sobrevivir) vs. <strong>facultativo</strong> (vida libre que parasita en condiciones ideales: <em>Naegleria</em>, <em>Acanthamoeba</em>). Por localización: <strong>ectoparásito</strong> (superficie) o <strong>endoparásito</strong> (órganos, tejidos o cavidades)."
        },
        {
          label: "Relaciones simbióticas",
          html:
            "<strong>Mutualismo</strong> (beneficio mutuo), <strong>comensalismo</strong> (uno se beneficia sin dañar al hospedero, ej. <em>Entamoeba coli</em>) y <strong>parasitismo</strong> (dependencia metabólica con daño tisular o fisiológico)."
        },
        {
          label: "Hospedero y especificidad",
          html:
            "Alberga al parásito en superficie o interior: <button type=\"button\" class=\"term-link\" data-term=\"eurixeno\">eurixeno</button> (amplio rango de especies, ej. <em>Toxoplasma gondii</em>) vs. <button type=\"button\" class=\"term-link\" data-term=\"estenoxeno\">estenoxeno</button> (específico de una o muy pocas especies, ej. <em>Enterobius vermicularis</em>)."
        },
        {
          label: "Ciclo biológico",
          html:
            "<button type=\"button\" class=\"term-link\" data-term=\"monoxeno\">Monoxeno</button> (directo, en 1 solo hospedero) vs. <button type=\"button\" class=\"term-link\" data-term=\"polixeno\">polixeno</button> o heteroxeno (indirecto, ≥2 hospederos: <button type=\"button\" class=\"term-link\" data-term=\"hospedero_definitivo\">definitivo</button> [adulto/sexual] e <button type=\"button\" class=\"term-link\" data-term=\"hospedero_intermediario\">intermediario</button> [larva/asexual])."
        },
        {
          label: "Vector vs. Fómite",
          html:
            "<strong>Vector:</strong> organismo vivo (generalmente artrópodo) que transmite el agente (<em>biológico</em> si se desarrolla/multiplica en él; <em>mecánico</em> si solo lo transporta). <button type=\"button\" class=\"term-link\" data-term=\"fomite\">Fómite</button>: objeto inanimado contaminado (ropa, peines, suelo, utensilios)."
        }
      ],
      fases: [
        {
          tag: "FASE VEGETATIVA",
          accent: "emerald",
          title: "<button type=\"button\" class=\"term-link\" data-term=\"trofozoito\">Trofozoíto</button>",
          text: "Forma activa y móvil que se alimenta, se reproduce y causa daño tisular directo en el hospedero."
        },
        {
          tag: "FASE DE RESISTENCIA",
          accent: "cobalt",
          title: "<button type=\"button\" class=\"term-link\" data-term=\"quiste\">Quiste u ooquiste</button>",
          text: "Estructura metabólicamente inactiva que resiste el ambiente externo; suele ser la fase infectante por vía oral."
        }
      ],
      reproduccion: [
        {
          name: "Fisión binaria (asexual)",
          badge: "2 HIJAS",
          html:
            "Duplicación del núcleo (y cinetoplasto si existe) + división del citoplasma: <strong>longitudinal</strong> en flagelados, <strong>transversal</strong> en ciliados e <strong>irregular</strong> en amebas."
        },
        {
          name: "<button type=\"button\" class=\"term-link\" data-term=\"esquizogonia\">Esquizogonia / merogonia</button> (asexual)",
          badge: "MÚLTIPLE",
          html:
            "División nuclear múltiple previa a la segmentación citoplasmática, liberando numerosos <strong>merozoítos</strong> simultáneamente desde un esquizonte (<em>Plasmodium</em>)."
        },
        {
          name: "<button type=\"button\" class=\"term-link\" data-term=\"endodiogenia\">Endodiogenia</button> (asexual)",
          badge: "GEMACIÓN INTERNA",
          html:
            "Se forman <strong>2 células hijas idénticas dentro de la célula madre</strong>, consumiéndola al emerger (característica de <em>Toxoplasma gondii</em>)."
        },
        {
          name: "Reproducción sexual",
          badge: "GENÉTICA",
          html:
            "<button type=\"button\" class=\"term-link\" data-term=\"singamia\">Singamia</button> (fusión de gametos → cigoto en el vector de <em>Plasmodium</em>) y <button type=\"button\" class=\"term-link\" data-term=\"conjugacion\">conjugación</button> (intercambio micronuclear temporal en ciliados como <em>Balantioides coli</em>)."
        }
      ]
    },
    taxonomia: {
      protozoarios: [
        {
          group: "Sarcodina",
          sub: "Rizópodos / Amebas",
          locomotion: "<strong>Pseudópodos</strong> (proyecciones dinámicas del citoplasma y membrana)",
          feature: "Pleomórficos sin forma fija; locomoción y fagocitosis. Alternan entre trofozoíto y quiste (2 fases).",
          agents: [
            { label: "E. histolytica (01)", target: "teoria-p01" },
            { label: "Amebas vida libre (10)", target: "teoria-p10" }
          ]
        },
        {
          group: "Mastigophora",
          sub: "Flagelados",
          locomotion:
            "<strong>Flagelos</strong> (<button type=\"button\" class=\"term-link\" data-term=\"undulipodio\">undulipodio</button> con membrana plasmática) y membrana ondulante",
          feature: "Número variable de flagelos; desplazamiento helicoidal/ondulatorio; fisión binaria longitudinal.",
          agents: [
            { label: "G. duodenalis (02)", target: "teoria-p02" },
            { label: "T. cruzi (06)", target: "teoria-p06" },
            { label: "L. mexicana (07)", target: "teoria-p07" },
            { label: "T. vaginalis (09)", target: "teoria-p09" }
          ]
        },
        {
          group: "Ciliophora",
          sub: "Ciliados",
          locomotion:
            "<strong>Cilios</strong> (<button type=\"button\" class=\"term-link\" data-term=\"undulipodio\">undulipodios</button> cortos de 12–14 μm, microtúbulos, numerosos)",
          feature: "Macronúcleo (vegetativo) y micronúcleo (reproducción); corrientes hacia el citostoma. Único ciliado patógeno humano.",
          agents: [{ label: "Balantioides coli (04)", target: "teoria-p04" }]
        },
        {
          group: "Sporozoa",
          sub: "Apicomplexa",
          locomotion: "<strong>Sin organelos externos</strong> (movilidad por deslizamiento del citoesqueleto)",
          feature: "Intracelulares obligados con complejo apical de invasión; ciclos con esquizogonia y reproducción sexual.",
          agents: [
            { label: "Cryptosporidium spp. (03)", target: "teoria-p03" },
            { label: "T. gondii (08)", target: "teoria-p08" },
            { label: "P. vivax (11)", target: "teoria-p11" }
          ]
        }
      ],
      stramenopilesNote: {
        title: "Nota taxonómica · Stramenopiles (Reino Chromista)",
        text: "<em>Blastocystis</em> sp. pertenece actualmente al grupo <strong>Stramenopiles</strong> (Reino <em>Chromista</em>), pero clínicamente se estudia junto a los protozoarios intestinales por su transmisión fecal-oral y diagnóstico coproparasitoscópico.",
        agent: { label: "Ir a Blastocystis sp. (05) →", target: "teoria-p05" }
      },
      helmintos: [
        {
          group: "Nematoda",
          sub: "Nematodos",
          tagClass: "group-tag--nematodos",
          morphology: "Gusanos <strong>cilíndricos</strong>, alargados, no segmentados, cutícula resistente; sección redonda y simetría bilateral.",
          physiology:
            "<strong>Tubo digestivo completo</strong> (boca, esófago, intestino y ano). <strong>Dioicos</strong> con dimorfismo sexual marcado (macho menor con extremo curvo o espículas copulatrices).",
          agents: [
            { label: "Ascaris lumbricoides", target: "teoria-n01" },
            { label: "Enterobius vermicularis", target: "teoria-n02" }
          ]
        },
        {
          group: "Platyhelminthes",
          sub: "Clase Cestoda",
          tagClass: "group-tag--cestodos",
          morphology:
            "Gusanos <strong>planos acintados y segmentados</strong>: escólex (ventosas/ganchos), cuello germinativo y estróbilo (proglótidos inmaduros, maduros y grávidos).",
          physiology:
            "<strong>Carecen de tubo digestivo</strong> (absorben nutrientes por su tegumento). <strong>Hermafroditas</strong> (cada proglótido maduro posee ambos sexos).",
          agents: [
            { label: "Taenia solium (adulto)", target: "teoria-c01" },
            { label: "Cysticercus cellulosae (metacestodo)", target: "teoria-c02" }
          ]
        },
        {
          group: "Platyhelminthes",
          sub: "Clase Trematoda",
          tagClass: "group-tag--trematodos",
          morphology:
            "Gusanos <strong>planos foliáceos</strong> (en hoja), no segmentados, con ventosa oral y ventosa ventral (acetábulo) para fijación.",
          physiology:
            "<strong>Tubo digestivo incompleto</strong> (2 ciegos sin ano). Generalmente <strong>hermafroditas</strong> (excepto <em>Schistosoma</em>). Huevos operculados; agua dulce y caracoles como 1.er huésped intermediario.",
          agents: [
            { label: "Fasciola hepatica", target: "teoria-t01" },
            { label: "Paragonimus mexicanus", target: "teoria-t02" }
          ]
        }
      ]
    }
  };

  /* Mazo maestro de diapositivas en orden secuencial (33 diapositivas) */
  const SLIDES = [
    {
      id: "portada",
      section: "portada",
      code: "00",
      title: "Portada",
      shortTitle: "Portada",
      accent: "emerald",
      populated: true
    },
    {
      id: "generalidades-biologia",
      section: "generalidades",
      subview: "biologia",
      code: "01.1",
      title: "01 Generalidades · Conceptos y Biología",
      shortTitle: "01 Generalidades · Biología",
      accent: "emerald",
      populated: true
    },
    {
      id: "generalidades-taxonomia",
      section: "generalidades",
      subview: "taxonomia",
      code: "01.2",
      title: "01 Generalidades · Clasificación Taxonómica",
      shortTitle: "01 Generalidades · Taxonomía",
      accent: "emerald",
      populated: true
    },
    ...PROTOZOARIOS,
    ...NEMATODOS,
    ...CESTODOS,
    ...TREMATODOS,
    ...LABORATORIO,
    ...TECNICAS,
    {
      id: "simulador",
      section: "simulador",
      code: "05",
      title: "05 Simulador de Examen (29 casos · 116 reactivos)",
      shortTitle: "05 Simulador",
      accent: "emerald",
      populated: true,
      summary:
        "Banco visual a ciegas con micrografías reales de CDC DPDx: Bloque 1 (17 agentes × 4 preguntas = 68 reactivos) y Bloque 2 (12 técnicas de laboratorio y estadios en CPS × 4 preguntas = 48 reactivos) en Modo Estudio y Modo Examen."
    }
  ];

  /* Mapa de tratamientos verificados desde 03 Laboratorio por teoríaSlideId */
  const LAB_TREATMENT_MAP = {};
  LABORATORIO.forEach((lab) => {
    if (lab.teoriaSlideId && lab.masterTreatment) {
      LAB_TREATMENT_MAP[lab.teoriaSlideId] = lab.masterTreatment;
    }
  });

  /* Dianas moleculares verificadas [1]–[3] para las 19 especies en Tabla Maestra */
  const MOLECULAR_TARGETS = {
    "teoria-p01": "Reducción nitro vía ferredoxinas/PFOR (daño ADN) + subunidad 30S (paromomicina luminal)",
    "teoria-p02": "Reducción nitro vía ferredoxinas/PFOR (fragmentación ADN); nitazoxanida inhibe PFOR",
    "teoria-p03": "Inhibición de piruvato:ferredoxina oxidorreductasa (PFOR) + reconstitución inmune TARV en VIH",
    "teoria-p04": "Subunidad ribosómica 30S (tetraciclina bloquea síntesis proteica); alternativa nitroimidazol",
    "teoria-p05": "Reducción nitro en anaerobios (metronidazol) o inhibición de folatos (TMP-SMX) solo si sintomático",
    "teoria-p06": "Activación por nitrorreductasa parasitaria tipo I (NTR) → metabolitos electrofílicos/ROS sobre ADN",
    "teoria-p07": "Inhibición de glucólisis, β-oxidación y tripanotión reductasa (Sb³⁺); ergosterol (anfotericina B)",
    "teoria-p08": "Bloqueo secuencial de folatos: DHFR (pirimetamina) + DHPS (sulfadiazina) + rescate con leucovorina",
    "teoria-p09": "Activación en hidrogenosomas vía PFOR/ferredoxinas → radicales libres que fragmentan ADN",
    "teoria-p10-naegleria": "Unión a esteroles de membrana con formación de poros (anfotericina B) + miltefosina + azoles/rifampicina",
    "teoria-p10-acanthamoeba": "Disrupción de membrana plasmática (clorhexidina/PHMB en queratitis; miltefosina + pentamidina/azoles en EAG)",
    "teoria-p10-balamuthia": "Inhibición de síntesis lipídica/membrana y división celular (miltefosina + flucitosina + fluconazol + pentamidina)",
    "teoria-p11": "Inhibe polimerización de hemo a hemozoína (cloroquina) + estrés oxidativo sobre hipnozoítos (primaquina; tamizaje G6PD)",
    "teoria-n01": "Unión a β-tubulina helmíntica (inhibe polimerización de microtúbulos y agota glucógeno)",
    "teoria-n02": "Unión a β-tubulina (benzimidazoles) o bloqueo neuromuscular despolarizante (pirantel); repetir a 2 sem",
    "teoria-c01": "Entrada masiva de Ca²⁺, parálisis espástica y vacuolización tegumentaria (praziquantel); fosforilación oxidativa (niclosamida)",
    "teoria-c02": "Inhibición de β-tubulina (albendazol ± praziquantel) + corticosteroides antiinflamatorios para edema perilesional",
    "teoria-t01": "Desorganización microtubular y bloqueo de adenilato ciclasa tegumentaria (triclabendazol; praziquantel ineficaz)",
    "teoria-t02": "Incremento de permeabilidad a Ca²⁺ con parálisis espástica y daño tegumentario (praziquantel)"
  };

  /* Filas de Tabla Maestra (19 especies individuales con datos verificados completos) */
  const MASTER_TABLE_ROWS = [];
  [...PROTOZOARIOS, ...NEMATODOS, ...CESTODOS, ...TREMATODOS].forEach((s) => {
    const baseCode = s.orderLabel ? s.orderLabel.split(" ")[0] : s.code;
    if (s.isMultiSpecies && Array.isArray(s.speciesList)) {
      const avlRows = [
        {
          suffix: "a",
          key: "naegleria",
          species: "Naegleria fowleri (AVL)",
          infectiveStage: "Trofozoíto ameboide (entrada nasal en agua dulce tibia)",
          diagnosticStage: "Trofozoíto ameboide en LCR fresco (sin quistes en tejido)",
          goldStandard: "LCR fresco inmediato (sin refrigerar/sin Gram) + Giemsa + PCR",
          treatment: "Anfotericina B + miltefosina + fluconazol + rifampicina + azitromicina"
        },
        {
          suffix: "b",
          key: "acanthamoeba",
          species: "Acanthamoeba spp. (AVL)",
          infectiveStage: "Trofozoíto y quiste (córnea por lentes de contacto, piel, vía aérea)",
          diagnosticStage: "Trofozoíto con acantópodos y quiste de doble pared poligonal",
          goldStandard: "Raspado corneal/biopsia en fresco, Calcofluor White, cultivo agar+E. coli y PCR",
          treatment: "Queratitis: clorhexidina/PHMB tópica · EAG: miltefosina + pentamidina + azol"
        },
        {
          suffix: "c",
          key: "balamuthia",
          species: "Balamuthia mandrillaris (AVL)",
          infectiveStage: "Trofozoíto y quiste (suelo/polvo vía respiratoria o heridas cutáneas)",
          diagnosticStage: "Trofozoíto pleomórfico y quiste de pared triple en biopsia",
          goldStandard: "Biopsia cerebral/cutánea (H&E, IFI/IHQ) + PCR multiplex CDC",
          treatment: "Terapia combinada: miltefosina + flucitosina + fluconazol + pentamidina + azitromicina"
        }
      ];
      avlRows.forEach((avl) => {
        MASTER_TABLE_ROWS.push({
          slideId: s.id,
          avlKey: avl.key,
          code: `${baseCode}${avl.suffix}`,
          group: s.group,
          groupLabel: s.groupLabel,
          species: avl.species,
          infectiveStage: avl.infectiveStage,
          diagnosticStage: avl.diagnosticStage,
          goldStandard: avl.goldStandard,
          treatment: avl.treatment,
          molecularTarget: MOLECULAR_TARGETS[`teoria-p10-${avl.key}`] || "—"
        });
      });
      return;
    }

    MASTER_TABLE_ROWS.push({
      slideId: s.id,
      code: baseCode,
      group: s.group,
      groupLabel: s.groupLabel,
      species: s.title,
      infectiveStage: s.masterRow ? s.masterRow.infectiveStage : "—",
      diagnosticStage: s.masterRow ? s.masterRow.diagnosticStage : "—",
      goldStandard: s.masterRow ? s.masterRow.goldStandard : "—",
      treatment: LAB_TREATMENT_MAP[s.id] || (s.masterRow ? s.masterRow.treatment : "—"),
      molecularTarget: MOLECULAR_TARGETS[s.id] || "—"
    });
  });

  /* Mapeo de pestaña superior -> diapositiva de entrada */
  const SECTION_ENTRY = {
    portada: "portada",
    generalidades: "generalidades-biologia",
    teoria: "teoria-p01",
    laboratorio: LABORATORIO[0] ? LABORATORIO[0].id : "lab-01",
    tecnicas: "tecnicas-dx01",
    simulador: "simulador"
  };

  return {
    COVER,
    GLOSSARY,
    REFERENCES,
    GENERALIDADES,
    SLIDES,
    MASTER_TABLE_ROWS,
    SECTION_ENTRY,
    GROUPS: {
      protozoarios: PROTOZOARIOS,
      nematodos: NEMATODOS,
      cestodos: CESTODOS,
      trematodos: TREMATODOS,
      laboratorio: LABORATORIO,
      tecnicasTemas: TECNICAS.filter((t) => t.subgroup === "temas"),
      tecnicasSintesis: TECNICAS.filter((t) => t.subgroup === "sintesis")
    }
  };
})();
