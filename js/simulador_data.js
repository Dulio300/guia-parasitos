/* ==========================================================================
   BANCO DE INTEGRACIÓN VISUAL A CIEGAS — 05 SIMULADOR DE EXAMEN
   Bloque 1: Identificación Morfológica de Agentes (17 casos × 4 preg = 68)
   Bloque 2: Técnicas de Laboratorio, Tinciones y Estadios CPS (12 casos × 4 preg = 48)
   Total: 29 casos reales (116 reactivos) · 100 % micrografías reales en assets/
   Fuentes exclusivas: [1] Romero Cabello (2018), [2] Murray et al. (2017),
   [3] Becerril Flores (2019), [4] CDC DPDx (2024).
   ========================================================================== */

window.PARASITO_SIMULADOR = (function () {
  const CASES = [
    /* ======================================================================
       BLOQUE 1 — IDENTIFICACIÓN MORFOLÓGICA DE AGENTES (17 CASOS × 4 = 68)
       ====================================================================== */
    {
      id: "sim-a01",
      code: "AG-01",
      bank: "agentes",
      bankLabel: "Bloque 1 · Agentes",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/eh_trof_hema.png",
      blindHint: "Micrografía en tinción tricrómica (100×) de heces disentéricas con moco y sangre recién emitidas (<30 min).",
      revealSpecies: "Entamoeba histolytica",
      revealStage: "Trofozoíto invasivo hematófago (15–40 µm) · Sarcodina",
      revealMethod: "Tinción Tricrómica de Wheatley sobre muestra fijada en PVA · CDC DPDx [4]",
      targetSlideId: "teoria-p01",
      questions: [
        {
          axis: "1 · Identificación Morfológica y Taxonómica",
          prompt: "¿Qué agente etiológico, estadio y grupo taxonómico corresponden a esta micrografía?",
          options: [
            "Trofozoíto hematófago de Entamoeba histolytica (Protozoario · Sarcodina)",
            "Trofozoíto de Entamoeba coli con vacuolas bacterianas (Protozoario · Sarcodina)",
            "Trofozoíto de Balantioides coli con macronúcleo (Protozoario · Ciliophora)",
            "Forma vacuolar de Blastocystis sp. (Stramenopiles)"
          ],
          correct: 0,
          explanation: "Se observa un trofozoíto ameboide con eritrocitos fagocitados intracitoplasmáticos (eritrofagocitosis) y núcleo con cariosoma central puntiforme, rasgo diagnóstico de <em>Entamoeba histolytica</em> (Sarcodina).",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Patogenia y Mecanismo Molecular",
          prompt: "¿Cuál es la secuencia molecular responsable de la citólisis de enterocitos y la úlcera colónica en 'botón de camisa'?",
          options: [
            "Adhesión mediante disco suctorio ventral y recambio antigénico de proteínas VSP",
            "Adhesión por lectina Gal/GalNAc, formación de poros por amebaporos A/B/C y cisteína-proteasas",
            "Secreción de metaloproteasa gp63 para fagocitosis silenciosa en macrófagos",
            "Bloqueo de reticulocitos vía antígeno Duffy y liberación de hemozoína"
          ],
          correct: 1,
          explanation: "<em>E. histolytica</em> se adhiere a la mucina MUC2 mediante la lectina Gal/GalNAc, inserta amebaporos A, B y C que lisan células por entrada de Ca²⁺ y degrada matriz extracelular con cisteína-proteasas.",
          cites: ["1", "2", "3"]
        },
        {
          axis: "3 · Diagnóstico de Laboratorio y Diferencial Crítico",
          prompt: "Si en otra muestra solo se observaran quistes tetranucleados de 12–15 µm sin trofozoítos hematófagos, ¿cuál es la conducta diagnóstica correcta?",
          options: [
            "Confirmar E. histolytica de forma definitiva únicamente por los 4 núcleos",
            "Realizar flotación de Faust con ZnSO₄ para diferenciarla de E. dispar al microscopio",
            "Informar complejo E. histolytica/E. dispar y confirmar con ELISA Gal/GalNAc o PCR",
            "Refrigerar la muestra 24 h para inducir eritrofagocitosis in vitro"
          ],
          correct: 2,
          explanation: "<em>E. histolytica</em>, <em>E. dispar</em> y <em>E. moshkovskii</em> tienen quistes morfológicamente idénticos; sin eritrofagocitosis visible, se requiere ELISA de coproantígeno (lectina Gal/GalNAc) o PCR.",
          cites: ["1", "2", "4"]
        },
        {
          axis: "4 · Tratamiento de Elección y Diana Molecular",
          prompt: "¿Cuál es el esquema terapéutico de elección para amebiasis intestinal invasiva y su diana molecular principal?",
          options: [
            "Albendazol en dosis única (inhibición de β-tubulina) sin fármaco luminal",
            "Praziquantel por 3 días (entrada masiva de Ca²⁺ y parálisis tegumentaria)",
            "Cloroquina + primaquina previa determinación de G6PD",
            "Metronidazol (radicales libres vía ferredoxinas/PFOR que fragmentan ADN) seguido de amebicida luminal (paromomicina/yodoquinol)"
          ],
          correct: 3,
          explanation: "El metronidazol (o tinidazol) erradica trofozoítos tisulares al activarse por ferredoxinas anaerobias y dañar el ADN; es obligatorio completar con un amebicida luminal (paromomicina 30S o yodoquinol) para eliminar quistes.",
          cites: ["1", "2", "3"]
        }
      ]
    },
    {
      id: "sim-a02",
      code: "AG-02",
      bank: "agentes",
      bankLabel: "Bloque 1 · Agentes",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/gd_trof_tricromica.png",
      blindHint: "Paciente viajero con diarrea acuosa fétida, esteatorrea y distensión abdominal; aspirado duodenal/heces en tricrómica (100×).",
      revealSpecies: "Giardia duodenalis",
      revealStage: "Trofozoíto piriforme binucleado (10–20 × 5–15 µm) · Mastigophora",
      revealMethod: "Tinción Tricrómica de Wheatley · CDC DPDx [4]",
      targetSlideId: "teoria-p02",
      questions: [
        {
          axis: "1 · Identificación Morfológica y Taxonómica",
          prompt: "¿Qué parásito y estadio con simetría bilateral ('cara sonriente') muestra esta imagen?",
          options: [
            "Trofozoíto de Trichomonas vaginalis (Mastigophora)",
            "Trofozoíto piriforme binucleado de Giardia duodenalis (Mastigophora)",
            "Promastigote de Leishmania mexicana (Mastigophora)",
            "Taquizoíto de Toxoplasma gondii (Apicomplexa)"
          ],
          correct: 1,
          explanation: "El trofozoíto de <em>Giardia duodenalis</em> (Mastigophora) es piriforme, con simetría bilateral, 2 núcleos con cariosomas centrales, disco suctorio ventral, cuerpos medianos en garra y 4 pares de flagelos.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Patogenia y Mecanismo Molecular",
          prompt: "¿Por qué provoca síndrome de malabsorción y esteatorrea sin invasión tisular profunda ni disentería?",
          options: [
            "Produce amebaporos que perforan el colon y generan úlceras sangrantes",
            "Se fija al borde en cepillo duodenal con su disco suctorio ventral, acorta microvellosidades y evade IgA mediante proteínas VSP",
            "Invade hepatocitos y bloquea la secreción de bilis por obstrucción mecánica",
            "Destruye eritrocitos duodenales mediante cisteína-proteasas hemolíticas"
          ],
          correct: 1,
          explanation: "<em>G. duodenalis</em> se adhiere firmemente al epitelio duodenal con su disco suctorio (tubulina/giardinas), induce atrofia vellositaria y déficit de disacaridasas, y evade la IgA secretora variando sus VSP.",
          cites: ["1", "2", "3"]
        },
        {
          axis: "3 · Diagnóstico de Laboratorio y Diferencial Crítico",
          prompt: "¿Cuál es la estrategia diagnóstica óptima cuando un primer CPS resulta negativo ante alta sospecha clínica?",
          options: [
            "Descartar giardiasis de inmediato porque los quistes se excretan continuamente",
            "Solicitar tinción de Ziehl-Neelsen modificado en esputo",
            "Realizar CPS seriado de 3 días alternos (Faust/Ritchie) o ELISA de coproantígeno GSA-65 en heces frescas",
            "Solicitar prueba de cinta adhesiva perianal de Graham"
          ],
          correct: 2,
          explanation: "La excreción quística de <em>Giardia</em> es intermitente; se indica serie de 3 muestras en días alternos con flotación de Faust o ELISA de coproantígeno específico <strong>GSA-65</strong> (65 kDa) en heces sin formol.",
          cites: ["1", "2", "4"]
        },
        {
          axis: "4 · Tratamiento de Elección y Diana Molecular",
          prompt: "¿Qué fármacos constituyen la primera línea y cuál es una alternativa segura en embarazo temprano (1.er trimestre)?",
          options: [
            "Metronidazol o tinidazol (activación por PFOR/ferredoxinas); paromomicina como alternativa no absorbible en 1.er trimestre",
            "Triclabendazol dosis única (desorganización microtubular)",
            "Pirimetamina + sulfadiazina + ácido folínico",
            "Benznidazol durante 60 días"
          ],
          correct: 0,
          explanation: "Metronidazol o tinidazol (o nitazoxanida inhibiendo PFOR) son de elección; la paromomicina (aminoglucósido luminal no absorbible) se prefiere si se requiere tratamiento durante el primer trimestre del embarazo.",
          cites: ["1", "2", "3"]
        }
      ]
    },
    {
      id: "sim-a03",
      code: "AG-03",
      bank: "agentes",
      bankLabel: "Bloque 1 · Agentes",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/cr_ooquiste_zn.png",
      blindHint: "Paciente con VIH (CD4 <100/µL) y diarrea acuosa voluminosa sin sangre de 3 semanas; sedimento fecal teñido (100×).",
      revealSpecies: "Cryptosporidium spp.",
      revealStage: "Ooquistes maduros esféricos (4.2–5.4 µm) · Apicomplexa",
      revealMethod: "Tinción de Ziehl-Neelsen modificado (ácido-alcohol resistente) · CDC DPDx [4]",
      targetSlideId: "teoria-p03",
      questions: [
        {
          axis: "1 · Identificación Morfológica y Taxonómica",
          prompt: "¿Qué agente etiológico y estadio aparecen teñidos de rojo-magenta con diámetro de 4.2–5.4 µm?",
          options: [
            "Ooquistes de Cyclospora cayetanensis (8–10 µm · Apicomplexa)",
            "Ooquistes de Cystoisospora belli (25–30 µm · Apicomplexa)",
            "Ooquistes maduros de Cryptosporidium spp. (4.2–5.4 µm · Apicomplexa)",
            "Quistes de Entamoeba histolytica (12–15 µm · Sarcodina)"
          ],
          correct: 2,
          explanation: "<em>Cryptosporidium</em> spp. (Apicomplexa) presenta ooquistes esféricos pequeños de 4.2–5.4 µm con 4 esporozoítos desnudos (sin esporoquistes), ya esporulados e inmediatamente infectantes al excretarse.",
          cites: ["1", "2", "4"]
        },
        {
          axis: "2 · Patogenia y Mecanismo Molecular",
          prompt: "¿Cuál es la localización celular distintiva de este parásito y cómo explica la cronicidad en inmunocomprometidos?",
          options: [
            "Nicho intracelular extracitoplasmático (bajo la membrana apical con organelo alimentador) y ooquistes de pared delgada que causan autoinfección interna",
            "Invasión libre de cardiomiocitos formando pseudoquistes de amastigotes",
            "Migración cardiopulmonar obligada (Ciclo de Loos) con neumonitis eosinofílica",
            "Enquistamiento latente en encéfalo como bradizoítos PAS-positivos"
          ],
          correct: 0,
          explanation: "<em>Cryptosporidium</em> reside en una vacuola parasitófora intracelular pero extracitoplasmática unida al enterocito por un <strong>organelo alimentador</strong>; ~20 % de ooquistes son de pared delgada y reciclan autoinfección.",
          cites: ["1", "2", "3"]
        },
        {
          axis: "3 · Diagnóstico de Laboratorio y Diferencial Crítico",
          prompt: "¿Qué fundamento químico explica la tinción observada y cómo se distingue de Cyclospora cayetanensis?",
          options: [
            "Ácidos micólicos de pared; Cryptosporidium mide 10 µm y autofluoresce en UV",
            "Pared rica en lípidos/compuestos céreos (NO ácidos micólicos); Cryptosporidium mide 4.2–5.4 µm y NO autofluoresce en UV",
            "Cromótropo 2R en PVA; Cryptosporidium se tiñe verde-azul con cariosoma central",
            "Aclaramiento por glicerina en Kato-Katz; ambos se diagnostican en frotis grueso"
          ],
          correct: 1,
          explanation: "La ácido-alcohol resistencia coccidia depende de una pared rica en lípidos y ceras (no ácidos micólicos). A diferencia de <em>Cyclospora</em> (8–10 µm, autofluorescente azul/verde en UV), <em>Cryptosporidium</em> mide 4.2–5.4 µm y no autofluoresce.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "4 · Tratamiento de Elección y Diana Molecular",
          prompt: "¿Cuál es el manejo terapéutico de elección en inmunocompetentes y la medida más decisiva en pacientes con VIH/SIDA?",
          options: [
            "Metronidazol 750 mg cada 8 h por 10 días en todos los casos",
            "Nitazoxanida (inhibe la enzima PFOR) en inmunocompetentes; en VIH/SIDA la reconstitución inmune con TARV es esencial",
            "Praziquantel en dosis única de 25 mg/kg",
            "Mebendazol 100 mg cada 12 h por 3 días"
          ],
          correct: 1,
          explanation: "La nitazoxanida (inhibidor de piruvato:ferredoxina oxidorreductasa, PFOR) acorta la diarrea en inmunocompetentes; en VIH con CD4 bajos la eficacia farmacológica es limitada y el pilar curativo es el TARV.",
          cites: ["1", "2", "3"]
        }
      ]
    },
    {
      id: "sim-a04",
      code: "AG-04",
      bank: "agentes",
      bankLabel: "Bloque 1 · Agentes",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/bc_trof.png",
      blindHint: "Trabajador de granja porcina con colitis disentérica; montaje directo con Lugol observado a 10× y 40×.",
      revealSpecies: "Balantioides coli",
      revealStage: "Trofozoíto ciliado (50–100 × 40–70 µm) · Ciliophora",
      revealMethod: "Examen directo con Lugol · CDC DPDx [4]",
      targetSlideId: "teoria-p04",
      questions: [
        {
          axis: "1 · Identificación Morfológica y Taxonómica",
          prompt: "¿Qué protozoario —el más grande y único ciliado patógeno del ser humano— se observa en la micrografía?",
          options: [
            "Balantioides coli (trofozoíto · Ciliophora)",
            "Entamoeba histolytica (trofozoíto tisular · Sarcodina)",
            "Naegleria fowleri (forma flagelada · Sarcodina)",
            "Fasciola hepatica (miracidio ciliado · Trematoda)"
          ],
          correct: 0,
          explanation: "<em>Balantioides coli</em> (antes <em>Balantidium coli</em>) es el único ciliado patógeno humano (Ciliophora); su trofozoíto mide 50–100 µm, está cubierto de cilios, posee citostoma anterior y un gran macronúcleo arriñonado.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Patogenia y Mecanismo Molecular",
          prompt: "¿Qué enzima y mecanismo producen las úlceras colónicas profundas de bordes redondeados en esta parasitosis?",
          options: [
            "Secreción de hialuronidasa junto con acción mecánica rotatoria de sus cilios",
            "Inhibición de la polimerización de β-tubulina del enterocito",
            "Formación de complejo apical con roptrias y micronemas intracelulares",
            "Obstrucción de la vía biliar principal con hiperplasia ductal"
          ],
          correct: 0,
          explanation: "El trofozoíto secreta <strong>hialuronidasa</strong> que degrada el ácido hialurónico de la mucosa colónica, facilitando la penetración mecánica gracias a su potente motilidad rotatoria ciliar (reservorio principal: cerdo).",
          cites: ["1", "2", "3"]
        },
        {
          axis: "3 · Diagnóstico de Laboratorio y Diferencial Crítico",
          prompt: "¿Por qué su quiste (40–60 µm) puede generar un error clásico en el laboratorio coproparasitoscópico?",
          options: [
            "Porque mide menos de 5 µm y se confunde con Cryptosporidium",
            "Porque por su gran tamaño y pared gruesa puede confundirse con un huevo de helminto si no se identifica el macronúcleo arriñonado",
            "Porque se disuelve inmediatamente al entrar en contacto con formol al 10 %",
            "Porque solo se diagnostica mediante cinta adhesiva perianal de Graham"
          ],
          correct: 1,
          explanation: "El quiste esférico de <em>B. coli</em> (40–60 µm) tiene tamaño comparable al de huevos de helmintos, pero se diferencia por su pared refringente y el <strong>macronúcleo en forma de frijol</strong> visible en fresco/Lugol.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "4 · Tratamiento de Elección y Diana Molecular",
          prompt: "¿Cuál es el fármaco de primera línea en adultos no gestantes y su diana molecular?",
          options: [
            "Tetraciclina (o doxiciclina): inhibe la subunidad ribosómica 30S bloqueando la síntesis proteica; alternativa metronidazol o yodoquinol",
            "Triclabendazol en dosis única de 10 mg/kg",
            "Anfotericina B intratecal + miltefosina",
            "Albendazol 400 mg dosis única"
          ],
          correct: 0,
          explanation: "La tetraciclina (subunidad 30S ribosómica) es el tratamiento de elección en adultos; en niños menores de 8 años y embarazadas se emplea metronidazol o yodoquinol.",
          cites: ["1", "2", "3"]
        }
      ]
    },
    {
      id: "sim-a05",
      code: "AG-05",
      bank: "agentes",
      bankLabel: "Bloque 1 · Agentes",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/bl_vacuolar.png",
      blindHint: "Paciente con meteorismo y diarrea intermitente; tinción tricrómica fecal (100×) mostrando células esféricas con gran cuerpo central refringente.",
      revealSpecies: "Blastocystis sp.",
      revealStage: "Forma vacuolar (5–30 µm) con cuerpo central y núcleos periféricos · Stramenopiles",
      revealMethod: "Tinción Tricrómica de Wheatley · CDC DPDx [4]",
      targetSlideId: "teoria-p05",
      questions: [
        {
          axis: "1 · Identificación Morfológica y Taxonómica",
          prompt: "¿Qué organismo pleomórfico y qué clasificación taxonómica moderna corresponden a la imagen?",
          options: [
            "Quiste de Giardia duodenalis (Mastigophora)",
            "Forma vacuolar de Blastocystis sp. (Stramenopiles · Reino Chromista)",
            "Ooquiste de Toxoplasma gondii (Apicomplexa)",
            "Huevo decorticado de Ascaris lumbricoides (Nematoda)"
          ],
          correct: 1,
          explanation: "<em>Blastocystis</em> sp. pertenece actualmente a <strong>Stramenopiles</strong> (Reino <em>Chromista</em>). La forma vacuolar es la más frecuente en heces: un gran cuerpo central desplaza el citoplasma y los núcleos a un fino anillo periférico.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Patogenia y Mecanismo Molecular",
          prompt: "¿Qué factores se han vinculado con la patogenicidad variable de este organismo en hospederos sintomáticos?",
          options: [
            "Cisteína-proteasas que degradan IgA secretora y alteran uniones estrechas epiteliales (dependiente de subtipo genético ST y carga parasitaria)",
            "Eritrofagocitosis masiva y absceso hepático en 'pasta de anchoas'",
            "Destrucción neuronal olfatoria a través de la lámina cribosa",
            "Formación de cisticercos racemosos en las cisternas basales"
          ],
          correct: 0,
          explanation: "Su rol patógeno varía según el subtipo (ST1–ST9) y la carga (>5 formas/campo 40×); sus cisteína-proteasas escinden IgA secretora y aumentan la permeabilidad paracelular induciendo IL-8.",
          cites: ["1", "2", "3"]
        },
        {
          axis: "3 · Diagnóstico de Laboratorio y Diferencial Crítico",
          prompt: "¿Cuál es un error técnico que provoca falsos negativos o confusión morfológica al buscar este microorganismo?",
          options: [
            "Usar agua destilada en el montaje (lisa las formas vacuolares) o confundirlas con leucocitos/levaduras/quistes de amebas sin tricrómica",
            "Procesar heces formadas por sedimentación de Ritchie",
            "Examinar la preparación a 40× con Lugol",
            "Informar el número de formas por campo de 40×"
          ],
          correct: 0,
          explanation: "Las formas vacuolares son osmóticamente frágiles y se lisan en agua destilada; además deben descartarse otros patógenos entéricos antes de atribuirle causalidad clínica.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "4 · Tratamiento de Elección y Diana Molecular",
          prompt: "¿Cuándo se indica tratamiento farmacológico y qué fármacos se utilizan de primera línea?",
          options: [
            "Tratar siempre a todo portador asintomático con praziquantel",
            "Solo en pacientes sintomáticos tras descartar otras causas: metronidazol (o TMP-SMX / nitazoxanida)",
            "Solo con triclabendazol + corticosteroides sistémicos",
            "Exclusivamente con pirimetamina + sulfadiazina"
          ],
          correct: 1,
          explanation: "Los portadores asintomáticos no requieren terapia; en casos sintomáticos sin otro patógeno identificado se indica metronidazol (activado por ferredoxinas/PFOR), TMP-SMX (inhibe síntesis de folatos) o nitazoxanida.",
          cites: ["1", "2", "3"]
        }
      ]
    },
    {
      id: "sim-a06",
      code: "AG-06",
      bank: "agentes",
      bankLabel: "Bloque 1 · Agentes",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/tc_tripomastigote.png",
      blindHint: "Paciente de zona rural con fiebre y edema bipalpebral unilateral indoloro (signo de Romaña); frotis sanguíneo con Giemsa (100×).",
      revealSpecies: "Trypanosoma cruzi",
      revealStage: "Tripomastigote sanguíneo en 'C' (≈20 µm) con cinetoplasto subterminal prominente · Mastigophora",
      revealMethod: "Frotis sanguíneo delgado teñido con Giemsa · CDC DPDx [4]",
      targetSlideId: "teoria-p06",
      questions: [
        {
          axis: "1 · Identificación Morfológica y Taxonómica",
          prompt: "¿Qué parásito y estadio extracelular en forma de 'C' con gran cinetoplasto posterior se observan entre los eritrocitos?",
          options: [
            "Promastigote de Leishmania mexicana (Mastigophora)",
            "Tripomastigote sanguíneo de Trypanosoma cruzi (Mastigophora · Kinetoplastida)",
            "Trofozoíto ameboide de Plasmodium vivax (Apicomplexa)",
            "Larva filariforme de Strongyloides stercoralis (Nematoda)"
          ],
          correct: 1,
          explanation: "El tripomastigote sanguíneo de <em>Trypanosoma cruzi</em> adopta clásicamente forma de 'C' o 'S' (~20 µm), con membrana ondulante, flagelo anterior libre y un <strong>cinetoplasto subterminal muy voluminoso</strong>.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Patogenia y Mecanismo Molecular",
          prompt: "¿Cómo se transmite naturalmente y qué estructura intracelular origina la miocardiopatía y los megavísceras crónicos?",
          options: [
            "Picadura directa inoculada por saliva de Anopheles; esquizontes hepáticos",
            "Contaminación de mucosas/heridas con heces de triatominos (tripomastigote metacíclico); nidos (pseudoquistes) de amastigotes en miocardio y plexos mientéricos",
            "Ingestión de quistes en agua contaminada; invasión portal al hígado",
            "Contacto sexual directo; adhesión a epitelio escamoso vaginal"
          ],
          correct: 1,
          explanation: "El triatomino defeca al picar depositando tripomastigotes metacíclicos; en tejidos se transforman en <strong>amastigotes</strong> que se dividen por fisión binaria formando <strong>pseudoquistes</strong> en cardiomiocitos y ganglios autonómicos.",
          cites: ["1", "2", "3"]
        },
        {
          axis: "3 · Diagnóstico de Laboratorio y Diferencial Crítico",
          prompt: "Si este mismo paciente consulta 15 años después con bloqueo de rama derecha y cardiomegalia (fase crónica), ¿qué pruebas confirman el diagnóstico?",
          options: [
            "Gota gruesa y frotis sanguíneo simple (máxima sensibilidad en fase crónica)",
            "Al menos 2 pruebas serológicas de principio distinto (ej. ELISA + IFI o HAI)",
            "Examen coproparasitoscópico de Ritchie × 3 días",
            "Tinción de Kinyoun en líquido cefalorraquídeo"
          ],
          correct: 1,
          explanation: "En fase aguda la parasitemia es alta (microhematocrito/Strout/gota gruesa/PCR); en fase crónica la parasitemia es ultrabaja y el estándar exige <strong>≥2 pruebas serológicas con principios antigénicos diferentes</strong>.",
          cites: ["1", "2", "4"]
        },
        {
          axis: "4 · Tratamiento de Elección y Diana Molecular",
          prompt: "¿Cuáles son los fármacos de primera elección para enfermedad de Chagas aguda/congénita y cómo actúan?",
          options: [
            "Benznidazol (1.ª elección) o nifurtimox: profármacos activados por nitrorreductasa parasitaria (NTR) que generan radicales electrofílicos/ROS dañando el ADN",
            "Cloroquina + primaquina durante 14 días",
            "Praziquantel + albendazol + dexametasona",
            "Nitazoxanida 500 mg cada 12 h por 3 días"
          ],
          correct: 0,
          explanation: "<strong>Benznidazol</strong> (mejor tolerado) y nifurtimox son activados por la nitrorreductasa tipo I del parásito (NTR), generando metabolitos electrofílicos y estrés oxidativo que destruyen al parásito; eficacia máxima en fase aguda y congénita.",
          cites: ["1", "2", "3"]
        }
      ]
    },
    {
      id: "sim-a07",
      code: "AG-07",
      bank: "agentes",
      bankLabel: "Bloque 1 · Agentes",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/lm_amastigote.png",
      blindHint: "Recolector forestal del sureste mexicano con úlcera crónica indolora de bordes indurados en pabellón auricular ('úlcera de los chicleros'); impronta con Giemsa (100×).",
      revealSpecies: "Leishmania mexicana",
      revealStage: "Amastigotes intracelulares (2–5 µm) con núcleo y cinetoplasto en barra · Mastigophora",
      revealMethod: "Frotis / impronta de borde activo teñida con Giemsa · CDC DPDx [4]",
      targetSlideId: "teoria-p07",
      questions: [
        {
          axis: "1 · Identificación Morfológica y Taxonómica",
          prompt: "¿Qué estructura intracelular dentro del macrófago confirma este diagnóstico y lo diferencia de Histoplasma capsulatum?",
          options: [
            "Amastigotes de Leishmania mexicana: presencia de núcleo + cinetoplasto en barra perpendicular",
            "Taquizoítos de Toxoplasma gondii: ausencia de cinetoplasto y forma de media luna",
            "Merozoítos de Plasmodium vivax: pigmento hemozoína dorado",
            "Trofozoítos de Acanthamoeba spp.: acantópodos espiniformes"
          ],
          correct: 0,
          explanation: "Los amastigotes de <em>Leishmania</em> (2–5 µm) poseen núcleo esférico y un <strong>cinetoplasto en barra</strong> visible con Giemsa — rasgo clave que los distingue de <em>Histoplasma</em> y <em>Toxoplasma</em>.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Patogenia y Mecanismo Molecular",
          prompt: "¿Qué molécula de superficie del promastigote metacíclico favorece su entrada silenciosa al macrófago y supervivencia en el fagolisosoma?",
          options: [
            "Lectina Gal/GalNAc y amebaporos A/B/C",
            "Metaloproteasa gp63 (leishmanolisina, escinde C3b → iC3b para fagocitosis vía CR3) y lipofosfoglucano (LPG)",
            "Proteínas variables de superficie (VSP) y disco suctorio ventral",
            "Hialuronidasa ciliar y citostoma anterior"
          ],
          correct: 1,
          explanation: "Transmitida por flebótomos (<em>Lutzomyia</em>), <em>Leishmania</em> utiliza <strong>gp63</strong> y <strong>LPG</strong> para entrar vía receptores CR1/CR3 sin estallido respiratorio y resistir enzimas lisosomales del macrófago.",
          cites: ["1", "2", "3"]
        },
        {
          axis: "3 · Diagnóstico de Laboratorio y Diferencial Crítico",
          prompt: "¿De qué zona exacta de la lesión cutánea debe tomarse el raspado o biopsia para maximizar la sensibilidad del frotis Giemsa?",
          options: [
            "Del centro necrótico y purulento de la úlcera",
            "Del borde activo indurado y elevado (previa limpieza de costra y sin sangre excesiva)",
            "De una muestra de sangre periférica en gota gruesa",
            "De heces fijadas en formol al 10 %"
          ],
          correct: 1,
          explanation: "Los macrófagos cargados de amastigotes se concentran en el <strong>borde activo indurado</strong>; tomar muestra del centro necrótico solo recupera detritos y bacterias contaminantes. Cultivo NNN y PCR complementan el diagnóstico.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "4 · Tratamiento de Elección y Diana Molecular",
          prompt: "¿Cuál es el tratamiento farmacológico de primera elección en leishmaniasis cutánea por L. mexicana?",
          options: [
            "Antimoniales pentavalentes (antimoniato de meglumina / estibogluconato sódico: inhiben glucólisis, β-oxidación y tripanotión reductasa) o miltefosina / anfotericina B liposomal",
            "Albendazol 400 mg por 1 día",
            "Metronidazol + paromomicina oral",
            "Praziquantel 25 mg/kg cada 8 h"
          ],
          correct: 0,
          explanation: "Los antimoniales pentavalentes (Sb⁵⁺ reducido a Sb³⁺ activo) inhiben la glucólisis, β-oxidación de ácidos grasos y la tripanotión reductasa; la anfotericina B liposomal (ergosterol) y la miltefosina son alternativas clave.",
          cites: ["1", "2", "3"]
        }
      ]
    },
    {
      id: "sim-a08",
      code: "AG-08",
      bank: "agentes",
      bankLabel: "Bloque 1 · Agentes",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/tg_taquizoito.jpg",
      blindHint: "Paciente inmunocomprometido con encefalitis focal y lesiones cerebrales en anillo; frotis citológico teñido con Giemsa (100×).",
      revealSpecies: "Toxoplasma gondii",
      revealStage: "Taquizoítos en media luna / arco (4–8 × 2–3 µm) · Apicomplexa",
      revealMethod: "Frotis teñido con Giemsa · CDC DPDx [4]",
      targetSlideId: "teoria-p08",
      questions: [
        {
          axis: "1 · Identificación Morfológica y Taxonómica",
          prompt: "¿Qué parásito, estadio de proliferación rápida y forma de reproducción asexual se ilustran?",
          options: [
            "Taquizoítos de Toxoplasma gondii (Apicomplexa), que se dividen por endodiogenia",
            "Amastigotes de Trypanosoma cruzi (Mastigophora), que se dividen por fisión binaria",
            "Trofozoítos de Trichomonas vaginalis (Mastigophora), que se dividen por fisión longitudinal",
            "Esporozoítos de Cryptosporidium spp. (Apicomplexa), sin fase tisular extraintestinal"
          ],
          correct: 0,
          explanation: "Los <strong>taquizoítos</strong> de <em>Toxoplasma gondii</em> (4–8 × 2–3 µm) tienen forma de media luna/arco con un extremo puntiagudo y otro redondeado, y se multiplican por <strong>endodiogenia</strong> (2 células hijas dentro de la madre).",
          cites: ["1", "2", "4"]
        },
        {
          axis: "2 · Patogenia y Mecanismo Molecular",
          prompt: "¿Cuál es el hospedero definitivo único y qué cuadro clásico produce la infección congénita grave en el embarazo temprano?",
          options: [
            "Perros domésticos; síndrome de Löeffler",
            "Félidos (gatos); tétrada de Sabin (coriorretinitis, hidrocefalia, calcificaciones intracraneales difusas y convulsiones)",
            "Cerdos; síndrome de Bruns",
            "Caracoles Lymnaea; colangitis obstructiva"
          ],
          correct: 1,
          explanation: "Solo los félidos completan el ciclo sexual intestinal excretando ooquistes; la infección aguda materna permite paso transplacentario de taquizoítos provocando la <strong>tétrada de Sabin</strong> en el feto.",
          cites: ["1", "2", "3"]
        },
        {
          axis: "3 · Diagnóstico de Laboratorio y Diferencial Crítico",
          prompt: "En una embarazada de 10 semanas con IgG(+) e IgM(+), ¿qué prueba permite descartar infección adquirida en los ~4 meses previos?",
          options: [
            "Repetir IgM a la semana siguiente",
            "Prueba de avidez de IgG (avidez alta excluye infección reciente en ~4 meses); si es baja, PCR en líquido amniótico ≥18 sem",
            "Examen coproparasitoscópico de Faust buscando ooquistes en heces maternas",
            "Gota gruesa sanguínea con Giemsa"
          ],
          correct: 1,
          explanation: "La IgM puede persistir >1 año y no data infección aguda; una <strong>avidez de IgG alta</strong> en el 1.er trimestre excluye infección en los ~4 meses previos. La transmisión fetal se confirma con <strong>PCR en líquido amniótico ≥18 semanas</strong>.",
          cites: ["2", "4"]
        },
        {
          axis: "4 · Tratamiento de Elección y Diana Molecular",
          prompt: "¿Cuál es el esquema estándar de elección en toxoplasmosis grave/encefalitis y qué fármaco protege la médula ósea?",
          options: [
            "Pirimetamina (inhibe DHFR) + sulfadiazina (inhibe DHPS) + ácido folínico (leucovorina); espiramicina en infección materna temprana sin infección fetal confirmada",
            "Metronidazol + paromomicina por 10 días",
            "Albendazol + praziquantel por 14 días",
            "Cloroquina en dosis de carga"
          ],
          correct: 0,
          explanation: "Pirimetamina + sulfadiazina ejecutan un <strong>bloqueo secuencial de folatos</strong> (DHFR + DHPS) contra taquizoítos, requiriendo rescate con ácido folínico (leucovorina). En 1.er trimestre sin infección fetal se usa espiramicina.",
          cites: ["1", "2", "3"]
        }
      ]
    },
    {
      id: "sim-a09",
      code: "AG-09",
      bank: "agentes",
      bankLabel: "Bloque 1 · Agentes",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/tv_trof_3.png",
      blindHint: "Mujer con leucorrea espumosa amarillo-verdosa fétida, pH vaginal de 5.6 y 'cérvix en fresa'; frotis de exudado vaginal teñido con Giemsa (100×).",
      revealSpecies: "Trichomonas vaginalis",
      revealStage: "Trofozoíto piriforme (7–23 µm) con axostilo, 4 flagelos anteriores y membrana ondulante corta · Mastigophora",
      revealMethod: "Frotis de secreción vaginal teñido con Giemsa · CDC DPDx [4]",
      targetSlideId: "teoria-p09",
      questions: [
        {
          axis: "1 · Identificación Morfológica y Taxonómica",
          prompt: "¿Qué parásito urogenital y qué particularidad biológica de su ciclo se asocian a esta imagen?",
          options: [
            "Trichomonas vaginalis (Mastigophora): NO forma quiste; solo existe como trofozoíto",
            "Giardia duodenalis (Mastigophora): forma quistes tetranucleados vaginales",
            "Entamoeba histolytica (Sarcodina): forma quistes con cuerpos cromatoidales",
            "Leishmania mexicana (Mastigophora): amastigote sin flagelo libre"
          ],
          correct: 0,
          explanation: "<em>Trichomonas vaginalis</em> carece de fase quística y existe únicamente como <strong>trofozoíto</strong> piriforme con 4 flagelos anteriores, 1 recurrente en membrana ondulante corta (~1/2 del cuerpo) y axostilo rígido posterior.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Patogenia y Mecanismo Molecular",
          prompt: "¿Qué organelo metabólico anaerobio posee en lugar de mitocondrias y cómo daña el epitelio vaginal?",
          options: [
            "Hidrogenosomas (producen ATP e H₂ sin ciclo de Krebs); adhesinas (AP65/AP120), cisteína-proteasas y elevación del pH vaginal >4.5",
            "Organelo alimentador multilamelar en vacuola parasitófora",
            "Amebostomas citofágicos neuronales",
            "Cinetoplasto mitocondrial de ADN circular"
          ],
          correct: 0,
          explanation: "Carece de mitocondrias y posee <strong>hidrogenosomas</strong> (fermentación productora de H₂ y ATP). Sus adhesinas y cisteína-proteasas lesionan el epitelio escamoso causando microhemorragias ('cérvix en fresa') y elevando el pH >4.5.",
          cites: ["1", "2", "3"]
        },
        {
          axis: "3 · Diagnóstico de Laboratorio y Diferencial Crítico",
          prompt: "¿Cuál es actualmente el estándar de oro diagnóstico de mayor sensibilidad y qué precaución exige el examen en fresco?",
          options: [
            "Pruebas de amplificación de ácidos nucleicos (NAAT >95 %); el fresco en salina debe leerse de inmediato a ~37 °C porque al enfriarse pierde motilidad",
            "Flotación de Faust en orina de 24 h",
            "Tinción de Ziehl-Neelsen modificado en exudado vaginal",
            "Serología IgG de avidez en suero"
          ],
          correct: 0,
          explanation: "Las pruebas moleculares <strong>NAAT</strong> superan ampliamente al fresco (~50–60 % de sensibilidad). Si se usa examen directo en fresco en salina, debe mantenerse tibio (~37 °C) y leerse en <15–30 min para ver su movimiento espasmódico.",
          cites: ["2", "4"]
        },
        {
          axis: "4 · Tratamiento de Elección y Diana Molecular",
          prompt: "¿Cuál es el manejo terapéutico obligatorio y su mecanismo molecular?",
          options: [
            "Metronidazol o tinidazol (reducción del grupo nitro por PFOR/ferredoxinas hidrogenosomales → radicales que fragmentan el ADN) tratando SIMULTÁNEAMENTE a la(s) pareja(s) sexual(es)",
            "Solo óvulos de nistatina tópica sin tratar a la pareja",
            "Albendazol 400 mg dosis única",
            "Ivermectina 200 µg/kg dosis única"
          ],
          correct: 0,
          explanation: "Los 5-nitroimidazoles (metronidazol/tinidazol) se activan en los hidrogenosomas y destruyen el ADN parasitario. Tratar simultáneamente a las parejas sexuales y abstenerse hasta completar la terapia evita la reinfección.",
          cites: ["1", "2", "3"]
        }
      ]
    },
    {
      id: "sim-a10",
      code: "AG-10",
      bank: "agentes",
      bankLabel: "Bloque 1 · Agentes",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/nf_trof.png",
      blindHint: "Adolescente sano con fiebre, cefalea intensa y rigidez de nuca fulminante 5 días después de nadar en laguna de agua dulce tibia; LCR teñido (100×).",
      revealSpecies: "Naegleria fowleri (Amebas de Vida Libre)",
      revealStage: "Trofozoíto ameboide (15–25 µm) con gran cariosoma central sin cromatina periférica · Sarcodina (AVL)",
      revealMethod: "Frotis de LCR teñido con Giemsa/Wright · CDC DPDx [4]",
      targetSlideId: "teoria-p10",
      questions: [
        {
          axis: "1 · Identificación Morfológica y Taxonómica",
          prompt: "¿Qué ameba de vida libre (única con fase biflagelada transitoria) causa este cuadro fulminante?",
          options: [
            "Naegleria fowleri (meningoencefalitis amebiana primaria — MEAP)",
            "Acanthamoeba spp. (queratitis amebiana y EAG subaguda)",
            "Balamuthia mandrillaris (encefalitis granulomatosa crónica)",
            "Entamoeba histolytica (absceso hepático)"
          ],
          correct: 0,
          explanation: "<em>Naegleria fowleri</em> es una ameba termófila anfizoica de agua dulce tibia; su trofozoíto (15–25 µm) presenta un gran cariosoma central sin cromatina periférica, se divide por <strong>promitosis</strong> y nunca forma quistes en el tejido cerebral humano.",
          cites: ["1", "2", "4"]
        },
        {
          axis: "2 · Patogenia y Mecanismo Molecular",
          prompt: "¿Cuál es la puerta de entrada anatómica al SNC y cómo destruye el parénquima encefálico?",
          options: [
            "Inhalación/entrada nasal de agua contaminada → neuroepitelio y nervio olfatorio → lámina cribosa del etmoides → bulbos olfatorios; citofagia por amebostomas y enzimas citolíticas",
            "Ingestión fecal-oral de quistes → circulación portal → hígado → cerebro",
            "Picadura de mosquito Anopheles → barrera hematoencefálica",
            "Trauma corneal por lentes de contacto → migración hematógena crónica"
          ],
          correct: 0,
          explanation: "Los trofozoítos ascienden desde la mucosa nasal a lo largo de los filetes del nervio olfatorio atravesando la lámina cribosa; destruyen neuronas mediante <strong>amebostomas</strong> fagocíticos, fosfolipasas y proteasas (letalidad >95 %).",
          cites: ["1", "2", "3"]
        },
        {
          axis: "3 · Diagnóstico de Laboratorio y Diferencial Crítico",
          prompt: "¿Qué error de laboratorio en el manejo del LCR destruye o impide visualizar a este agente?",
          options: [
            "Observar una gota de LCR fresco tibio sin centrifugar inmediatamente",
            "Refrigerar el LCR o aplicar tinción de Gram (el calor y reactivos del Gram destruyen los trofozoítos)",
            "Realizar tinción de Giemsa/Wright y confirmar por PCR multiplex en LCR",
            "Buscar pleocitosis neutrofílica con hipoglucorraquia y cultivos bacterianos negativos"
          ],
          correct: 1,
          explanation: "El LCR debe procesarse <strong>inmediatamente en fresco sin refrigerar ni centrifugar bruscamente</strong>; la tinción de <strong>Gram lisa los trofozoítos</strong>. El diagnóstico confirmatorio es PCR en LCR (y tinción Giemsa/Wright).",
          cites: ["1", "2", "4"]
        },
        {
          axis: "4 · Tratamiento de Elección y Diana Molecular",
          prompt: "¿Qué esquema combinado de urgencia recomienda el CDC ante sospecha de MEAP por N. fowleri?",
          options: [
            "Anfotericina B (IV/intratecal: une ergosterol y forma poros) + miltefosina + fluconazol + rifampicina + azitromicina (+ dexametasona e hipotermia terapéutica)",
            "Metronidazol oral por 7 días exclusivamente",
            "Praziquantel + albendazol",
            "Ceftriaxona + vancomicina solamente"
          ],
          correct: 0,
          explanation: "El protocolo de emergencia CDC combina <strong>anfotericina B</strong> (daño a membrana por unión a esteroles), <strong>miltefosina</strong>, azoles (fluconazol), rifampicina y azitromicina, junto con control estricto del edema cerebral.",
          cites: ["1", "2", "4"]
        }
      ]
    },
    {
      id: "sim-a11",
      code: "AG-11",
      bank: "agentes",
      bankLabel: "Bloque 1 · Agentes",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/pv_trof_maduro.png",
      blindHint: "Paciente de zona endémica con accesos febriles tercianos (cada 48 h), escalofríos y esplenomegalia; frotis sanguíneo delgado con Giemsa pH 7.2 (100×).",
      revealSpecies: "Plasmodium vivax",
      revealStage: "Trofozoíto ameboide maduro en eritrocito agrandado con granulaciones de Schüffner · Apicomplexa",
      revealMethod: "Frotis sanguíneo delgado con Giemsa (pH 7.2) · CDC DPDx [4]",
      targetSlideId: "teoria-p11",
      questions: [
        {
          axis: "1 · Identificación Morfológica y Taxonómica",
          prompt: "¿Qué especie de hemoparásito confirman el eritrocito agrandado (1.5–2×), el punteado rosado fino y el trofozoíto ameboide irregular?",
          options: [
            "Plasmodium vivax (eritrocito agrandado con granulaciones de Schüffner · Apicomplexa)",
            "Plasmodium falciparum (eritrocito tamaño normal con anillos múltiples y gametocito en banana)",
            "Trypanosoma cruzi (tripomastigote extracelular · Mastigophora)",
            "Toxoplasma gondii (taquizoíto · Apicomplexa)"
          ],
          correct: 0,
          explanation: "<em>Plasmodium vivax</em> invade preferentemente reticulocitos agrandándolos (1.5–2×), desarrolla trofozoítos muy ameboides y muestra el característico punteado fino rosado (<strong>granulaciones de Schüffner</strong>) con Giemsa pH 7.2.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Patogenia y Mecanismo Molecular",
          prompt: "¿Qué receptor eritrocitario requiere para invadir y qué estadio hepático explica las recaídas verdaderas meses después?",
          options: [
            "Antígeno Duffy (Fyᵃ/Fyᵇ) en reticulocitos; hipnozoítos hepáticos latentes",
            "Receptor CR3 de macrófagos; amastigotes intracelulares",
            "Mucina MUC2 colónica; quistes tetranucleados",
            "Integrinas endoteliales cerebrales; cisticercos vesiculares"
          ],
          correct: 0,
          explanation: "<em>P. vivax</em> requiere el <strong>antígeno Duffy</strong> (vía PvDBP) para entrar a reticulocitos; además forma <strong>hipnozoítos</strong> latentes en hepatocitos que al reactivarse causan recaídas verdaderas.",
          cites: ["1", "2", "3"]
        },
        {
          axis: "3 · Diagnóstico de Laboratorio y Diferencial Crítico",
          prompt: "¿Qué papel complementario desempeñan la gota gruesa y el frotis delgado en el diagnóstico de paludismo?",
          options: [
            "La gota gruesa (sin metanol) concentra 20–40× para DETECTAR y cuantificar; el frotis delgado (fijado en metanol) preserva el GR para IDENTIFICAR la especie",
            "Ambos deben fijarse con metanol absoluto para impedir la lisis de eritrocitos",
            "El frotis delgado tiene 40× mayor sensibilidad que la gota gruesa",
            "Una sola gota gruesa negativa descarta definitivamente paludismo"
          ],
          correct: 0,
          explanation: "La gota gruesa lisa osmóticamente los eritrocitos concentrando 20–40× más sangre (detección/conteo); el frotis delgado fijado con metanol conserva el tamaño del GR y los puntos de Schüffner para identificar especie. Repetir cada 8–12 h × 48 h si es negativa.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "4 · Tratamiento de Elección y Diana Molecular",
          prompt: "¿Cuál es el esquema curativo radical de elección para P. vivax sensible y qué prueba previa es OBLIGATORIA?",
          options: [
            "Cloroquina (esquizonticida sanguíneo: inhibe polimerización de hemo a hemozoína) + primaquina/tafenoquina (erradica hipnozoítos), previo tamizaje OBLIGATORIO de G6PD",
            "Cloroquina en monoterapia por 3 días (suficiente para evitar recaídas)",
            "Metronidazol + yodoquinol por 10 días",
            "Benznidazol por 60 días sin pruebas previas"
          ],
          correct: 0,
          explanation: "La cloroquina elimina formas eritrocíticas al bloquear la detoxificación del hemo a hemozoína, pero NO actúa sobre hipnozoítos; se requiere <strong>primaquina</strong> (o tafenoquina) siempre previa medición de <strong>G6PD</strong> para evitar hemólisis intravascular grave.",
          cites: ["1", "2", "3"]
        }
      ]
    },
    {
      id: "sim-a12",
      code: "AG-12",
      bank: "agentes",
      bankLabel: "Bloque 1 · Agentes",
      group: "nematodos",
      groupLabel: "Nematodos",
      imgSrc: "assets/al_huevo_fertil.png",
      blindHint: "Preescolar de zona rural con dolor abdominal, eliminación ocasional de lombrices y tos eosinofílica previa; examen coproparasitoscópico (40×).",
      revealSpecies: "Ascaris lumbricoides",
      revealStage: "Huevo fértil corticado / mamelonado (45–75 × 35–50 µm) · Nematoda",
      revealMethod: "Examen coproparasitoscópico en fresco / sedimentación · CDC DPDx [4]",
      targetSlideId: "teoria-n01",
      questions: [
        {
          axis: "1 · Identificación Morfológica y Taxonómica",
          prompt: "¿Qué parásito y estadio con cubierta externa mamelonada pardo-dorada teñida por bilis se observan?",
          options: [
            "Huevo fértil corticado de Ascaris lumbricoides (Nematoda)",
            "Huevo operculado de Fasciola hepatica (Trematoda)",
            "Huevo con embrióforo radiado de Taenia solium (Cestoda)",
            "Huevo planoconvexo en 'D' de Enterobius vermicularis (Nematoda)"
          ],
          correct: 0,
          explanation: "El huevo fértil de <em>Ascaris lumbricoides</em> (45–75 × 35–50 µm) es ovalado con tres capas y una cubierta albuminoide externa <strong>mamelonada</strong> teñida de pardo-dorado por los pigmentos biliares.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Patogenia y Mecanismo Molecular",
          prompt: "¿Cuál es la fase infectante real y qué síndrome clínico provoca el paso de sus larvas por el pulmón?",
          options: [
            "Huevo recién excretado sin embrionar; diarrea acuosa secretora",
            "Huevo embrionado con larva L2/L3 tras maduración en suelo; síndrome de Löeffler durante el Ciclo de Loos (neumonitis eosinofílica migratoria)",
            "Quiste maduro tetranucleado; absceso hepático",
            "Metacercaria en berros; obstrucción biliar crónica"
          ],
          correct: 1,
          explanation: "Los huevos excretados requieren 2–4 semanas en suelo cálido/húmedo para embrionar; al ingerirse, las larvas cumplen el <strong>Ciclo de Loos</strong> (migración cardiopulmonar) generando el <strong>síndrome de Löeffler</strong>; cargas altas en íleon causan obstrucción intestinal.",
          cites: ["1", "2", "3"]
        },
        {
          axis: "3 · Diagnóstico de Laboratorio y Diferencial Crítico",
          prompt: "¿Por qué la sedimentación de Ritchie supera a la flotación de Faust si un paciente solo alberga hembras de Ascaris sin machos?",
          options: [
            "Porque las hembras no fertilizadas producen huevos infértiles alargados y pesados (ρ > 1.180) que sedimentan y se pierden en Faust",
            "Porque los huevos fértiles se disuelven en sulfato de zinc",
            "Porque Ascaris requiere exclusivamente cinta adhesiva de Graham",
            "Porque los adultos producen quistes de 12 µm"
          ],
          correct: 0,
          explanation: "Los huevos <strong>infértiles</strong> (85–95 µm, alargados y densos) tienen densidad >1.180 g/mL y se hunden en Faust; la sedimentación de Ritchie recupera tanto fértiles como infértiles, y Kato-Katz cuantifica carga (grave ≥50,000 HPG).",
          cites: ["1", "3", "4"]
        },
        {
          axis: "4 · Tratamiento de Elección y Diana Molecular",
          prompt: "¿Cuál es el tratamiento de primera línea para ascariasis intestinal no complicada y su mecanismo de acción?",
          options: [
            "Albendazol (400 mg dosis única) o mebendazol: se unen a la β-tubulina inhibiendo la polimerización de microtúbulos y agotando el glucógeno parasitario",
            "Praziquantel dosis única (parálisis espástica por Ca²⁺)",
            "Metronidazol por 7 días",
            "Triclabendazol 10 mg/kg"
          ],
          correct: 0,
          explanation: "Los benzimidazoles (albendazol/mebendazol) bloquean la β-tubulina helmíntica; en embarazo o riesgo de migración errática por carga masiva, el pamoato de pirantel (parálisis espástica despolarizante) es alternativa segura.",
          cites: ["1", "2", "3"]
        }
      ]
    },
    {
      id: "sim-a13",
      code: "AG-13",
      bank: "agentes",
      bankLabel: "Bloque 1 · Agentes",
      group: "nematodos",
      groupLabel: "Nematodos",
      imgSrc: "assets/ev_huevos_detalle.png",
      blindHint: "Escolar de 7 años con prurito perianal intenso de predominio nocturno e insomnio; muestra perianal matutina observada a 40×.",
      revealSpecies: "Enterobius vermicularis",
      revealStage: "Huevos asimétricos planoconvexos en 'D' embrionados (50–60 × 20–30 µm) · Nematoda",
      revealMethod: "Método de cinta adhesiva perianal de Graham · CDC DPDx [4]",
      targetSlideId: "teoria-n02",
      questions: [
        {
          axis: "1 · Identificación Morfológica y Taxonómica",
          prompt: "¿Qué parásito y rasgo morfológico patognomónico muestra esta micrografía?",
          options: [
            "Huevos asimétricos planoconvexos en 'D' con larva plegada de Enterobius vermicularis (Nematoda)",
            "Huevos mamelonados biliares de Ascaris lumbricoides (Nematoda)",
            "Huevos operculados de Paragonimus mexicanus (Trematoda)",
            "Quistes ovalados de Giardia duodenalis (Mastigophora)"
          ],
          correct: 0,
          explanation: "<em>Enterobius vermicularis</em> (oxiuro) produce huevos incoloros de 50–60 × 20–30 µm, con una cara plana y otra convexa (forma de letra <strong>'D'</strong>), que embrionan rápidamente en 4–6 horas.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Patogenia y Mecanismo Molecular",
          prompt: "¿Qué conducta biológica de la hembra explica el prurito nocturno y la altísima tasa de autoinfección y contagio intrafamiliar?",
          options: [
            "Realiza Ciclo de Loos pulmonar durante la madrugada",
            "Migra por la noche del ciego a los pliegues perianales para oviponer 10,000–15,000 huevos pegajosos que embrionan en 4–6 h (autoinfección ano-mano-boca y fómites)",
            "Invade la submucosa colónica con amebaporos causando disentería",
            "Requiere caracoles dulceacuícolas como hospedero intermediario"
          ],
          correct: 1,
          explanation: "La hembra grávida sale al margen anal por la noche para depositar huevos con película albuminoide pruriginosa; al embrionar en 4–6 h facilitan la autoinfección directa (rascado) y por ropa de cama/polvo (estenoxeno humano).",
          cites: ["1", "2", "3"]
        },
        {
          axis: "3 · Diagnóstico de Laboratorio y Diferencial Crítico",
          prompt: "¿Por qué falla el examen coproparasitoscópico (CPS) de rutina y cuál es el protocolo diagnóstico de oro?",
          options: [
            "Porque los huevos se destruyen en agua; se usa Kato-Katz",
            "Porque la hembra NO ovipone en la luz intestinal (CPS falla 85–95 %); se indica cinta transparente de Graham al despertar antes de bañarse/defecar × 3 días consecutivos (~90 %)",
            "Porque el diagnóstico exige serología EITB en suero",
            "Porque solo se detecta con gota gruesa nocturna"
          ],
          correct: 1,
          explanation: "El CPS convencional detecta menos del 5–15 % de los casos; el estándar de oro es el <strong>método de Graham</strong> matutino previo al aseo con cinta 100 % transparente (1 toma ≈50 %, 3 días consecutivos ≈90 %).",
          cites: ["1", "3", "4"]
        },
        {
          axis: "4 · Tratamiento de Elección y Diana Molecular",
          prompt: "¿Qué esquema antiparasitario y qué regla clave evitan la reinfección casi inmediata?",
          options: [
            "Albendazol (400 mg) o mebendazol (100 mg) dosis única (inhiben β-tubulina) + REPETIR a las 2 semanas + tratar a TODOS los convivientes del hogar",
            "Metronidazol 500 mg cada 8 h por 7 días solo al niño sintomático",
            "Praziquantel dosis única sin repetir dosis",
            "Triclabendazol 10 mg/kg"
          ],
          correct: 0,
          explanation: "Los benzimidazoles (o pamoato de pirantel) eliminan adultos pero no huevos ambientales; repetir la dosis a las <strong>2 semanas</strong> y tratar simultáneamente al núcleo familiar (más lavado de sábanas/uñas) corta la transmisión.",
          cites: ["1", "2", "3"]
        }
      ]
    },
    {
      id: "sim-a14",
      code: "AG-14",
      bank: "agentes",
      bankLabel: "Bloque 1 · Agentes",
      group: "cestodos",
      groupLabel: "Cestodos",
      imgSrc: "assets/ts_escolex_1.png",
      blindHint: "Paciente con antecedente de ingestión de carne de cerdo mal cocida que expulsa segmentos blanquecinos pasivamente en heces; montaje aclarado del órgano anterior de fijación.",
      revealSpecies: "Taenia solium (adulto intestinal)",
      revealStage: "Escólex armado (~1 mm) con 4 ventosas y róstelo con doble corona de 22–32 ganchos · Cestoda",
      revealMethod: "Montaje microscópico de escólex · CDC DPDx [4]",
      targetSlideId: "teoria-c01",
      questions: [
        {
          axis: "1 · Identificación Morfológica y Taxonómica",
          prompt: "¿Qué estructura y especie se identifican definitivamente por las 4 ventosas y la doble corona de ganchos?",
          options: [
            "Escólex armado de Taenia solium (Cestoda · Platyhelminthes)",
            "Escólex inerme de Taenia saginata (Cestoda · sin ganchos)",
            "Ventosa oral y acetábulo de Fasciola hepatica (Trematoda)",
            "Extremo anterior con labios de Ascaris lumbricoides (Nematoda)"
          ],
          correct: 0,
          explanation: "El <strong>escólex armado</strong> (~1 mm) con 4 ventosas musculares y róstelo provisto de doble corona de 22–32 ganchos quitinosos distingue de forma inequívoca a <em>Taenia solium</em> frente a <em>T. saginata</em> (inerme).",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Patogenia y Mecanismo Molecular",
          prompt: "¿Cómo adquiere el humano la teniasis intestinal y por qué este portador adulto representa un grave riesgo de salud pública?",
          options: [
            "Al ingerir carne de cerdo con cisticercos viables; el adulto excreta millones de huevos infectantes que pueden causar neurocisticercosis por autoinfección o contagio a contactos",
            "Al ingerir huevos en verduras; el adulto nunca causa transmisión a terceros",
            "Al comer cangrejos crudos; produce hemoptisis crónica",
            "Por picadura de triatomino; causa cardiopatía chagásica"
          ],
          correct: 0,
          explanation: "La teniasis se adquiere ingiriendo <strong>cisticercos</strong> en carne de cerdo mal cocida; el portador de <em>T. solium</em> elimina huevos con oncosferas infectantes capaces de provocar cisticercosis/neurocisticercosis en sí mismo y en su entorno.",
          cites: ["1", "2", "3"]
        },
        {
          axis: "3 · Diagnóstico de Laboratorio y Diferencial Crítico",
          prompt: "¿Cuál es el criterio de diferenciación de especie en el proglótido grávido (ya que los huevos son indistinguibles)?",
          options: [
            "Contar ramas uterinas primarias por lado (aclarado con lactofenol o tinta china): T. solium tiene ≤13 (7–13) vs. T. saginata >15 (15–30)",
            "Medir el diámetro del huevo en Kato-Katz (T. solium mide 140 µm)",
            "Teñir el huevo con Ziehl-Neelsen modificado",
            "Observar el opérculo con hombros en el huevo"
          ],
          correct: 0,
          explanation: "Los huevos de <em>T. solium</em> y <em>T. saginata</em> (30–35 µm con embrióforo radiado) son idénticos al microscopio; la especie se define por el <strong>proglótido grávido</strong> (7–13 ramas en <em>T. solium</em> vs. 15–30 en <em>T. saginata</em>), el escólex o PCR/coproantígenos.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "4 · Tratamiento de Elección y Diana Molecular",
          prompt: "¿Cuál es el tratamiento de primera línea para teniasis intestinal y su mecanismo molecular?",
          options: [
            "Praziquantel (5–10 mg/kg dosis única: induce entrada masiva de Ca²⁺, parálisis espástica y daño tegumentario) o niclosamida (desacopla fosforilación oxidativa)",
            "Metronidazol 500 mg cada 8 h por 10 días",
            "Triclabendazol 10 mg/kg dosis única",
            "Pirimetamina + sulfadiazina"
          ],
          correct: 0,
          explanation: "<strong>Praziquantel</strong> en dosis única (cuidando descartar neurocisticercosis concomitante) o niclosamida (no absorbible, sin riesgo en SNC) erradican el adulto; confirmar curación verificando eliminación del escólex o CPS negativos a los 3 meses.",
          cites: ["1", "2", "3"]
        }
      ]
    },
    {
      id: "sim-a15",
      code: "AG-15",
      bank: "agentes",
      bankLabel: "Bloque 1 · Agentes",
      group: "cestodos",
      groupLabel: "Cestodos",
      imgSrc: "assets/cc_histopatologia.jpg",
      blindHint: "Adulto joven con crisis convulsivas tónico-clónicas de inicio tardío y lesiones quísticas cerebrales con escólex ('hoyo con punto') en RM; corte histológico H&E.",
      revealSpecies: "Cysticercus cellulosae (metacestodo de T. solium)",
      revealStage: "Larva metacestodo vesicular con escólex invaginado armado · Cestoda",
      revealMethod: "Histopatología en tinción H&E · CDC DPDx [4]",
      targetSlideId: "teoria-c02",
      questions: [
        {
          axis: "1 · Identificación Morfológica y Taxonómica",
          prompt: "¿Qué estadio larvario tisular y qué agente etiológico se observan en este corte histológico?",
          options: [
            "Cysticercus cellulosae (metacestodo de Taenia solium · Cestoda) con pared vesicular y escólex invaginado",
            "Quiste tisular cerebral de Toxoplasma gondii con bradizoítos (Apicomplexa)",
            "Quiste de Balamuthia mandrillaris en parénquima cerebral (Sarcodina)",
            "Nido de amastigotes de Trypanosoma cruzi (Mastigophora)"
          ],
          correct: 0,
          explanation: "<em>Cysticercus cellulosae</em> es la fase larvaria (metacestodo) de <em>Taenia solium</em>: una vesícula translúcida con pared trilaminar y un escólex invaginado provisto de ventosas y ganchos (excepto la variante <strong>racemosa</strong> subaracnoidea, que carece de escólex).",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Patogenia y Mecanismo Molecular",
          prompt: "¿Cómo adquiere el ser humano la neurocisticercosis (actuando como hospedero intermediario accidental)?",
          options: [
            "Al ingerir carne de cerdo mal cocida con cisticercos",
            "Al ingerir HUEVOS de Taenia solium (agua/alimentos contaminados con heces humanas o autoinfección); la oncosfera hexacanta migra por vía hematógena al SNC",
            "Por picadura de mosquito vector en zonas tropicales",
            "Al bañarse en agua dulce tibia con larvas nadadoras"
          ],
          correct: 1,
          explanation: "La cisticercosis NO se contrae comiendo carne de cerdo (eso produce teniasis), sino al ingerir <strong>huevos de <em>T. solium</em></strong> de heces humanas. La localización intraventricular (4.º ventrículo) puede desencadenar el <strong>síndrome de Bruns</strong>.",
          cites: ["1", "2", "3"]
        },
        {
          axis: "3 · Diagnóstico de Laboratorio y Diferencial Crítico",
          prompt: "¿Qué combinación diagnóstica constituye el estándar de referencia para neurocisticercosis?",
          options: [
            "Examen coproparasitoscópico de rutina (si es negativo descarta neurocisticercosis)",
            "Neuroimagen (TC/RM identificando escólex 'hoyo con punto') + inmunoelectrotransferencia EITB con 7 glucoproteínas purificadas por lectina de lenteja (LLGP)",
            "Tinción de Kinyoun en LCR",
            "Método de Graham matutino × 3 días"
          ],
          correct: 1,
          explanation: "El diagnóstico integra neuroimagen (TC/RM) y <strong>EITB (Western blot) con antígenos LLGP</strong> (7 bandas 13–50 kDa; ~98 % sens. con ≥2 quistes viables y ~100 % espec., aunque menor sensibilidad en quiste único o calcificado). El CPS suele ser negativo.",
          cites: ["1", "2", "4"]
        },
        {
          axis: "4 · Tratamiento de Elección y Diana Molecular",
          prompt: "¿Cuál es el manejo farmacológico en neurocisticercosis parenquimatosa viable y por qué se coadministran corticosteroides?",
          options: [
            "Albendazol (inhibe β-tubulina; + praziquantel si >2 quistes viables) SIEMPRE acompañado de corticosteroides (dexametasona/prednisona) para controlar la inflamación y edema por muerte larvaria (+ antiepilépticos)",
            "Albendazol solo, contraindicando absolutamente los corticosteroides",
            "Tratar únicamente quistes ya calcificados con dosis altas de praziquantel",
            "Metronidazol IV por 14 días"
          ],
          correct: 0,
          explanation: "La destrucción del cisticerco viable libera antígenos que intensifican el edema perilesional y las crisis convulsivas; por ello se indica <strong>albendazol</strong> (± praziquantel en múltiples quistes) junto con <strong>corticosteroides</strong> y antiepilépticos (y descartar cisticercosis ocular antes). Las lesiones calcificadas no reciben cisticidas.",
          cites: ["1", "2", "3"]
        }
      ]
    },
    {
      id: "sim-a16",
      code: "AG-16",
      bank: "agentes",
      bankLabel: "Bloque 1 · Agentes",
      group: "trematodos",
      groupLabel: "Trematodos",
      imgSrc: "assets/fh_huevo.png",
      blindHint: "Paciente con antecedente de consumo de berros silvestres, fiebre, hepatomegalia dolorosa, eosinofilia marcada previa y ahora cólico biliar; sedimento fecal (40×).",
      revealSpecies: "Fasciola hepatica",
      revealStage: "Huevo operculado gigante sin hombros (130–150 × 63–90 µm) · Trematoda",
      revealMethod: "Sedimentación fecal (Ritchie / Lumbreras) · CDC DPDx [4]",
      targetSlideId: "teoria-t01",
      questions: [
        {
          axis: "1 · Identificación Morfológica y Taxonómica",
          prompt: "¿Qué parásito y estadio —uno de los huevos más grandes de importancia médica— muestra la micrografía?",
          options: [
            "Huevo operculado gigante de Fasciola hepatica (130–150 µm, opérculo pequeño sin hombros · Trematoda)",
            "Huevo operculado de Paragonimus mexicanus (80–100 µm, opérculo ancho con hombros marcados)",
            "Huevo mamelonado de Ascaris lumbricoides (45–75 µm · Nematoda)",
            "Quiste de Balantioides coli (40–60 µm · Ciliophora)"
          ],
          correct: 0,
          explanation: "<em>Fasciola hepatica</em> (duela hepática, Trematoda) produce huevos gigantes pardo-amarillentos de 130–150 × 63–90 µm, no embrionados al excretarse, con un <strong>opérculo discreto sin hombros</strong> y cáscara delgada uniforme.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Patogenia y Mecanismo Molecular",
          prompt: "¿Cuál es la forma infectante, el 1.er hospedero intermediario y las dos fases clínicas de esta parasitosis?",
          options: [
            "Metacercaria enquistada en plantas acuáticas (berros); caracol Lymnaea; fase aguda migratoria (hepatitis traumática + eosinofilia intensa) y fase crónica biliar (colangitis/obstrucción)",
            "Metacercaria desnuda en cangrejos de río; cavitaciones pulmonares con hemoptisis",
            "Huevo embrionado en suelo; síndrome de Löeffler",
            "Cisticerco en carne bovina; teniasis intestinal"
          ],
          correct: 0,
          explanation: "El humano se infecta al ingerir <strong>metacercarias</strong> enquistadas en berros/vegetales acuáticos (1.er intermediario: caracol <em>Lymnaea</em>). Los juveniles perforan el intestino y la cápsula de Glisson migrando por el parénquima hepático (fase aguda febril con gran eosinofilia) hasta madurar en conductos biliares (fase crónica).",
          cites: ["1", "2", "3"]
        },
        {
          axis: "3 · Diagnóstico de Laboratorio y Diferencial Crítico",
          prompt: "¿Qué técnica coproparasitoscópica es OBLIGATORIA en fase crónica y por qué el CPS es negativo en la fase aguda?",
          options: [
            "Flotación de Faust (los huevos gigantes flotan rápido en ZnSO₄)",
            "Sedimentación de Ritchie o Lumbreras (en Faust sedimentan y se pierden por ρ > 1.180); en fase aguda aún no hay adultos oviponiendo (requiere serología ELISA)",
            "Tinción de Ziehl-Neelsen modificado en bilis",
            "Cinta adhesiva perianal de Graham"
          ],
          correct: 1,
          explanation: "Durante la fase aguda migratoria (prepatente, 3–4 meses) NO hay huevos en heces y el diagnóstico es serológico (ELISA). En fase crónica los huevos son pesados y operculados: <strong>nunca usar Faust</strong>, sino <strong>sedimentación de Ritchie</strong> (descartando también pseudofasciolosis por ingestión de hígado parasitado).",
          cites: ["1", "3", "4"]
        },
        {
          axis: "4 · Tratamiento de Elección y Diana Molecular",
          prompt: "¿Cuál es el ÚNICO fármaco de primera línea frente a Fasciola hepatica (nota de examen sobre praziquantel)?",
          options: [
            "Praziquantel 25 mg/kg cada 8 h (fármaco universal para todos los trematodos)",
            "Triclabendazol (10 mg/kg en 1–2 dosis: activo contra juveniles migratorios y adultos al desorganizar microtúbulos/adenilato ciclasa); el praziquantel es INEFICAZ",
            "Metronidazol por 10 días",
            "Albendazol 400 mg dosis única"
          ],
          correct: 1,
          explanation: "Regla clásica de examen: <em>Fasciola hepatica</em> es la <strong>excepción a los trematodos</strong> porque el praziquantel es ineficaz; el tratamiento de elección único es <strong>triclabendazol</strong>.",
          cites: ["1", "2", "3", "4"]
        }
      ]
    },
    {
      id: "sim-a17",
      code: "AG-17",
      bank: "agentes",
      bankLabel: "Bloque 1 · Agentes",
      group: "trematodos",
      groupLabel: "Trematodos",
      imgSrc: "assets/pm_huevo.jpg",
      blindHint: "Paciente de cuenca serrana con antecedente de consumo de cangrejos de río en ceviche, tos crónica y esputo herrumbroso/hemoptisis con BAAR negativos; esputo en fresco (40×).",
      revealSpecies: "Paragonimus mexicanus",
      revealStage: "Huevo operculado pardo-dorado con hombros marcados (80–100 × 45–60 µm) · Trematoda",
      revealMethod: "Examen microscópico de esputo en fresco · CDC DPDx [4]",
      targetSlideId: "teoria-t02",
      questions: [
        {
          axis: "1 · Identificación Morfológica y Taxonómica",
          prompt: "¿Qué parásito pulmonar y qué rasgos morfológicos específicos del huevo confirman el diagnóstico?",
          options: [
            "Paragonimus mexicanus (Trematoda): huevo pardo-dorado (80–100 µm) con opérculo ancho aplanado, hombros marcados y engrosamiento abopercular",
            "Fasciola hepatica (Trematoda): huevo gigante (140 µm) con opérculo diminuto sin hombros",
            "Ascaris lumbricoides (Nematoda): huevo mamelonado sin opérculo",
            "Taenia solium (Cestoda): embrióforo radiado de 35 µm"
          ],
          correct: 0,
          explanation: "Los huevos de <em>Paragonimus mexicanus</em> (80–100 × 45–60 µm) tienen un <strong>opérculo ancho con 'hombros' prominentes</strong> en la unión con la cáscara y un engrosamiento característico en el polo opuesto (abopercular).",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Patogenia y Mecanismo Molecular",
          prompt: "¿Qué forma infectante y qué 2.º hospedero intermediario transmiten esta parasitosis que simula tuberculosis pulmonar?",
          options: [
            "Metacercaria desnuda (sin quiste en P. mexicanus) ingerida en cangrejos o crustáceos dulceacuícolas crudos/mal cocidos; adultos en parejas forman quistes fibrosos pulmonares",
            "Metacercaria enquistada en berros silvestres",
            "Larva filariforme que penetra la piel descalza",
            "Ooquistes esporulados en heces de felinos"
          ],
          correct: 0,
          explanation: "Tras pasar por caracoles (1.er intermediario), las cercarias infectan <strong>cangrejos dulceacuícolas</strong> (2.º intermediario) formando <strong>metacercarias desnudas</strong> en <em>P. mexicanus</em>. Al ingerirse atraviesan intestino y diafragma alojándose en pulmón (hemoptisis crónica/'pseudotuberculosis').",
          cites: ["1", "2", "3"]
        },
        {
          axis: "3 · Diagnóstico de Laboratorio y Diferencial Crítico",
          prompt: "¿Qué trampa clásica de laboratorio destruye los huevos de este parásito cuando se estudia una hemoptisis sospechosa de tuberculosis?",
          options: [
            "Examinar esputo matutino en fresco (o digerido con NaOH 3 %)",
            "Realizar sedimentación de Ritchie en heces (útil en niños que degluten esputo)",
            "Teñir el esputo con Ziehl-Neelsen (el ácido-alcohol y calor DESTRUYEN los huevos de Paragonimus)",
            "Solicitar serología ELISA/Western blot complementaria"
          ],
          correct: 2,
          explanation: "La tinción de <strong>Ziehl-Neelsen para baciloscopía destruye los huevos de <em>Paragonimus</em></strong>, produciendo falsos negativos en pacientes tratados erróneamente como TB farmacorresistente. Siempre examinar esputo en fresco y/o heces por Ritchie.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "4 · Tratamiento de Elección y Diana Molecular",
          prompt: "¿Cuál es el fármaco de primera elección frente a paragonimiasis pulmonar y su mecanismo molecular?",
          options: [
            "Praziquantel (25 mg/kg c/8 h por 2–3 días: aumenta permeabilidad a Ca²⁺ causando parálisis espástica y vacuolización tegumentaria); alternativa triclabendazol",
            "Isoniazida + rifampicina por 6 meses",
            "Albendazol 400 mg dosis única",
            "Metronidazol por 10 días"
          ],
          correct: 0,
          explanation: "A diferencia de <em>Fasciola</em>, <em>Paragonimus</em> responde con tasas de curación >90 % al <strong>praziquantel</strong> (inductor de entrada masiva de Ca²⁺ y parálisis espástica); el triclabendazol es una alternativa válida.",
          cites: ["1", "2", "3", "4"]
        }
      ]
    },

    /* ======================================================================
       BLOQUE 2 — TÉCNICAS DE LABORATORIO, TINCIONES Y ESTADIOS CPS
       (12 CASOS × 4 PREGUNTAS = 48 REACTIVOS · 100 % MICROGRAFÍAS REALES)
       ====================================================================== */
    {
      id: "sim-t01",
      code: "DX-01",
      bank: "tecnicas",
      bankLabel: "Bloque 2 · Técnicas y CPS",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/bc_quiste.png",
      blindHint: "Preparación coproparasitoscópica húmeda sin colorante (campo izquierdo del portaobjetos doble) observada a 40×.",
      revealSpecies: "Examen Directo en Fresco (NaCl 0.85 %) · Quiste de Balantioides coli",
      revealStage: "Montaje directo isotónico sin tinción · Quiste esférico (40–60 µm) con macronúcleo",
      revealMethod: "Solución Salina Isotónica 0.85 % (Directo en Fresco) · CDC DPDx [4]",
      targetSlideId: "tecnicas-dx01",
      questions: [
        {
          axis: "1 · Reconocimiento de Técnica y Fundamento",
          prompt: "¿Qué medio de montaje se utilizó para esta preparación sin tinción y cuál es su fundamento fisicoquímico?",
          options: [
            "Solución salina isotónica (NaCl 0.85 %): evita gradiente osmótico conservando volumen celular y motilidad viva",
            "Agua destilada estéril: lisa las células para exponer mejor los núcleos",
            "Sulfato de zinc al 33 % (ρ = 1.180): hiperosmolar para hacer flotar trofozoítos",
            "Alcohol ácido al 90 % de la tinción tricrómica"
          ],
          correct: 0,
          explanation: "El campo izquierdo del examen directo emplea <strong>NaCl 0.85 %</strong> (isotónico respecto al citoplasma), siendo el único método rutinario que conserva volumen y motilidad en vivo (el agua destilada lisa trofozoítos).",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Estadios Observables en Muestras y CPS",
          prompt: "¿Qué estadio diagnóstico es el esperado prioritariamente en heces LÍQUIDAS recién emitidas frente a heces FORMADAS en un CPS?",
          options: [
            "En heces líquidas predominan quistes; en heces formadas predominan trofozoítos móviles",
            "En heces líquidas/diarreicas recién emitidas (<30 min) se buscan trofozoítos móviles; en heces formadas predominan quistes, ooquistes y huevos",
            "En heces líquidas solo aparecen huevos de Enterobius",
            "No existe relación entre consistencia fecal y estadio parasitario"
          ],
          correct: 1,
          explanation: "El tránsito acelerado en diarrea expulsa <strong>trofozoítos</strong> sin tiempo de enquistarse (procesar en <strong><30 min desde emisión</strong>); las heces formadas concentran quistes/ooquistes y huevos resistentes.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "3 · Indicación y Limitación Crítica del Método",
          prompt: "¿Cuál de las siguientes prácticas preanalíticas INVALIDA la búsqueda de trofozoítos móviles en este método?",
          options: [
            "Tomar la porción con moco o sangre de la muestra fresca",
            "Refrigerar las heces a 4 °C o añadir Lugol a ambos campos del portaobjetos",
            "Examinar sistemáticamente primero a 10× y luego a 40×",
            "Solicitar una serie de 3 muestras en días alternos"
          ],
          correct: 1,
          explanation: "La refrigeración inmoviliza, redondea y lisa los trofozoítos; añadir Lugol en ambos campos los mata irreversiblemente por oxidación. Además el directo no concentra y debe complementarse con concentración.",
          cites: ["1", "4"]
        },
        {
          axis: "4 · Criterio Morfológico Confirmatorio e Informe",
          prompt: "¿Qué estructura interna dentro de esta forma esférica de 50 µm confirma su identidad y evita informarlo erróneamente como huevo de helminto?",
          options: [
            "Un macronúcleo grande arriñonado (en frijol) dentro de la doble pared refringente (quiste de Balantioides coli)",
            "Un opérculo polar con hombros marcados",
            "Tres pares de ganchos quitinosos móviles (oncosfera hexacanta)",
            "Cuatro núcleos con barras cromatoidales astilladas"
          ],
          correct: 0,
          explanation: "El <strong>macronúcleo arriñonado</strong> confirma el quiste de <em>Balantioides coli</em> (40–60 µm), evitando confundirlo con huevos de helmintos o artefactos vegetales.",
          cites: ["1", "3", "4"]
        }
      ]
    },
    {
      id: "sim-t02",
      code: "DX-02",
      bank: "tecnicas",
      bankLabel: "Bloque 2 · Técnicas y CPS",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/gd_quiste_lugol.png",
      blindHint: "Campo derecho del examen coproparasitoscópico directo teñido de tono pardo-dorado a 40× en paciente con diarrea crónica.",
      revealSpecies: "Montaje con Lugol Parasitológico (I₂ 1:5) · Quiste de Giardia duodenalis",
      revealStage: "Quiste ovalado (8–14 µm) con axonema central, núcleos y pared refringente",
      revealMethod: "Lugol parasitológico (solución de yodo-yoduro diluida 1:5) · CDC DPDx [4]",
      targetSlideId: "tecnicas-dx01",
      questions: [
        {
          axis: "1 · Reconocimiento de Técnica y Fundamento",
          prompt: "¿Qué reactivo genera la coloración pardo-dorada observada y cuál es su mecanismo químico?",
          options: [
            "Lugol parasitológico (yodo-yoduro 1:5): fija e inmoviliza instantáneamente, forma complejos pardo-caoba con el glucógeno y contrasta núcleos/estructuras internas",
            "Verde de malaquita al 3 % en glicerina (Kato-Katz)",
            "Carbolfucsina en frío (Kinyoun)",
            "Giemsa tamponado a pH 7.2"
          ],
          correct: 0,
          explanation: "El <strong>Lugol</strong> (solución de yodo ~1 % diluida 1:5) penetra y mata instantáneamente al parásito, tiñe el glucógeno de pardo-caoba y resalta núcleos, cariosomas y estructuras fibrilares quísticas.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Estadios Observables en Muestras y CPS",
          prompt: "¿Qué estadio se observa aquí y por qué una sola muestra negativa NO excluye la infección?",
          options: [
            "Trofozoíto móvil; siempre se excreta de forma continua",
            "Quiste de Giardia duodenalis; la excreción quística en heces es intermitente, por lo que una serie de 3 días alternos eleva la sensibilidad (~94 %)",
            "Huevo de helminto; solo aparece en cinta perianal",
            "Ooquiste coccidio; solo se detecta en esputo"
          ],
          correct: 1,
          explanation: "Se observa un <strong>quiste ovalado de <em>G. duodenalis</em></strong> (estadio infectante y diagnóstico en heces formadas). Debido a la eliminación intermitente, 3 muestras en días alternos multiplican la sensibilidad acumulada.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "3 · Indicación y Limitación Crítica del Método",
          prompt: "¿Qué inconveniente ocurre si se utiliza Lugol demasiado concentrado (sin diluir) o si se aplica sobre el único campo disponible en diarrea aguda?",
          options: [
            "Aumenta la velocidad de nado de los trofozoítos",
            "Oscurece en exceso los detritos (impidiendo ver detalles nucleares) y destruye de forma irreversible la motilidad de los trofozoítos",
            "Hace flotar los huevos pesados de Fasciola",
            "Disuelve las paredes de quitina de los quistes"
          ],
          correct: 1,
          explanation: "El Lugol fuerte sobretiñe y oscurece el campo; además, como agente oxidante, <strong>mata toda motilidad</strong> — por eso siempre se examina primero el campo en salina 0.85 % y después el campo con Lugol diluido 1:5.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "4 · Criterio Morfológico Confirmatorio e Informe",
          prompt: "¿Qué estructuras internas del quiste ovalado (8–14 µm) confirman su identificación en el reporte de laboratorio?",
          options: [
            "Pared lisa refringente separada del citoplasma, 2 a 4 núcleos en un polo, axonema central longitudinal y cuerpos medianos curvos",
            "8 núcleos con cuerpos cromatoidales astillados en aguja",
            "Eritrocitos fagocitados en su interior",
            "Una larva rabditiforme móvil"
          ],
          correct: 0,
          explanation: "El quiste de <em>Giardia</em> es ovalado (8–14 × 7–10 µm), con pared bien definida, hasta 4 núcleos polares, restos flagelares/axonema central y cuerpos medianos en coma/garra.",
          cites: ["1", "3", "4"]
        }
      ]
    },
    {
      id: "sim-t03",
      code: "DX-03",
      bank: "tecnicas",
      bankLabel: "Bloque 2 · Técnicas y CPS",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/eh_quiste_mad.png",
      blindHint: "Quiste ligero de protozoario intestinal (12–15 µm) apto para concentración en solución salina de alta gravedad específica (ρ = 1.180 g/mL).",
      revealSpecies: "Flotación de Faust (ZnSO₄ ρ = 1.180) · Quiste maduro de E. histolytica/E. dispar",
      revealStage: "Quiste maduro tetranucleado (10–20 µm, densidad 1.050–1.150 g/mL)",
      revealMethod: "Principio de Flotación de Faust + contraste morfológico · CDC DPDx [4]",
      targetSlideId: "tecnicas-dx02",
      questions: [
        {
          axis: "1 · Reconocimiento de Técnica y Fundamento",
          prompt: "¿Por qué la técnica de Faust con sulfato de zinc (ZnSO₄) logra concentrar este quiste en la película superficial (menisco)?",
          options: [
            "Porque el quiste tiene menor gravedad específica (1.050–1.150 g/mL) que la solución de ZnSO₄ ajustada a ρ = 1.180 g/mL (1.200 en formol), flotando mientras los detritos pesados sedimentan",
            "Porque el ZnSO₄ disuelve las grasas formando 4 capas y deposita el quiste en el fondo",
            "Porque el ZnSO₄ aclara ópticamente la muestra por glicerina",
            "Porque es un medio isotónico que atrae quistes por termotropismo"
          ],
          correct: 0,
          explanation: "La <strong>flotación de Faust</strong> se basa en diferencia de densidad: los elementos con ρ < 1.180 g/mL ascienden al menisco limpio tras centrifugar a ≈500 ×g, mientras los detritos densos (ρ > 1.180) sedimentan.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Estadios Observables en Muestras y CPS",
          prompt: "¿Qué estadios recupera excelentemente la flotación de Faust y cuál es el tiempo máximo de lectura antes de que se deformen?",
          options: [
            "Recupera trofozoítos móviles y huevos de Fasciola; se puede leer hasta 24 h después",
            "Recupera quistes de protozoarios (Giardia, Entamoeba) y huevos ligeros; debe leerse en <20–30 min antes de que la hiperosmolaridad colapse los quistes (plasmólisis)",
            "Solo recupera ooquistes de Cryptosporidium; lectura obligatoria en 30–60 min",
            "Recupera únicamente larvas L1 vivas de Strongyloides en 4 h"
          ],
          correct: 1,
          explanation: "Faust ofrece campos sumamente limpios para quistes y huevos ligeros, pero el ZnSO₄ hiperosmolar provoca <strong>colapso osmótico/plasmólisis</strong> de los quistes si la lectura excede <strong>20–30 minutos</strong>.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "3 · Indicación y Limitación Crítica del Método",
          prompt: "¿Qué parásitos y estadios se PIERDEN o DESTRUYEN sistemáticamente si se emplea flotación de Faust?",
          options: [
            "Se pierden huevos pesados/operculados (Fasciola, Paragonimus, Taenia, Ascaris infértil, con ρ > 1.180) y se lisan todos los trofozoítos",
            "Se pierden quistes de Giardia duodenalis",
            "Se destruyen los huevos de Trichuris trichiura únicamente",
            "No tiene limitaciones; es el método universal del CDC"
          ],
          correct: 0,
          explanation: "En Faust los huevos densos/operculados (<em>Fasciola</em>, <em>Paragonimus</em>, <em>Ascaris</em> infértil, <em>Taenia</em>) sedimentan y se descartan con el fondo, y los <strong>trofozoítos se lisan</strong> por choque osmótico.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "4 · Criterio Morfológico Confirmatorio e Informe",
          prompt: "Al observar este quiste maduro con 4 núcleos de cariosoma central puntiforme y cromatina periférica fina sin trofozoítos hematófagos, ¿cómo debe reportarse?",
          options: [
            "Reportar definitivamente 'Entamoeba coli' por tener 4 núcleos",
            "Reportar 'Quistes del complejo Entamoeba histolytica/E. dispar' y sugerir ELISA Gal/GalNAc o PCR para definir especie",
            "Reportar 'Entamoeba histolytica patógena confirmada' únicamente por el quiste",
            "Reportar 'Blastocystis sp. forma vacuolar'"
          ],
          correct: 1,
          explanation: "Al microscopio óptico los quistes maduros de 4 núcleos de <em>E. histolytica</em>, <em>E. dispar</em> y <em>E. moshkovskii</em> son indistinguibles; el informe responsable debe consignar <strong>complejo <em>E. histolytica/E. dispar</em></strong>.",
          cites: ["1", "2", "4"]
        }
      ]
    },
    {
      id: "sim-t04",
      code: "DX-04",
      bank: "tecnicas",
      bankLabel: "Bloque 2 · Técnicas y CPS",
      group: "nematodos",
      groupLabel: "Nematodos",
      imgSrc: "assets/al_huevo_infertil.png",
      blindHint: "Huevo alargado y pesado (85–95 µm) recuperado del fondo del tubo cónico tras centrifugación en 4 capas con formol y solvente orgánico (40×).",
      revealSpecies: "Sedimentación de Ritchie · Huevo infértil de Ascaris lumbricoides",
      revealStage: "Huevo infértil alargado (85–95 × 43–47 µm) con cubierta mamelonada irregular y gránulos refringentes",
      revealMethod: "Concentración por Sedimentación de Ritchie (Formol 10 % – Acetato de Etilo) · CDC DPDx [4]",
      targetSlideId: "tecnicas-dx03",
      questions: [
        {
          axis: "1 · Reconocimiento de Técnica y Fundamento",
          prompt: "¿Qué método de concentración recupera este huevo pesado en el sedimento del fondo y qué función cumplen sus dos reactivos principales?",
          options: [
            "Sedimentación de Ritchie: formol al 10 % fija/inactiva y acetato de etilo (o éter) disuelve grasas formando un tapón lipídico descartable tras 500 ×g × 10 min",
            "Flotación de Faust: ZnSO₄ ρ = 1.180 lo hace ascender al menisco",
            "Método de Baermann: migra por termotropismo en agua a 40 °C",
            "Tinción tricrómica: cromótropo 2R lo concentra en PVA"
          ],
          correct: 0,
          explanation: "La <strong>sedimentación de Ritchie</strong> (formol 10 % – acetato de etilo) NO selecciona por densidad: concentra en el fondo (4.ª capa) TODOS los huevos pesados/operculados, ligeros, quistes, larvas y ooquistes.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Estadios Observables en Muestras y CPS",
          prompt: "¿Qué estadio específico de Ascaris lumbricoides se observa y qué indica sobre los parásitos presentes en el intestino del paciente?",
          options: [
            "Huevo fértil decorticado; indica infección mixta de machos y hembras",
            "Huevo infértil (85–95 µm, alargado, lleno de gránulos refringentes desorganizados); indica presencia de hembras no fecundadas (o ausencia de machos)",
            "Huevo de Fasciola hepatica; indica obstrucción biliar",
            "Proglótido grávido; indica teniasis intestinal"
          ],
          correct: 1,
          explanation: "El <strong>huevo infértil de <em>Ascaris</em></strong> es más largo y estrecho (85–95 µm), de pared delgada con mamelones irregulares y contenido granuloso sin embrión; aparece cuando solo hay hembras o hembras no fecundadas.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "3 · Indicación y Limitación Crítica del Método",
          prompt: "¿Cuál es la principal ventaja de Ritchie frente a Faust y cuál es su principal limitación respecto a protozoarios?",
          options: [
            "Ventaja: es el método universal del CDC (recupera huevos pesados/operculados y ooquistes); limitación: el formol mata/destruye trofozoítos móviles y deja un sedimento con más detritos",
            "Ventaja: preserva trofozoítos vivos en movimiento; limitación: no recupera huevos de Fasciola",
            "Ventaja: cuantifica exactamente HPG × 24; limitación: destruye huevos de Trichuris",
            "Ventaja: sustituye al método de Graham en Enterobius"
          ],
          correct: 0,
          explanation: "Ritchie es el estándar universal del CDC porque no descarta por densidad (recupera <em>Fasciola</em>, <em>Paragonimus</em>, <em>Taenia</em>, <em>Ascaris</em> infértil y coccidios), pero fija y mata trofozoítos y genera un campo más sucio que Faust.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "4 · Criterio Morfológico Confirmatorio e Informe",
          prompt: "¿Por qué el acetato de etilo se prefiere actualmente al éter dietílico en el protocolo de Ritchie?",
          options: [
            "Porque aumenta la densidad a 1.250 g/mL",
            "Porque ofrece idéntica extracción de grasas con menor volatilidad e inflamabilidad (mayor bioseguridad en laboratorio)",
            "Porque tiñe automáticamente los núcleos de rojo-púrpura",
            "Porque mantiene vivos los trofozoítos de E. histolytica"
          ],
          correct: 1,
          explanation: "El <strong>acetato de etilo</strong> reemplaza al éter dietílico en la mayoría de los laboratorios actuales porque reduce drásticamente el riesgo de explosión/incendio manteniendo la misma eficacia desengrasante.",
          cites: ["1", "3", "4"]
        }
      ]
    },
    {
      id: "sim-t05",
      code: "DX-05",
      bank: "tecnicas",
      bankLabel: "Bloque 2 · Técnicas y CPS",
      group: "nematodos",
      groupLabel: "Nematodos",
      imgSrc: "assets/ev_huevos_grupo.png",
      blindHint: "Múltiples huevos incoloros asimétricos capturados sobre una película adhesiva transparente extendida sobre portaobjetos (10×–40×).",
      revealSpecies: "Método de Cinta Adhesiva Perianal de Graham · Enterobius vermicularis",
      revealStage: "Acumulación de huevos en 'D' embrionados (50–60 × 20–30 µm)",
      revealMethod: "Cinta adhesiva 100 % transparente perianal de Graham · CDC DPDx [4]",
      targetSlideId: "tecnicas-dx04",
      questions: [
        {
          axis: "1 · Reconocimiento de Técnica y Fundamento",
          prompt: "¿Qué técnica diagnóstica produjo esta preparación y por qué se aplica en piel perianal en lugar de analizar heces?",
          options: [
            "Método de Graham: la hembra grávida de E. vermicularis migra de noche a los pliegues perianales para oviponer (NO ovipone en la luz intestinal)",
            "Kato-Katz: la glicerina aclara el frotis de 41.7 mg",
            "Sedimentación de Ritchie: el formol fija la cinta",
            "Flotación de Faust: el pegamento flota en ZnSO₄"
          ],
          correct: 0,
          explanation: "El <strong>método de Graham</strong> captura mecánicamente con cinta adhesiva 100 % transparente los huevos depositados por la hembra nocturna sobre los pliegues perianales.",
          cites: ["1", "2", "4"]
        },
        {
          axis: "2 · Estadios Observables en Muestras y CPS",
          prompt: "¿Cuál es la sensibilidad aproximada de 1 toma versus 3 tomas en días consecutivos con este método frente al CPS convencional?",
          options: [
            "CPS convencional ~95 %; Graham 1 día ~10 %",
            "Graham 1 día ≈50 %, 3 días consecutivos ≈90 % (5–6 días ≈99 %); el CPS de rutina falla en 85–95 % de los casos",
            "Graham 1 día 100 %; nunca requiere repetición",
            "Solo detecta larvas filariformes L3"
          ],
          correct: 1,
          explanation: "Una toma aislada de Graham detecta ~50 %, mientras que <strong>3 tomas en mañanas consecutivas alcanzan ~90 %</strong> (frente a <15 % del CPS fecal rutinario).",
          cites: ["1", "3", "4"]
        },
        {
          axis: "3 · Indicación y Limitación Crítica del Método",
          prompt: "¿Qué dos errores preanalíticos invalidan por completo la lectura de esta muestra y qué precaución de bioseguridad es obligatoria?",
          options: [
            "Bañarse/defecar antes de la toma o usar cinta opaca/mate; además los huevos embrionan en 4–6 h y son inmediatamente INFECTANTES al manipular la laminilla",
            "Tomar la muestra en ayunas antes del baño; los huevos requieren 3 semanas en suelo para ser infectantes",
            "Usar cinta transparente sobre abatelenguas; no existe riesgo de contagio",
            "Aplicar 1 gota de tolueno/xilol para aclarar detritos"
          ],
          correct: 0,
          explanation: "El baño o la evacuación arrastran los huevos y la cinta opaca/translúcida impide verlos al microscopio. Como embrionan en 4–6 h, las laminillas son <strong>altamente infectantes</strong> (usar guantes y descartar de forma segura).",
          cites: ["1", "3", "4"]
        },
        {
          axis: "4 · Criterio Morfológico Confirmatorio e Informe",
          prompt: "Además de Enterobius vermicularis, ¿qué otro parásito puede hallarse ocasionalmente en la cinta de Graham?",
          options: [
            "Huevos radiados de Taenia spp. (especialmente T. saginata por salida activa de proglótidos)",
            "Trofozoítos de Plasmodium vivax",
            "Ooquistes de Toxoplasma gondii",
            "Amastigotes de Leishmania mexicana"
          ],
          correct: 0,
          explanation: "Los huevos de <em>Taenia</em> spp. (sobre todo <em>T. saginata</em>, cuyos proglótidos reptan activamente a través del esfínter anal) pueden quedar adheridos a la región perianal y recuperarse en la cinta de Graham.",
          cites: ["3", "4"]
        }
      ]
    },
    {
      id: "sim-t06",
      code: "DX-06",
      bank: "tecnicas",
      bankLabel: "Bloque 2 · Técnicas y CPS",
      group: "nematodos",
      groupLabel: "Nematodos",
      imgSrc: "assets/al_huevo_fertil.png",
      blindHint: "Evaluación cuantitativa OMS de geohelmintiasis en frotis grueso calibrado (plantilla 41.7 mg) con celofán embebido en glicerina–verde de malaquita (10×/40×).",
      revealSpecies: "Técnica Cuantitativa de Kato-Katz · Huevo fértil de Ascaris lumbricoides",
      revealStage: "Cálculo cuantitativo HPG = huevos contados × 24 (umbrales OMS)",
      revealMethod: "Frotis grueso cuantitativo de Kato-Katz (41.7 mg) · CDC DPDx [4]",
      targetSlideId: "tecnicas-dx05",
      questions: [
        {
          axis: "1 · Reconocimiento de Técnica y Fundamento",
          prompt: "En la técnica de Kato-Katz (plantilla de 41.7 mg), ¿qué función cumple la glicerina con verde de malaquita y qué fórmula convierte el conteo a HPG?",
          options: [
            "La glicerina aclara los detritos fecales igualando índices de refracción, el verde de malaquita reduce el brillo y HPG = huevos contados × 24 (1000 ÷ 41.7)",
            "La glicerina hace flotar los huevos al menisco y HPG = huevos × 10",
            "Fija los trofozoítos de protozoarios y HPG = huevos × 100",
            "Lisa eritrocitos osmóticamente y HPG = huevos × 40"
          ],
          correct: 0,
          explanation: "La plantilla calibrada de 41.7 mg fija el factor multiplicador en <strong>× 24</strong> (1000 / 41.7 = 24), mientras la glicerina higroscópica vuelve translúcidos los detritos y el verde de malaquita al 3 % brinda contraste óptico.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Estadios Observables en Muestras y CPS",
          prompt: "Si en una plantilla de 41.7 mg se cuentan exactamente 87 huevos de un geohelminto (87 × 24 = 2,088 HPG), ¿cómo clasifica la OMS esta intensidad?",
          options: [
            "Grave tanto para Ascaris como para uncinarias",
            "Leve si es Ascaris lumbricoides (1–4,999 HPG; grave ≥50,000), pero Moderada si son uncinarias (2,000–3,999 HPG; grave ≥4,000)",
            "Negativa en todas las especies",
            "Grave exclusivamente para Ascaris (umbral ≥400 HPG)"
          ],
          correct: 1,
          explanation: "Los umbrales OMS varían según la fecundidad diaria de cada especie: grave en <em>Ascaris</em> ≥50,000 HPG, <em>Trichuris</em> ≥10,000 HPG, uncinarias ≥4,000 HPG y <em>S. mansoni</em> ≥400 HPG. Por ello 2,088 HPG es leve en <em>Ascaris</em> pero moderada en uncinarias.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "3 · Indicación y Limitación Crítica del Método",
          prompt: "¿Cuál es la ventana crítica de lectura para huevos de uncinarias en Kato-Katz y qué parásitos NO son aptos para este método?",
          options: [
            "Uncinarias deben leerse entre 30 y 60 min (después la glicerina los sobreaclara y desaparecen); NO sirve para protozoarios, larvas (Strongyloides), Enterobius ni heces líquidas",
            "Uncinarias deben leerse tras 24 h; es ideal para trofozoítos de Giardia",
            "Sirve igual en diarrea acuosa y concentra quistes de Entamoeba",
            "Es el método de elección para Cryptosporidium"
          ],
          correct: 0,
          explanation: "Los huevos de cáscara fina de uncinarias se sobreaclaran y se vuelven <strong>invisibles tras 60 minutos</strong>; además Kato-Katz destruye quistes/trofozoítos de protozoarios y no sirve para heces líquidas ni larvas de <em>Strongyloides</em>.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "4 · Criterio Morfológico Confirmatorio e Informe",
          prompt: "¿Qué aplicaciones epidemiológicas y clínicas justifican el uso del reporte cuantitativo en HPG?",
          options: [
            "Clasificar intensidad poblacional de geohelmintiasis, estimar morbilidad y medir la Tasa de Reducción de Huevos (TRH) para vigilar eficacia/resistencia a antihelmínticos",
            "Identificar especies de Plasmodium en sangre",
            "Distinguir E. histolytica de E. dispar",
            "Determinar la edad gestacional de una toxoplasmosis"
          ],
          correct: 0,
          explanation: "El conteo en HPG permite estratificar la carga parasitaria (leve/moderada/grave OMS) y calcular la tasa de reducción de huevos post-tratamiento en programas de control de geohelmintos.",
          cites: ["1", "3", "4"]
        }
      ]
    },
    {
      id: "sim-t07",
      code: "DX-07",
      bank: "tecnicas",
      bankLabel: "Bloque 2 · Técnicas y CPS",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/cr_ooquiste_kinyoun.png",
      blindHint: "Frotis de sedimento fecal (Ritchie) procesado con tinción ácido-alcohol resistente en frío (sin calentar) a 100× inmersión.",
      revealSpecies: "Tinción de Kinyoun / ZN Modificado · Cryptosporidium spp.",
      revealStage: "Ooquistes esféricos rojo-magenta (4.2–5.4 µm) sobre fondo contrastado",
      revealMethod: "Tinción de Kinyoun modificada (en frío) · CDC DPDx [4]",
      targetSlideId: "tecnicas-dx06",
      questions: [
        {
          axis: "1 · Reconocimiento de Técnica y Fundamento",
          prompt: "¿En qué difiere la tinción de Kinyoun del Ziehl-Neelsen clásico y qué componente de la pared retiene la carbolfucsina?",
          options: [
            "Kinyoun tiñe en frío (sin calentar, mayor concentración de fucsina/fenol) y emplea decolorante suave (H₂SO₄ 10 % en etanol o 1–3 % acuoso); retiene fucsina por su pared rica en lípidos/ceras (NO ácidos micólicos)",
            "Kinyoun requiere hervir el portaobjetos 10 min para teñir ácidos micólicos del ooquiste",
            "Kinyoun utiliza cromótropo 2R y verde luz sin ácido sulfúrico",
            "Kinyoun lisa los ooquistes con metanol para liberar esporozoítos"
          ],
          correct: 0,
          explanation: "La tinción de <strong>Kinyoun</strong> actúa en frío sin calor y usa un ácido más suave que el HCl-alcohol micobacteriano; la ácido-alcohol resistencia coccidia proviene de su <strong>pared lipídica/cérea</strong> (no ácidos micólicos).",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Estadios Observables en Muestras y CPS",
          prompt: "¿Por qué los ooquistes de Cryptosporidium suelen pasar inadvertidos en el CPS directo y en la tinción tricrómica habitual?",
          options: [
            "Porque miden 140 µm y se rompen en la pipeta",
            "Porque son diminutos (4.2–5.4 µm), transparentes en fresco y no se tiñen bien con Lugol ni tricrómica; exigen concentración (Ritchie) + Kinyoun/ZN modificado o ICT/PCR",
            "Porque solo se encuentran en sangre periférica",
            "Porque se eliminan exclusivamente por vía perianal nocturna"
          ],
          correct: 1,
          explanation: "Su tamaño minúsculo (similar a levaduras) y nula afinidad por Lugol/tricrómica obligan a solicitar específicamente <strong>Kinyoun/ZN modificado</strong> (o coproantígeno/PCR) ante diarrea acuosa persistente o inmunocompromiso.",
          cites: ["1", "2", "4"]
        },
        {
          axis: "3 · Indicación y Limitación Crítica del Método",
          prompt: "¿Qué grave error técnico ocurre si se usa HCl-alcohol fuerte (3 % del ZN de Mycobacterium) o si se aplica ZN en esputo sospechando paragonimiasis?",
          options: [
            "El HCl-alcohol fuerte decolora los ooquistes dando falsos negativos; en esputo, el ZN DESTRUYE los huevos de Paragonimus mexicanus",
            "Mejora la visualización de los huevos de Paragonimus",
            "Convierte los ooquistes de Cryptosporidium en autofluorescentes",
            "No produce ninguna alteración en ninguno de los dos casos"
          ],
          correct: 0,
          explanation: "Un decolorante demasiado fuerte remueve el colorante de los ooquistes coccidios, y en muestras de esputo la tinción de <strong>Ziehl-Neelsen destruye los huevos de <em>Paragonimus</em></strong>.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "4 · Criterio Morfológico Confirmatorio e Informe",
          prompt: "¿Qué combinación de diámetro (con micrómetro ocular) y fluorescencia UV distingue los 3 coccidios intestinales humanos?",
          options: [
            "Cryptosporidium 4.2–5.4 µm (UV−) · Cyclospora 8–10 µm (tinción variable, UV+) · Cystoisospora belli 25–30 µm ovalado con 2 esporoblastos (UV+)",
            "Cryptosporidium 25–30 µm (UV+) · Cyclospora 4–5 µm (UV−) · C. belli 8–10 µm",
            "Todos miden exactamente 5 µm y se distinguen solo por PCR",
            "Ningún coccidio presenta autofluorescencia bajo luz UV"
          ],
          correct: 0,
          explanation: "El micrómetro ocular es indispensable: <em>Cryptosporidium</em> (4.2–5.4 µm, rojo uniforme, <strong>no autofluoresce</strong>), <em>Cyclospora</em> (8–10 µm, variable, <strong>autofluoresce UV</strong>) y <em>C. belli</em> (25–30 µm, ovalado, <strong>autofluoresce UV</strong>).",
          cites: ["2", "4"]
        }
      ]
    },
    {
      id: "sim-t08",
      code: "DX-08",
      bank: "tecnicas",
      bankLabel: "Bloque 2 · Técnicas y CPS",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/eh_quiste_inm.png",
      blindHint: "Frotis fecal permanente fijado en PVA y observado con objetivo de inmersión (100×): citoplasma verde-azulado con núcleos y barra interna teñidos de rojo-púrpura.",
      revealSpecies: "Tinción Tricrómica de Wheatley (PVA) · Quiste inmaduro de E. histolytica/E. dispar",
      revealStage: "Quiste inmaduro (2 núcleos con cariosoma central + cuerpo cromatoidal de extremos romos)",
      revealMethod: "Tinción Tricrómica de Wheatley / Gomori sobre PVA · CDC DPDx [4]",
      targetSlideId: "tecnicas-dx07",
      questions: [
        {
          axis: "1 · Reconocimiento de Técnica y Fundamento",
          prompt: "¿Qué tinción permanente se empleó y qué colorantes producen el contraste rojo-púrpura nuclear sobre citoplasma verde-azul?",
          options: [
            "Tinción Tricrómica de Wheatley/Gomori: cromótropo 2R (núcleos, cariosomas y barras rojo-púrpura) + verde luz/rápido (citoplasma verde-azul) + ácido fosfotúngstico",
            "Tinción de Kinyoun: carbolfucsina + azul de metileno",
            "Tinción de Giemsa: eosina + azul de metileno a pH 7.2",
            "Montaje húmedo con Lugol al 1 %"
          ],
          correct: 0,
          explanation: "La <strong>tinción tricrómica de Wheatley</strong> (estándar de oro CDC para protozoarios intestinales) combina cromótropo 2R y verde luz en medio fosfotúngstico-acético, resaltando con máxima nitidez la arquitectura nuclear.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Estadios Observables en Muestras y CPS",
          prompt: "¿Qué preservador fecal se requiere obligatoriamente para preservar trofozoítos delicados antes de esta tinción?",
          options: [
            "Alcohol polivinílico (PVA), fijador de Schaudinn o SAF",
            "Agua destilada refrigerada a 4 °C",
            "Sulfato de zinc al 33 %",
            "Solución de glicerina al 50 %"
          ],
          correct: 0,
          explanation: "Las muestras destinadas a tricrómica deben fijarse de inmediato en <strong>PVA</strong>, Schaudinn o SAF para preservar fielmente tanto trofozoítos frágiles (p. ej. <em>Dientamoeba</em>, amebas) como quistes.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "3 · Indicación y Limitación Crítica del Método",
          prompt: "¿Para qué dos grupos parasitarios es INADECUADA la tinción tricrómica de Wheatley?",
          options: [
            "Para huevos de helmintos (se sobrecolorean y deforman) y ooquistes de Cryptosporidium (no se tiñen adecuadamente)",
            "Para trofozoítos de Giardia duodenalis y amebas intestinales",
            "Para diferenciar Entamoeba coli de Endolimax nana",
            "Para detectar cuerpos cromatoidales y eritrofagocitosis"
          ],
          correct: 0,
          explanation: "La tricrómica es exclusivamente el estándar de oro para <strong>protozoarios intestinales</strong> (amebas y flagelados); los huevos de helmintos se deforman/oscurecen y <em>Cryptosporidium</em> exige Kinyoun/ZN modificado.",
          cites: ["1", "4"]
        },
        {
          axis: "4 · Criterio Morfológico Confirmatorio e Informe",
          prompt: "¿Cómo distinguen la morfología de los cuerpos cromatoidales (barra roja) y del cariosoma a este quiste frente a Entamoeba coli?",
          options: [
            "Complejo E. histolytica/E. dispar: barras cromatoidales con EXTREMOS ROMOS/REDONDEADOS y cariosoma central puntiforme; E. coli: cuerpos ASTILLADOS en aguja y cariosoma grande excéntrico",
            "E. histolytica tiene cuerpos astillados y 8 núcleos; E. coli tiene barras romas y 4 núcleos",
            "Ambos tienen exactamente el mismo cariosoma y cuerpos cromatoidales",
            "Los cuerpos cromatoidales solo existen en Giardia duodenalis"
          ],
          correct: 0,
          explanation: "La barra cromatoidal en forma de cigarro con <strong>extremos romos</strong> (junto con el cariosoma central puntiforme y cromatina periférica fina) diferencia claramente al complejo <em>E. histolytica/E. dispar</em> de <em>E. coli</em> (astillados, cariosoma excéntrico, 8 núcleos).",
          cites: ["1", "3", "4"]
        }
      ]
    },
    {
      id: "sim-t09",
      code: "DX-09",
      bank: "tecnicas",
      bankLabel: "Bloque 2 · Técnicas y CPS",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/gd_quiste_tricromica.png",
      blindHint: "Frotis permanente fecal en PVA teñido con tricrómica (100×): quiste ovalado con pared retraída, fibrillas internas longitudinales y núcleos polares.",
      revealSpecies: "Tinción Tricrómica (PVA) + Correlación Coproantígeno · Quiste de Giardia duodenalis",
      revealStage: "Quiste ovalado (8–14 µm) con axonema, cuerpos medianos y retracción periquística",
      revealMethod: "Tinción Tricrómica de Wheatley en PVA · CDC DPDx [4]",
      targetSlideId: "tecnicas-dx07",
      questions: [
        {
          axis: "1 · Reconocimiento de Técnica y Fundamento",
          prompt: "¿Qué preparación permanente permite observar con tanta definición el axonema, los cuerpos medianos y el halo claro por retracción en este quiste?",
          options: [
            "Tinción Tricrómica de Wheatley sobre muestra fijada en PVA (examen obligatorio en inmersión 100× revisando ≥300 campos)",
            "Examen en fresco con solución salina a 10×",
            "Frotis grueso de Kato-Katz con glicerina",
            "Cinta adhesiva perianal de Graham"
          ],
          correct: 0,
          explanation: "La tricrómica sobre PVA examinada a <strong>100×</strong> proporciona un registro permanente archivable con resolución subcelular de núcleos, axonemas y cuerpos medianos.",
          cites: ["1", "4"]
        },
        {
          axis: "2 · Estadios Observables en Muestras y CPS",
          prompt: "Si se desea complementar la microscopía con ELISA de coproantígeno GSA-65 para Giardia duodenalis, ¿en qué tipo de muestra debe solicitarse?",
          options: [
            "En heces fijadas en formol al 10 % exclusivamente",
            "En heces frescas o congeladas SIN formol (el formol desnaturaliza epítopos en la mayoría de kits ELISA Ag)",
            "En suero sanguíneo con EDTA",
            "En líquido cefalorraquídeo"
          ],
          correct: 1,
          explanation: "El coproantígeno <strong>GSA-65</strong> (65 kDa, específico de <em>Giardia duodenalis</em>, NO de <em>Cryptosporidium</em>) se detecta por ELISA/ICT preferentemente en <strong>heces frescas o congeladas sin formol</strong>.",
          cites: ["1", "2", "4"]
        },
        {
          axis: "3 · Indicación y Limitación Crítica del Método",
          prompt: "¿Cuál es una trampa frecuente al evaluar la respuesta clínica y de laboratorio en una giardiasis intestinal?",
          options: [
            "Esperar eosinofilia sanguínea marcada (>500/µL), cuando los protozoarios luminales como Giardia NO suelen elevar eosinófilos",
            "Solicitar 3 muestras seriadas en días alternos",
            "Utilizar flotación de Faust para concentrar sus quistes",
            "Complementar con ELISA GSA-65 cuando el CPS es negativo"
          ],
          correct: 0,
          explanation: "La <strong>eosinofilia periférica</strong> es característica de helmintos con migración tisular (<em>Ascaris</em>, <em>Fasciola</em>, <em>Paragonimus</em>, <em>Strongyloides</em>), pero suele estar <strong>ausente</strong> en protozoarios luminales como <em>Giardia</em> o <em>E. histolytica</em>.",
          cites: ["1", "2", "3"]
        },
        {
          axis: "4 · Criterio Morfológico Confirmatorio e Informe",
          prompt: "¿Qué rasgos microscópicos distinguen este quiste (8–14 µm) de un quiste maduro de Entamoeba histolytica (12–15 µm)?",
          options: [
            "Forma ovalada, presencia de axonema/fibrillas flagelares longitudinales, cuerpos medianos curvos y núcleos agrupados en un polo (vs. forma esférica con 4 núcleos en rueda de carreta sin flagelos en E. histolytica)",
            "Tamaño gigante de 50 µm con macronúcleo arriñonado",
            "Presencia de eritrocitos fagocitados",
            "Cubierta mamelonada pardo-dorada"
          ],
          correct: 0,
          explanation: "La morfología <strong>ovalada</strong> junto con las <strong>fibrillas axonemales longitudinales</strong> y cuerpos medianos confirman inequívocamente el quiste de <em>Giardia duodenalis</em>.",
          cites: ["1", "3", "4"]
        }
      ]
    },
    {
      id: "sim-t10",
      code: "DX-10",
      bank: "tecnicas",
      bankLabel: "Bloque 2 · Técnicas y CPS",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/pv_esquizonte.png",
      blindHint: "Extensión sanguínea en monocapa fijada con metanol absoluto y teñida con Giemsa tamponado pH 7.2 (100× inmersión).",
      revealSpecies: "Frotis Delgado y Gota Gruesa (Giemsa pH 7.2) · Esquizonte de Plasmodium vivax",
      revealStage: "Esquizonte maduro con 12–24 merozoítos y pigmento hemozoína en eritrocito agrandado",
      revealMethod: "Frotis sanguíneo delgado con Giemsa pH 7.2 · CDC DPDx [4]",
      targetSlideId: "tecnicas-dx08",
      questions: [
        {
          axis: "1 · Reconocimiento de Técnica y Fundamento",
          prompt: "¿Por qué el frotis delgado SÍ se fija con metanol absoluto mientras que la gota gruesa en el mismo portaobjetos NO debe fijarse?",
          options: [
            "El metanol fija la monocapa del frotis delgado preservando los eritrocitos intactos (identifica especie); la gota gruesa sin fijar sufre deshemoglobinización osmótica concentrando 20–40× más sangre (detecta y cuantifica)",
            "El metanol lisa los eritrocitos del frotis delgado y fija la gota gruesa",
            "La gota gruesa se fija con formol al 10 % para ver puntos de Schüffner",
            "Ambos deben fijarse con metanol durante 5 minutos"
          ],
          correct: 0,
          explanation: "La fijación selectiva es la base del diagnóstico de malaria: <strong>gota gruesa SIN metanol</strong> (lisis osmótica, 20–40× sensibilidad) + <strong>frotis delgado CON metanol</strong> (GR intactos para especie y % parasitemia).",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Estadios Observables en Muestras y CPS",
          prompt: "¿Qué estadio específico de Plasmodium vivax se observa llenando el eritrocito agrandado y qué ocurre al romperse?",
          options: [
            "Trofozoíto joven en anillo simple",
            "Esquizonte maduro con 12–24 merozoítos y cúmulo de pigmento hemozoína; su ruptura sincrónica cada 48 h desencadena el paroxismo febril terciano",
            "Hipnozoíto hepático circulante en sangre periférica",
            "Tripomastigote sanguíneo en 'C'"
          ],
          correct: 1,
          explanation: "El <strong>esquizonte maduro</strong> de <em>P. vivax</em> contiene 12–24 merozoítos rodeando un cúmulo de hemozoína pardo-dorada; la ruptura esquizogónica libera merozoítos y pirógenos cada 48 h (fiebre terciana benigna).",
          cites: ["1", "2", "4"]
        },
        {
          axis: "3 · Indicación y Limitación Crítica del Método",
          prompt: "¿Por qué el pH del tampón Giemsa debe ajustarse exactamente a 7.2 y qué ocurre si la sangre en EDTA se demora >1 hora?",
          options: [
            "El pH 7.2 es indispensable para revelar las granulaciones de Schüffner; el EDTA prolongado (>1 h) distorsiona los eritrocitos y induce exflagelación/artefactos",
            "El pH ácido (5.0) resalta mejor Schüffner y el EDTA preserva indefinidamente la morfología por 72 h",
            "El pH no influye en la tinción de Giemsa",
            "La sangre debe anticoagularse con formol al 10 %"
          ],
          correct: 0,
          explanation: "Un pH ácido (<6.8) oculta las granulaciones de Schüffner; el tampón fosfato a <strong>pH 7.2</strong> y el procesamiento de sangre capilar o EDTA en <strong><1 hora</strong> son críticos para un diagnóstico de especie fiable.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "4 · Criterio Morfológico Confirmatorio e Informe",
          prompt: "¿Qué elementos obligatorios debe incluir el informe de laboratorio de malaria positiva?",
          options: [
            "Especie exacta (P. vivax vs. P. falciparum — urgencia médica), estadios observados y cuantificación de parasitemia (parásitos/µL o % de GR parasitados)",
            "Solo 'Hemoparásitos positivos' sin especificar especie",
            "Conteo en huevos por gramo (HPG × 24)",
            "Resultado de cinta de Graham"
          ],
          correct: 0,
          explanation: "Informar la <strong>especie exacta</strong> (descartando infección mixta con <em>P. falciparum</em>) y la <strong>densidad parasitaria</strong> guía la elección del fármaco, el tamizaje G6PD para primaquina y el seguimiento terapéutico.",
          cites: ["1", "2", "4"]
        }
      ]
    },
    {
      id: "sim-t11",
      code: "DX-11",
      bank: "tecnicas",
      bankLabel: "Bloque 2 · Técnicas y CPS",
      group: "cestodos",
      groupLabel: "Cestodos",
      imgSrc: "assets/ts_huevo.png",
      blindHint: "Huevo esférico de 30–35 µm con cubierta gruesa parda de estriación radial recuperado por sedimentación fecal (40×).",
      revealSpecies: "CPS (Ritchie) + Morfología de Cestodos · Huevo de Taenia spp.",
      revealStage: "Huevo esférico (30–35 µm) con embrióforo radiado y oncosfera hexacanta (6 ganchos)",
      revealMethod: "Sedimentación de Ritchie / Examen directo en fresco · CDC DPDx [4]",
      targetSlideId: "teoria-c01",
      questions: [
        {
          axis: "1 · Reconocimiento de Técnica y Fundamento",
          prompt: "¿Qué método de concentración fecal tiene mayor rendimiento para recuperar este huevo y por qué falla con frecuencia la flotación de Faust?",
          options: [
            "Sedimentación de Ritchie (no depende de densidad); los huevos de Taenia son relativamente densos y su recuperación en flotación de Faust es baja/inconstante",
            "Flotación de Faust siempre recupera el 100 % de los huevos de Taenia",
            "Tinción de Kinyoun en esputo",
            "Gota gruesa sanguínea"
          ],
          correct: 0,
          explanation: "Los huevos de <em>Taenia</em> spp. tienen cubierta gruesa queratinizada (embrióforo) de alta densidad; la <strong>sedimentación de Ritchie</strong> (o Kato-Katz / Graham perianal complementario) supera consistentemente a Faust.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "2 · Estadios Observables en Muestras y CPS",
          prompt: "¿Cómo debe informarse correctamente al microscopio este hallazgo aislado en un examen coproparasitoscópico?",
          options: [
            "'Huevos de Taenia solium confirmados por el embrióforo radiado'",
            "'Huevos de Taenia spp.' (género únicamente: los huevos de T. solium y T. saginata son morfológicamente idénticos al microscopio)",
            "'Quistes de Taenia solium'",
            "'Huevos de Ascaris lumbricoides decorticados'"
          ],
          correct: 1,
          explanation: "Nunca debe reportarse especie a partir del huevo solo: el informe correcto es <strong>'Huevos de <em>Taenia</em> spp.'</strong>, solicitando proglótidos grávidos, escólex o PCR/coproantígeno específico para diferenciar <em>T. solium</em> de <em>T. saginata</em>.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "3 · Indicación y Limitación Crítica del Método",
          prompt: "¿Qué técnica de laboratorio aplicada sobre el proglótido grávido permite contar las ramas uterinas primarias y cuál es el punto de corte operativo?",
          options: [
            "Aclarado con lactofenol o inyección de tinta china por el poro genital lateral: ≤13 ramas (7–13) = T. solium vs. >12–15 ramas (15–30) = T. saginata",
            "Tinción de Ziehl-Neelsen modificado sobre el proglótido",
            "Centrifugación en ZnSO₄ ρ = 1.180",
            "Conteo de huevos × 24 en Kato-Katz"
          ],
          correct: 0,
          explanation: "El aclarado con <strong>lactofenol</strong> o la inyección de <strong>tinta china</strong> por el poro genital lateral revela el árbol uterino: <strong>≤13 ramas primarias por lado</strong> identifican <em>T. solium</em> frente a <strong>>15 ramas</strong> en <em>T. saginata</em>.",
          cites: ["1", "3", "4"]
        },
        {
          axis: "4 · Criterio Morfológico Confirmatorio e Informe",
          prompt: "¿Qué estructura interna caracteriza a este huevo y qué riesgo inmediato de bioseguridad representa manipularlo?",
          options: [
            "Embrióforo grueso de bloques de queratina con estriación radial que encierra una oncosfera hexacanta (3 pares de ganchos); si es T. solium es INMEDIATAMENTE INFECTANTE (riesgo de cisticercosis)",
            "Opérculo polar sin ganchos; no representa riesgo biológico directo",
            "Larva rabditiforme móvil; solo infecta por vía cutánea",
            "Cuatro núcleos con cariosoma central"
          ],
          correct: 0,
          explanation: "El huevo de <em>Taenia</em> contiene una <strong>oncosfera hexacanta</strong> ya madura; si corresponde a <em>T. solium</em> su ingestión accidental produce <strong>cisticercosis/neurocisticercosis</strong> (extrema precaución en el manejo fecal).",
          cites: ["1", "3", "4"]
        }
      ]
    },
    {
      id: "sim-t12",
      code: "DX-12",
      bank: "tecnicas",
      bankLabel: "Bloque 2 · Técnicas y CPS",
      group: "protozoarios",
      groupLabel: "Protozoarios",
      imgSrc: "assets/ac_quiste_fresco.png",
      blindHint: "Usuario de lentes de contacto con queratitis dolorosa refractaria a antibacterianos; raspado corneal en montaje húmedo / contraste de fases (100×).",
      revealSpecies: "Muestras Extraintestinales (Córnea / LCR) · Quistes de Acanthamoeba spp.",
      revealStage: "Quistes de doble pared (12–25 µm): ectoquiste arrugado + endoquiste estrellado/poligonal",
      revealMethod: "Montaje en fresco / Contraste de fases (confirmable con Calcofluor White, cultivo agar + E. coli o PCR) · CDC DPDx [4]",
      targetSlideId: "teoria-p10",
      questions: [
        {
          axis: "1 · Reconocimiento de Técnica y Fundamento",
          prompt: "¿Qué técnica de microscopía y tinciones especiales resaltan la pared celulósica de estos quistes en raspado corneal o biopsia?",
          options: [
            "Examen en fresco/contraste de fases + blanco de calcoflúor (se une a celulosa/quitina bajo UV), Giemsa/tricrómica, cultivo en agar no nutritivo sembrado con E. coli y PCR",
            "Flotación de Faust en heces con ZnSO₄",
            "Método de Kato-Katz con plantilla de 41.7 mg",
            "Cinta adhesiva perianal de Graham"
          ],
          correct: 0,
          explanation: "En muestras corneales o tejidos, los quistes de <em>Acanthamoeba</em> se visualizan en fresco, con <strong>blanco de calcoflúor</strong> (afinidad por la celulosa del endoquiste), cultivo en agar no nutritivo con tapiz de <em>E. coli</em> y <strong>PCR</strong>.",
          cites: ["1", "2", "4"]
        },
        {
          axis: "2 · Estadios Observables en Muestras y CPS",
          prompt: "¿Qué rasgo biológico diferencia a Acanthamoeba y Balamuthia frente a Naegleria fowleri en los tejidos humanos infectados?",
          options: [
            "Acanthamoeba y Balamuthia forman TANTO trofozoítos como QUISTES en tejidos humanos; Naegleria fowleri solo se encuentra como trofozoíto en tejido cerebral (no forma quistes in vivo)",
            "Solo Naegleria fowleri forma quistes poligonales en el encéfalo",
            "Ninguna ameba de vida libre forma quistes en el ambiente ni en tejidos",
            "Las tres se diagnostican de rutina en exámenes coproparasitoscópicos fecales"
          ],
          correct: 0,
          explanation: "En biopsias de córnea o encéfalo, <em>Acanthamoeba</em> y <em>Balamuthia</em> presentan tanto trofozoítos como quistes tisulares resistentes (lo que dificulta la erradicación terapéutica), mientras que <em>N. fowleri</em> solo aparece como trofozoíto en SNC.",
          cites: ["1", "2", "4"]
        },
        {
          axis: "3 · Indicación y Limitación Crítica del Método",
          prompt: "¿Por qué la tinción de Gram de rutina NO es adecuada para buscar trofozoítos de amebas de vida libre y qué precaución requiere la muestra de LCR?",
          options: [
            "La tinción de Gram lisa/destruye los trofozoítos amebianos y el frío los inmoviliza; el LCR debe examinarse fresco, a temperatura ambiente/tibia y sin refrigerar",
            "El Gram tiñe de azul intenso los acantópodos y mejora la motilidad",
            "El LCR debe congelarse a −20 °C antes del examen directo en fresco",
            "Las amebas de vida libre crecen en agar sangre bacteriológico estándar en 12 h"
          ],
          correct: 0,
          explanation: "Las amebas de vida libre NO crecen en medios bacteriológicos convencionales sin bacterias acompañantes y sus trofozoítos son destruidos por la tinción de Gram o inmovilizados por refrigeración.",
          cites: ["1", "2", "4"]
        },
        {
          axis: "4 · Criterio Morfológico Confirmatorio e Informe",
          prompt: "¿Qué rasgo morfológico de esta micrografía (y del trofozoíto acompañante) confirma Acanthamoeba spp.?",
          options: [
            "Quiste de doble pared con ectoquiste ondulado/arrugado y endoquiste poligonal/estrellado (con poros/ostiolos); trofozoíto con acantópodos espiniformes",
            "Quiste liso tetranucleado con barra cromatoidal roma",
            "Forma biflagelada transitoria en agua destilada",
            "Ooquiste ácido-alcohol resistente de 4.5 µm"
          ],
          correct: 0,
          explanation: "El <strong>quiste de doble pared</strong> (ectoquiste arrugado + endoquiste estrellado/poligonal) y los <strong>acantópodos</strong> espiniformes del trofozoíto son patognomónicos de <em>Acanthamoeba</em> spp.",
          cites: ["1", "3", "4"]
        }
      ]
    }
  ];

  /* Balanceo determinista de posiciones A/B/C/D (evita sesgo hacia la opción A) */
  function shuffleQuestionOptions(q, seed) {
    const tagged = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correct }));
    let s = seed >>> 0;
    for (let i = tagged.length - 1; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const j = s % (i + 1);
      const tmp = tagged[i];
      tagged[i] = tagged[j];
      tagged[j] = tmp;
    }
    return {
      ...q,
      options: tagged.map((item) => item.text),
      correct: tagged.findIndex((item) => item.isCorrect)
    };
  }

  const BALANCED_CASES = CASES.map((cItem, cIdx) => ({
    ...cItem,
    questions: cItem.questions.map((q, qIdx) =>
      shuffleQuestionOptions(q, (cIdx + 1) * 7919 + (qIdx + 1) * 104729)
    )
  }));

  return { CASES: BALANCED_CASES, shuffleQuestionOptions };
})();
