/* ==========================================================================
   DATOS CIENTÍFICOS VERIFICADOS — 04 TÉCNICAS DX (9 MÉTODOS + 2 SÍNTESIS)
   Base principal: tecnicas_laboratorio_parasitos.pdf + [1] Romero Cabello (2018),
   [2] Murray et al. (2017/2021), [3] Becerril Flores (2019), [4] CDC DPDx (2024).
   ========================================================================== */

window.PARASITO_TECNICAS = (function () {
  function t(key, label) {
    return `<button type="button" class="term-link" data-term="${key}">${label}</button>`;
  }

  function c(...ids) {
    return ids
      .map((id) => `<button type="button" class="cite-link" data-cite="${id}">[${id}]</button>`)
      .join("");
  }

  const SVGS = {
    /* 01 · DIRECTO EN FRESCO (NaCl 0.85 % y Lugol 1:5) — Estilo BioRender / FigureLabs */
    dx01: `
      <svg viewBox="0 0 540 232" class="dx-svg" role="img" aria-label="Ilustración científica tipo BioRender del examen directo en fresco con solución salina y lugol">
        <!-- Fondo limpio de mesa de laboratorio -->
        <rect x="4" y="4" width="532" height="224" rx="8" fill="#faf9f5" stroke="#dedcd2" stroke-width="1"/>

        <!-- Pipeta gotero izquierda (NaCl 0.85 %) -->
        <g>
          <path d="M138 10 L152 10 L150 28 L147 46 L143 46 L140 28 Z" fill="#e2eff8" stroke="#334155" stroke-width="1.4"/>
          <rect x="136" y="6" width="18" height="7" rx="3.5" fill="#0d7b68" stroke="#095c4e" stroke-width="1.2"/>
          <path d="M145 50 C145 50, 140 57, 140 60 C140 63, 142.2 65, 145 65 C147.8 65, 150 63, 150 60 C150 57, 145 50, 145 50 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.1"/>
          <text x="162" y="24" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#095c4e">NaCl 0.85 %</text>
          <text x="162" y="36" font-family="Inter, sans-serif" font-size="8.8" fill="#526273">Medio isotónico</text>
        </g>

        <!-- Pipeta gotero derecha (Lugol I2 1:5) -->
        <g>
          <path d="M360 10 L374 10 L372 28 L369 46 L365 46 L362 28 Z" fill="#fef3c7" stroke="#334155" stroke-width="1.4"/>
          <rect x="358" y="6" width="18" height="7" rx="3.5" fill="#b45309" stroke="#78350f" stroke-width="1.2"/>
          <path d="M367 50 C367 50, 362 57, 362 60 C362 63, 364.2 65, 367 65 C369.8 65, 372 63, 372 60 C372 57, 367 50, 367 50 Z" fill="#d97706" stroke="#92400e" stroke-width="1.1"/>
          <text x="384" y="24" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#92400e">Lugol (I₂ 1:5)</text>
          <text x="384" y="36" font-family="Inter, sans-serif" font-size="8.8" fill="#b91c1c">Fija y mata</text>
        </g>

        <!-- Portaobjetos biselado de vidrio (BioRender labware) -->
        <g>
          <rect x="28" y="72" width="484" height="58" rx="4" fill="#eef6fb" stroke="#475569" stroke-width="1.8"/>
          <rect x="31" y="75" width="478" height="5" rx="2" fill="#ffffff" opacity="0.85"/>
          <!-- Extremo esmerilado con etiqueta -->
          <rect x="29" y="73" width="58" height="56" rx="3" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>
          <line x1="38" y1="90" x2="78" y2="90" stroke="#64748b" stroke-width="1.4"/>
          <line x1="38" y1="100" x2="72" y2="100" stroke="#94a3b8" stroke-width="1.2"/>
          <text x="58" y="118" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="700" fill="#334155">CPS-01</text>

          <!-- Cubreobjetos izquierdo (Salina) -->
          <rect x="116" y="79" width="60" height="44" rx="2" fill="#d7f2ec" stroke="#0d7b68" stroke-width="1.5"/>
          <line x1="121" y1="84" x2="136" y2="84" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="146" cy="101" rx="18" ry="12" fill="#9bd7c7" opacity="0.55"/>

          <!-- Cubreobjetos derecho (Lugol) -->
          <rect x="338" y="79" width="60" height="44" rx="2" fill="#fde6ba" stroke="#b45309" stroke-width="1.5"/>
          <line x1="343" y1="84" x2="358" y2="84" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="368" cy="101" rx="18" ry="12" fill="#f59e0b" opacity="0.4"/>

          <!-- Separador central de seguridad -->
          <line x1="258" y1="78" x2="258" y2="124" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
          <rect x="224" y="131" width="68" height="12" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.9"/>
          <text x="258" y="139.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" font-weight="700" fill="#475569">NO MEZCLAR</text>
        </g>

        <!-- Líneas de aumento hacia los dos campos microscópicos -->
        <line x1="146" y1="123" x2="146" y2="144" stroke="#0d7b68" stroke-width="1.5"/>
        <circle cx="146" cy="123" r="2.6" fill="#0d7b68"/>
        <line x1="368" y1="123" x2="368" y2="144" stroke="#b45309" stroke-width="1.5"/>
        <circle cx="368" cy="123" r="2.6" fill="#b45309"/>

        <!-- Lente microscópica izquierda: Trofozoíto ameboide vivo -->
        <g>
          <rect x="20" y="145" width="240" height="76" rx="8" fill="#e6f4f1" stroke="#0d7b68" stroke-width="1.6"/>
          <circle cx="64" cy="183" r="30" fill="#ffffff" stroke="#0d7b68" stroke-width="2"/>
          <!-- Trofozoíto con ectoplasma hialino, pseudópodo, núcleo rueda de carreta y eritrocitos -->
          <path d="M44 185 C42 173, 55 166, 67 171 C74 166, 86 168, 86 177 C86 184, 77 186, 73 190 C69 198, 53 199, 46 193 Z" fill="#bfe8de" stroke="#095c4e" stroke-width="1.5"/>
          <path d="M73 171 C79 167, 86 170, 85 177 C84 182, 78 183, 75 182" fill="#e6f4f1" stroke="#095c4e" stroke-width="1.1"/>
          <circle cx="58" cy="181" r="6" fill="#ffffff" stroke="#095c4e" stroke-width="1.3" stroke-dasharray="2 1.2"/>
          <circle cx="58" cy="181" r="1.8" fill="#095c4e"/>
          <circle cx="68" cy="187" r="3.4" fill="#dc2626"/>
          <circle cx="52" cy="189" r="3" fill="#dc2626"/>
          <!-- Estela de movimiento -->
          <path d="M38 179 C35 182, 35 186, 38 189" fill="none" stroke="#0d7b68" stroke-width="1.4" stroke-linecap="round"/>
          <text x="104" y="166" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#095c4e">CAMPO 1 · 10× / 40×</text>
          <text x="104" y="182" font-family="Source Serif 4, serif" font-size="12" font-weight="700" fill="#16212c">Trofozoíto VIVO</text>
          <text x="104" y="196" font-family="Inter, sans-serif" font-size="9.2" fill="#16212c">Conserva motilidad y</text>
          <text x="104" y="209" font-family="Inter, sans-serif" font-size="9.2" font-weight="600" fill="#095c4e">eritrofagocitosis (&lt;30 min)</text>
        </g>

        <!-- Lente microscópica derecha: Quiste tetranucleado teñido -->
        <g>
          <rect x="280" y="145" width="240" height="76" rx="8" fill="#fef6e4" stroke="#b45309" stroke-width="1.6"/>
          <circle cx="324" cy="183" r="30" fill="#fffbeb" stroke="#b45309" stroke-width="2"/>
          <!-- Quiste maduro con pared quitinosa, 4 núcleos, glucógeno y barra cromatoidal -->
          <circle cx="324" cy="183" r="21" fill="#f3c877" stroke="#78350f" stroke-width="2"/>
          <circle cx="324" cy="183" r="18.5" fill="none" stroke="#fffbeb" stroke-width="1" opacity="0.7"/>
          <circle cx="316" cy="175" r="4.3" fill="#fffbeb" stroke="#78350f" stroke-width="1.2"/>
          <circle cx="316" cy="175" r="1.3" fill="#78350f"/>
          <circle cx="332" cy="175" r="4.3" fill="#fffbeb" stroke="#78350f" stroke-width="1.2"/>
          <circle cx="332" cy="175" r="1.3" fill="#78350f"/>
          <circle cx="316" cy="191" r="4.3" fill="#fffbeb" stroke="#78350f" stroke-width="1.2"/>
          <circle cx="316" cy="191" r="1.3" fill="#78350f"/>
          <circle cx="332" cy="191" r="4.3" fill="#fffbeb" stroke="#78350f" stroke-width="1.2"/>
          <circle cx="332" cy="191" r="1.3" fill="#78350f"/>
          <rect x="319" y="181" width="10" height="4" rx="2" fill="#ffffff" stroke="#92400e" stroke-width="0.9"/>
          <text x="364" y="166" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#92400e">CAMPO 2 · LUGOL</text>
          <text x="364" y="182" font-family="Source Serif 4, serif" font-size="12" font-weight="700" fill="#16212c">Quiste Contrastado</text>
          <text x="364" y="196" font-family="Inter, sans-serif" font-size="9.2" fill="#16212c">Núcleos, cariosoma y</text>
          <text x="364" y="209" font-family="Inter, sans-serif" font-size="9.2" font-weight="600" fill="#92400e">glucógeno pardo-caoba</text>
        </g>
      </svg>`,

    /* 02 · FLOTACIÓN DE FAUST (ZnSO4 ρ = 1.180) — Estilo BioRender / FigureLabs */
    dx02: `
      <svg viewBox="0 0 540 232" class="dx-svg" role="img" aria-label="Ilustración científica tipo BioRender de la flotación de Faust con sulfato de zinc densidad 1.180">
        <rect x="4" y="4" width="532" height="224" rx="8" fill="#faf9f5" stroke="#dedcd2" stroke-width="1"/>

        <!-- Tubo de centrífuga graduado estilo BioRender -->
        <g>
          <!-- Cuerpo líquido ZnSO4 -->
          <path d="M214 48 L214 178 C214 198, 229 210, 248 210 C267 210, 282 198, 282 178 L282 48 Z" fill="#dbeafe" stroke="#334155" stroke-width="2"/>
          <!-- Brillo vítreo izquierdo del tubo -->
          <rect x="220" y="56" width="5" height="118" rx="2.5" fill="#ffffff" opacity="0.65"/>
          <!-- Marcas volumétricas de graduación -->
          <line x1="270" y1="74" x2="281" y2="74" stroke="#64748b" stroke-width="1.1"/>
          <line x1="274" y1="94" x2="281" y2="94" stroke="#64748b" stroke-width="1"/>
          <line x1="270" y1="114" x2="281" y2="114" stroke="#64748b" stroke-width="1.1"/>
          <line x1="274" y1="134" x2="281" y2="134" stroke="#64748b" stroke-width="1"/>
          <line x1="270" y1="154" x2="281" y2="154" stroke="#64748b" stroke-width="1.1"/>

          <!-- Borde superior del tubo -->
          <ellipse cx="248" cy="48" rx="34" ry="7" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>
          <!-- Menisco superficial enriquecido con quistes y huevos ligeros -->
          <ellipse cx="248" cy="56" rx="32" ry="6.5" fill="#c7ede4" stroke="#0d7b68" stroke-width="1.6"/>
          <circle cx="232" cy="56" r="4.2" fill="#0d7b68" stroke="#ffffff" stroke-width="0.9"/>
          <ellipse cx="247" cy="55" rx="5.2" ry="3.5" fill="#095c4e" stroke="#ffffff" stroke-width="0.9"/>
          <circle cx="263" cy="57" r="4" fill="#0d7b68" stroke="#ffffff" stroke-width="0.9"/>

          <!-- Flechas de flotación ascendente dentro del tubo -->
          <path d="M236 124 L236 74 M232 80 L236 73 L240 80" fill="none" stroke="#0d7b68" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M258 134 L258 84 M254 90 L258 83 L262 90" fill="none" stroke="#0d7b68" stroke-width="1.6" stroke-linecap="round"/>

          <!-- Sedimento descartado en el fondo con huevos pesados -->
          <path d="M216 176 C216 195, 230 207, 248 207 C266 207, 280 195, 280 176 Z" fill="#9a724c" stroke="#5c4026" stroke-width="1.4"/>
          <ellipse cx="238" cy="191" rx="7" ry="4.5" fill="#7c2d12" stroke="#fef3c7" stroke-width="0.9"/>
          <ellipse cx="258" cy="193" rx="6" ry="4" fill="#7c2d12" stroke="#fef3c7" stroke-width="0.9"/>
          <circle cx="248" cy="184" r="3.5" fill="#451a03"/>
        </g>

        <!-- Asa bacteriológica de nicromo recogiendo la película superficial -->
        <g>
          <line x1="274" y1="53" x2="352" y2="21" stroke="#475569" stroke-width="2.2" stroke-linecap="round"/>
          <rect x="348" y="13" width="38" height="10" rx="4" transform="rotate(-22 348 13)" fill="#1e293b"/>
          <ellipse cx="269" cy="55" rx="6.5" ry="4.5" fill="none" stroke="#0f172a" stroke-width="2"/>
          <text x="394" y="22" font-family="Source Serif 4, serif" font-size="11.5" font-weight="700" fill="#16212c">Asa bacteriológica</text>
          <text x="394" y="35" font-family="Inter, sans-serif" font-size="9" fill="#526273">Toma directa del menisco</text>
        </g>

        <!-- Etiquetas izquierdas con líneas líder y puntos BioRender -->
        <g>
          <line x1="190" y1="56" x2="213" y2="56" stroke="#0d7b68" stroke-width="1.5"/>
          <circle cx="213" cy="56" r="2.8" fill="#0d7b68"/>
          <text x="184" y="45" text-anchor="end" font-family="Source Serif 4, serif" font-size="11.5" font-weight="700" fill="#095c4e">Menisco superficial</text>
          <text x="184" y="59" text-anchor="end" font-family="Inter, sans-serif" font-size="9.2" fill="#16212c">Quistes y huevos ligeros</text>
          <text x="184" y="72" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="700" fill="#0d7b68">ρ &lt; 1.180 → FLOTAN</text>

          <line x1="190" y1="118" x2="213" y2="118" stroke="#1d4ed8" stroke-width="1.5"/>
          <circle cx="213" cy="118" r="2.8" fill="#1d4ed8"/>
          <text x="184" y="112" text-anchor="end" font-family="Source Serif 4, serif" font-size="11.5" font-weight="700" fill="#163ba6">Solución de ZnSO₄</text>
          <text x="184" y="126" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.8" fill="#163ba6">ρ = 1.180 g/mL (fresca)</text>
          <text x="184" y="139" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.6" fill="#526273">ρ = 1.200 (en formol 10 %)</text>

          <line x1="190" y1="190" x2="217" y2="190" stroke="#b91c1c" stroke-width="1.5"/>
          <circle cx="217" cy="190" r="2.8" fill="#b91c1c"/>
          <text x="184" y="182" text-anchor="end" font-family="Source Serif 4, serif" font-size="11.5" font-weight="700" fill="#921515">Sedimento descartado</text>
          <text x="184" y="196" text-anchor="end" font-family="Inter, sans-serif" font-size="9" fill="#921515">Operculados / pesados</text>
          <text x="184" y="209" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#b91c1c">ρ &gt; 1.180 → SE PIERDEN</text>
        </g>

        <!-- Lupa BioRender derecha: lo que se recupera -->
        <g>
          <rect x="320" y="54" width="202" height="72" rx="7" fill="#e6f4f1" stroke="#0d7b68" stroke-width="1.5"/>
          <circle cx="356" cy="90" r="24" fill="#ffffff" stroke="#0d7b68" stroke-width="1.8"/>
          <!-- Quiste ovalado Giardia -->
          <ellipse cx="348" cy="86" rx="7" ry="10" fill="#bfe8de" stroke="#095c4e" stroke-width="1.4"/>
          <line x1="345" y1="81" x2="351" y2="92" stroke="#095c4e" stroke-width="1.2"/>
          <circle cx="346" cy="81" r="1.5" fill="#095c4e"/><circle cx="350" cy="81" r="1.5" fill="#095c4e"/>
          <!-- Quiste Entamoeba -->
          <circle cx="366" cy="96" r="8" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/>
          <circle cx="363" cy="94" r="1.4" fill="#78350f"/><circle cx="369" cy="94" r="1.4" fill="#78350f"/>
          <circle cx="363" cy="99" r="1.4" fill="#78350f"/><circle cx="369" cy="99" r="1.4" fill="#78350f"/>
          <text x="389" y="75" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#095c4e">ALTA RECUPERACIÓN</text>
          <text x="389" y="91" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#16212c">Giardia &amp; Amebas</text>
          <text x="389" y="105" font-family="Inter, sans-serif" font-size="8.8" fill="#16212c">Campo microscópico</text>
          <text x="389" y="117" font-family="Inter, sans-serif" font-size="8.8" fill="#095c4e">muy limpio (10× / 40×)</text>
        </g>

        <!-- Alerta de cronómetro BioRender: hiperosmolaridad -->
        <g>
          <rect x="320" y="138" width="202" height="76" rx="7" fill="#fceaea" stroke="#e59a9a" stroke-width="1.5"/>
          <!-- Icono de cronómetro -->
          <circle cx="354" cy="178" r="17" fill="#ffffff" stroke="#b91c1c" stroke-width="1.8"/>
          <rect x="349" y="156" width="10" height="4" rx="1.5" fill="#b91c1c"/>
          <line x1="354" y1="178" x2="354" y2="167" stroke="#b91c1c" stroke-width="2" stroke-linecap="round"/>
          <line x1="354" y1="178" x2="363" y2="181" stroke="#b91c1c" stroke-width="1.8" stroke-linecap="round"/>
          <text x="380" y="160" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="700" fill="#921515">LÍMITE: &lt; 20–30 MIN</text>
          <text x="380" y="176" font-family="Inter, sans-serif" font-size="9.2" fill="#16212c">Hiperosmolaridad:</text>
          <text x="380" y="190" font-family="Inter, sans-serif" font-size="9.2" font-weight="700" fill="#921515">Colapsa quistes (plasmólisis)</text>
          <text x="380" y="203" font-family="Inter, sans-serif" font-size="9" fill="#16212c">y lisa trofozoítos al instante</text>
        </g>
      </svg>`,

    /* 03 · SEDIMENTACIÓN DE RITCHIE (Formol-Acetato de Etilo) — Estilo BioRender / FigureLabs */
    dx03: `
      <svg viewBox="0 0 540 232" class="dx-svg" role="img" aria-label="Ilustración científica tipo BioRender de las 4 capas de la sedimentación de Ritchie">
        <rect x="4" y="4" width="532" height="224" rx="8" fill="#faf9f5" stroke="#dedcd2" stroke-width="1"/>

        <!-- Tarjeta izquierda con icono de centrífuga BioRender -->
        <g>
          <rect x="16" y="24" width="142" height="184" rx="8" fill="#f3f1ea" stroke="#475569" stroke-width="1.4"/>
          <text x="87" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="700" fill="#16212c">ESTÁNDAR CDC</text>
          <!-- Rotor de centrífuga -->
          <circle cx="87" cy="90" r="28" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
          <circle cx="87" cy="90" r="8" fill="#1d4ed8"/>
          <rect x="83" y="65" width="8" height="14" rx="2" fill="#94a3b8"/>
          <rect x="83" y="101" width="8" height="14" rx="2" fill="#94a3b8"/>
          <rect x="62" y="86" width="14" height="8" rx="2" fill="#94a3b8"/>
          <rect x="98" y="86" width="14" height="8" rx="2" fill="#94a3b8"/>
          <path d="M62 66 A34 34 0 0 1 112 66" fill="none" stroke="#0d7b68" stroke-width="2" stroke-linecap="round"/>
          <polygon points="115,67 109,61 108,69" fill="#0d7b68"/>
          <text x="87" y="138" text-anchor="middle" font-family="Source Serif 4, serif" font-size="13" font-weight="700" fill="#095c4e">500 ×g · 10 min</text>
          <text x="87" y="156" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.2" fill="#16212c">NO selecciona por</text>
          <text x="87" y="169" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.2" fill="#16212c">densidad: concentra</text>
          <text x="87" y="182" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.2" font-weight="700" fill="#163ba6">TODOS los parásitos</text>
          <text x="87" y="198" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#526273">4 capas definidas</text>
        </g>

        <!-- Tubo cónico 15 mL Falcon estilo BioRender -->
        <g>
          <!-- Rosca / boca superior -->
          <rect x="190" y="16" width="76" height="11" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>
          <!-- Cuerpo cónico -->
          <path d="M194 27 L194 156 L221 208 C224 214, 232 214, 235 208 L262 156 L262 27 Z" fill="#ffffff" stroke="#334155" stroke-width="2"/>
          <!-- Capa 1: Acetato de etilo / Éter -->
          <rect x="196" y="38" width="64" height="32" fill="#fef0c7" stroke="#d97706" stroke-width="0.9"/>
          <circle cx="212" cy="52" r="3" fill="#f59e0b" opacity="0.7"/>
          <circle cx="238" cy="48" r="2.5" fill="#f59e0b" opacity="0.7"/>
          <!-- Capa 2: Tapón lipídico de detritos -->
          <rect x="196" y="70" width="64" height="18" fill="#7c5633" stroke="#4a331d" stroke-width="1"/>
          <circle cx="210" cy="79" r="2.2" fill="#a17852"/>
          <circle cx="228" cy="78" r="2.8" fill="#5c3d22"/>
          <circle cx="246" cy="80" r="2.4" fill="#a17852"/>
          <!-- Capa 3: Formol al 10 % -->
          <rect x="196" y="88" width="64" height="68" fill="#dbeafe" stroke="#2563eb" stroke-width="0.9"/>
          <!-- Capa 4: Sedimento concentrado -->
          <path d="M198 156 L221 205 C224 211, 232 211, 235 205 L258 156 Z" fill="#0d7b68" fill-opacity="0.28" stroke="#0d7b68" stroke-width="1.6"/>
          <!-- Iconos de huevos/quistes en el sedimento -->
          <ellipse cx="222" cy="176" rx="6.5" ry="4" fill="#b45309" stroke="#ffffff" stroke-width="0.8"/>
          <circle cx="236" cy="182" r="4.5" fill="#7c2d12" stroke="#ffffff" stroke-width="0.8"/>
          <circle cx="227" cy="195" r="4" fill="#095c4e" stroke="#ffffff" stroke-width="0.8"/>
          <!-- Brillo vítreo del tubo -->
          <rect x="200" y="32" width="4" height="122" rx="2" fill="#ffffff" opacity="0.55"/>
        </g>

        <!-- Líneas líder y tarjetas derechas -->
        <g>
          <line x1="262" y1="54" x2="288" y2="54" stroke="#b45309" stroke-width="1.5"/>
          <circle cx="262" cy="54" r="2.6" fill="#b45309"/>
          <text x="294" y="51" font-family="Source Serif 4, serif" font-size="11" font-weight="700" fill="#92400e">1. Acetato de etilo (o Éter)</text>
          <text x="294" y="63" font-family="Inter, sans-serif" font-size="8.8" fill="#526273">Extrae grasas · Se decanta</text>

          <line x1="262" y1="79" x2="288" y2="79" stroke="#5c3d22" stroke-width="1.5"/>
          <circle cx="262" cy="79" r="2.6" fill="#5c3d22"/>
          <text x="294" y="82" font-family="Source Serif 4, serif" font-size="11" font-weight="700" fill="#16212c">2. Tapón de detritos lipídicos</text>
          <text x="294" y="94" font-family="Inter, sans-serif" font-size="8.8" fill="#526273">Despegar con aplicador y descartar</text>

          <line x1="262" y1="118" x2="288" y2="118" stroke="#1d4ed8" stroke-width="1.5"/>
          <circle cx="262" cy="118" r="2.6" fill="#1d4ed8"/>
          <text x="294" y="116" font-family="Source Serif 4, serif" font-size="11" font-weight="700" fill="#163ba6">3. Formol al 10 %</text>
          <text x="294" y="128" font-family="Inter, sans-serif" font-size="8.8" fill="#526273">Fija morfología e inactiva · Se decanta</text>

          <!-- Caja ampliada del sedimento -->
          <line x1="250" y1="184" x2="288" y2="184" stroke="#0d7b68" stroke-width="2"/>
          <circle cx="250" cy="184" r="3" fill="#0d7b68"/>
          <rect x="290" y="142" width="234" height="76" rx="7" fill="#e6f4f1" stroke="#0d7b68" stroke-width="1.8"/>
          <text x="302" y="159" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="700" fill="#095c4e">4. SEDIMENTO CONCENTRADO (LECTURA)</text>
          <!-- Mini iconos BioRender: Huevo operculado, Taenia radiado, Quiste -->
          <ellipse cx="318" cy="188" rx="13" ry="8.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/>
          <line x1="306" y1="185" x2="310" y2="191" stroke="#78350f" stroke-width="1.4"/>
          <circle cx="348" cy="188" r="9.5" fill="#d97706" stroke="#78350f" stroke-width="2" stroke-dasharray="2.2 1.2"/>
          <circle cx="348" cy="188" r="5" fill="#fef3c7" stroke="#78350f" stroke-width="1"/>
          <circle cx="374" cy="188" r="8" fill="#9bd7c7" stroke="#095c4e" stroke-width="1.4"/>
          <text x="394" y="177" font-family="Inter, sans-serif" font-size="9.2" font-weight="700" fill="#16212c">Operculados y pesados:</text>
          <text x="394" y="190" font-family="Inter, sans-serif" font-size="8.8" fill="#16212c">Fasciola, Paragonimus,</text>
          <text x="394" y="203" font-family="Inter, sans-serif" font-size="8.8" fill="#095c4e">Taenia, quistes y ooquistes</text>
        </g>
      </svg>`,

    /* 04 · MÉTODO DE CINTA ADHESIVA PERIANAL DE GRAHAM — Estilo BioRender / FigureLabs */
    dx04: `
      <svg viewBox="0 0 540 232" class="dx-svg" role="img" aria-label="Ilustración científica tipo BioRender del método de cinta adhesiva perianal de Graham">
        <rect x="4" y="4" width="532" height="224" rx="8" fill="#faf9f5" stroke="#dedcd2" stroke-width="1"/>

        <!-- Paso 1: Abatelenguas con cinta transparente + icono de amanecer -->
        <g>
          <rect x="14" y="16" width="154" height="200" rx="8" fill="#f3f1ea" stroke="#475569" stroke-width="1.4"/>
          <text x="91" y="34" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="700" fill="#16212c">1. TOMA MATUTINA</text>
          <!-- Icono de sol naciente -->
          <path d="M134 52 A9 9 0 0 1 152 52 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1.2"/>
          <line x1="130" y1="53" x2="156" y2="53" stroke="#b45309" stroke-width="1.2"/>
          <!-- Abatelenguas de madera estilo BioRender -->
          <rect x="66" y="62" width="44" height="106" rx="20" fill="#e6c396" stroke="#855834" stroke-width="1.8"/>
          <line x1="78" y1="78" x2="78" y2="154" stroke="#cfa472" stroke-width="1.1"/>
          <line x1="94" y1="74" x2="94" y2="156" stroke="#cfa472" stroke-width="1.1"/>
          <!-- Cinta 100 % transparente doblada con pegamento hacia afuera -->
          <path d="M60 116 L60 66 C60 52, 116 52, 116 66 L116 116" fill="#dbeafe" fill-opacity="0.45" stroke="#1d4ed8" stroke-width="2.4" stroke-dasharray="5 2.5"/>
          <text x="91" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.2" font-weight="700" fill="#163ba6">Cinta 100 % transparente</text>
          <text x="91" y="200" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.6" font-weight="700" fill="#b91c1c">Antes de baño o evacuar</text>
        </g>

        <!-- Flecha 1 -> 2 -->
        <path d="M174 114 L192 114 M186 109 L193 114 L186 119" fill="none" stroke="#334155" stroke-width="2.2" stroke-linecap="round"/>

        <!-- Paso 2: Montaje en portaobjetos + objetivo microscópico -->
        <g>
          <rect x="198" y="16" width="160" height="200" rx="8" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.5"/>
          <text x="278" y="34" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="700" fill="#163ba6">2. MONTAJE EN VIDRIO</text>
          <!-- Icono de objetivo microscópico descendiendo -->
          <rect x="266" y="46" width="24" height="16" rx="2" fill="#334155"/>
          <path d="M269 62 L287 62 L283 78 L273 78 Z" fill="#cbd5e1" stroke="#334155" stroke-width="1.4"/>
          <rect x="271" y="66" width="14" height="3" fill="#1d4ed8"/>
          <!-- Cono de luz -->
          <polygon points="274,79 282,79 294,104 262,104" fill="#fef08a" opacity="0.45"/>
          <!-- Portaobjetos biselado con cinta extendida -->
          <rect x="210" y="102" width="136" height="44" rx="3" fill="#eef6fb" stroke="#475569" stroke-width="1.8"/>
          <rect x="224" y="110" width="108" height="28" rx="2" fill="#dbeafe" fill-opacity="0.72" stroke="#1d4ed8" stroke-width="1.5" stroke-dasharray="4 2"/>
          <line x1="230" y1="114" x2="256" y2="114" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
          <!-- Mini huevos atrapados -->
          <ellipse cx="268" cy="124" rx="4.5" ry="2.5" fill="#0d7b68"/>
          <ellipse cx="288" cy="122" rx="4.5" ry="2.5" fill="#0d7b68"/>
          <text x="278" y="166" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.2" font-weight="700" fill="#16212c">Lectura directa 10× / 40×</text>
          <text x="278" y="181" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.6" fill="#526273">Tolueno / Xilol opcional</text>
          <text x="278" y="198" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.4" font-weight="700" fill="#b91c1c">Bioseguridad: infectantes</text>
        </g>

        <!-- Flecha 2 -> 3 -->
        <path d="M364 114 L382 114 M376 109 L383 114 L376 119" fill="none" stroke="#0d7b68" stroke-width="2.2" stroke-linecap="round"/>

        <!-- Paso 3: Lupa BioRender con huevos planoconvexos en "D" embrionados -->
        <g>
          <rect x="388" y="16" width="138" height="200" rx="8" fill="#e6f4f1" stroke="#0d7b68" stroke-width="1.8"/>
          <text x="457" y="34" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="700" fill="#095c4e">3. HUEVOS EN "D"</text>
          <circle cx="457" cy="96" r="44" fill="#ffffff" stroke="#0d7b68" stroke-width="2"/>
          <!-- Huevo 1 en "D" con doble pared y larva plegada -->
          <g transform="translate(432 68)">
            <path d="M8 2 L8 50 C34 50, 38 36, 38 26 C38 16, 34 2, 8 2 Z" fill="#f0fdf4" stroke="#095c4e" stroke-width="2.2"/>
            <path d="M12 7 L12 45 C29 45, 33 34, 33 26 C33 18, 29 7, 12 7 Z" fill="none" stroke="#6ee7b7" stroke-width="1.2"/>
            <path d="M16 14 C26 16, 28 24, 24 31 C20 38, 16 38, 26 40" fill="none" stroke="#0d7b68" stroke-width="2.6" stroke-linecap="round"/>
          </g>
          <!-- Huevo 2 menor inclinado -->
          <g transform="translate(466 84) rotate(18)">
            <path d="M4 2 L4 34 C22 34, 24 25, 24 18 C24 11, 22 2, 4 2 Z" fill="#f0fdf4" stroke="#095c4e" stroke-width="1.8"/>
            <path d="M9 10 C16 11, 17 18, 13 24" fill="none" stroke="#0d7b68" stroke-width="2" stroke-linecap="round"/>
          </g>
          <text x="457" y="158" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#095c4e">50–60 × 20–30 µm</text>
          <!-- Barras de sensibilidad acumulada -->
          <rect x="404" y="168" width="106" height="14" rx="3" fill="#ffffff" stroke="#0d7b68" stroke-width="1"/>
          <rect x="404" y="168" width="53" height="14" rx="3" fill="#9bd7c7"/>
          <text x="457" y="178" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.4" font-weight="700" fill="#16212c">1 día ≈ 50 %</text>
          <rect x="404" y="188" width="106" height="14" rx="3" fill="#ffffff" stroke="#0d7b68" stroke-width="1"/>
          <rect x="404" y="188" width="95" height="14" rx="3" fill="#0d7b68"/>
          <text x="457" y="198" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.4" font-weight="700" fill="#ffffff">3 días ≈ 90 %</text>
        </g>
      </svg>`,

    /* 05 · KATO-KATZ CUANTITATIVO (41.7 mg · HPG = N × 24) — Estilo BioRender / FigureLabs */
    dx05: `
      <svg viewBox="0 0 540 232" class="dx-svg" role="img" aria-label="Ilustración científica tipo BioRender de la técnica cuantitativa de Kato-Katz">
        <rect x="4" y="4" width="532" height="224" rx="8" fill="#faf9f5" stroke="#dedcd2" stroke-width="1"/>

        <!-- Etapa 1: Tamiz + Plantilla calibrada 41.7 mg -->
        <g>
          <rect x="14" y="14" width="156" height="146" rx="8" fill="#f3f1ea" stroke="#475569" stroke-width="1.4"/>
          <text x="92" y="32" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="700" fill="#16212c">1. PLANTILLA 41.7 mg</text>
          <!-- Portaobjetos base -->
          <rect x="28" y="72" width="128" height="44" rx="3" fill="#eef6fb" stroke="#475569" stroke-width="1.6"/>
          <!-- Plantilla plástica perforada -->
          <rect x="52" y="64" width="80" height="58" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
          <!-- Orificio calibrado relleno de heces tamizadas -->
          <circle cx="92" cy="93" r="16" fill="#855834" stroke="#4a331d" stroke-width="1.8"/>
          <circle cx="87" cy="89" r="2" fill="#b08968"/><circle cx="97" cy="96" r="2.2" fill="#5c3d22"/>
          <!-- Mini malla tamiz arriba -->
          <rect x="64" y="40" width="56" height="14" rx="2" fill="#ffffff" stroke="#64748b" stroke-width="1.1"/>
          <path d="M72 40 L72 54 M80 40 L80 54 M88 40 L88 54 M96 40 L96 54 M104 40 L104 54 M112 40 L112 54 M64 47 L120 47" stroke="#94a3b8" stroke-width="0.8"/>
          <text x="92" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#16212c">Heces tamizadas al ras</text>
          <text x="92" y="152" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#526273">Volumen calibrado fijo</text>
        </g>

        <path d="M175 88 L191 88 M185 83 L192 88 L185 93" fill="none" stroke="#334155" stroke-width="2" stroke-linecap="round"/>

        <!-- Etapa 2: Celofán verde malaquita + glicerina -->
        <g>
          <rect x="196" y="14" width="160" height="146" rx="8" fill="#e6f4f1" stroke="#0d7b68" stroke-width="1.5"/>
          <text x="276" y="32" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="700" fill="#095c4e">2. CELOFÁN + GLICERINA</text>
          <!-- Portaobjetos + tira verde translúcida -->
          <rect x="210" y="64" width="132" height="52" rx="3" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>
          <rect x="226" y="70" width="100" height="40" rx="2" fill="#6ee7b7" fill-opacity="0.45" stroke="#0d7b68" stroke-width="1.6"/>
          <!-- Huevo Ascaris mamelonado + Trichuris en barril con tapones polares -->
          <ellipse cx="256" cy="90" rx="12" ry="9.5" fill="#d97706" stroke="#78350f" stroke-width="2" stroke-dasharray="3 1.4"/>
          <circle cx="256" cy="90" r="5" fill="#fef3c7" stroke="#92400e" stroke-width="1"/>
          <ellipse cx="298" cy="90" rx="13" ry="7" fill="#b45309" stroke="#78350f" stroke-width="1.6"/>
          <circle cx="284" cy="90" r="2.6" fill="#fef3c7" stroke="#78350f" stroke-width="1"/>
          <circle cx="312" cy="90" r="2.6" fill="#fef3c7" stroke="#78350f" stroke-width="1"/>
          <text x="276" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#095c4e">Aclaramiento óptico</text>
          <text x="276" y="151" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.4" fill="#16212c">Verde malaquita 3 % (≥24 h)</text>
        </g>

        <path d="M361 88 L377 88 M371 83 L378 88 L371 93" fill="none" stroke="#1d4ed8" stroke-width="2" stroke-linecap="round"/>

        <!-- Etapa 3: Fórmula HPG + Cronómetro uncinarias -->
        <g>
          <rect x="382" y="14" width="144" height="146" rx="8" fill="#ebf1fe" stroke="#1d4ed8" stroke-width="1.6"/>
          <text x="454" y="32" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="700" fill="#163ba6">3. CUANTIFICACIÓN</text>
          <rect x="396" y="42" width="116" height="48" rx="6" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.4"/>
          <text x="454" y="66" text-anchor="middle" font-family="Source Serif 4, serif" font-size="18" font-weight="700" fill="#1d4ed8">HPG = N × 24</text>
          <text x="454" y="82" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#526273">1000 mg ÷ 41.7 mg = 24</text>
          <!-- Alerta uncinarias -->
          <rect x="396" y="98" width="116" height="52" rx="6" fill="#fceaea" stroke="#e59a9a" stroke-width="1.3"/>
          <circle cx="412" cy="124" r="9" fill="#ffffff" stroke="#b91c1c" stroke-width="1.5"/>
          <line x1="412" y1="124" x2="412" y2="118" stroke="#b91c1c" stroke-width="1.5"/>
          <line x1="412" y1="124" x2="417" y2="126" stroke="#b91c1c" stroke-width="1.5"/>
          <text x="426" y="118" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#921515">UNCINARIAS</text>
          <text x="426" y="131" font-family="Inter, sans-serif" font-size="8.6" font-weight="700" fill="#16212c">Leer 30–60 min</text>
          <text x="426" y="143" font-family="Inter, sans-serif" font-size="8" fill="#921515">Desaparecen &gt;60m</text>
        </g>

        <!-- Barra inferior de umbrales OMS -->
        <g>
          <rect x="14" y="170" width="512" height="48" rx="7" fill="#fef3c7" stroke="#e4be63" stroke-width="1.5"/>
          <text x="270" y="188" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" font-weight="700" fill="#3b2d0a">UMBRALES OMS (GRAVE): Ascaris ≥ 50,000 · Trichuris ≥ 10,000 · Uncinarias ≥ 4,000 · S. mansoni ≥ 400 HPG</text>
          <text x="270" y="206" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.8" fill="#3b2d0a">Ejemplo: 87 huevos × 24 = <tspan font-weight="700">2,088 HPG</tspan> (Leve en Ascaris · Moderada en Uncinarias)</text>
        </g>
      </svg>`,

    /* 06 · TINCIONES ÁCIDO-ALCOHOL RESISTENTES MODIFICADAS (KINYOUN / ZN MOD.) — BioRender */
    dx06: `
      <svg viewBox="0 0 540 232" class="dx-svg" role="img" aria-label="Ilustración científica tipo BioRender de tinciones ácido-alcohol resistentes modificadas para coccidios">
        <rect x="4" y="4" width="532" height="224" rx="8" fill="#faf9f5" stroke="#dedcd2" stroke-width="1"/>

        <!-- Franja superior de 3 frascos goteros BioRender (sin calor) -->
        <g>
          <rect x="14" y="12" width="154" height="32" rx="6" fill="#fce7f3" stroke="#be185d" stroke-width="1.3"/>
          <circle cx="30" cy="28" r="7" fill="#be185d"/>
          <text x="44" y="25" font-family="JetBrains Mono, monospace" font-size="8.4" font-weight="700" fill="#9d174d">1. CARBOLFUCSINA</text>
          <text x="44" y="37" font-family="Inter, sans-serif" font-size="8.2" fill="#16212c">Kinyoun en frío (SIN calor)</text>

          <rect x="180" y="12" width="166" height="32" rx="6" fill="#f3f1ea" stroke="#475569" stroke-width="1.3"/>
          <circle cx="196" cy="28" r="7" fill="#64748b"/>
          <text x="210" y="25" font-family="JetBrains Mono, monospace" font-size="8.4" font-weight="700" fill="#16212c">2. DECOLORANTE SUAVE</text>
          <text x="210" y="37" font-family="Inter, sans-serif" font-size="8.2" fill="#16212c">H₂SO₄ 10 % etanol (2 min)</text>

          <rect x="358" y="12" width="168" height="32" rx="6" fill="#e6f4f1" stroke="#0d7b68" stroke-width="1.3"/>
          <circle cx="374" cy="28" r="7" fill="#0d7b68"/>
          <text x="388" y="25" font-family="JetBrains Mono, monospace" font-size="8.4" font-weight="700" fill="#095c4e">3. CONTRATINCIÓN</text>
          <text x="388" y="37" font-family="Inter, sans-serif" font-size="8.2" fill="#16212c">Verde malaquita / Azul met.</text>
        </g>

        <!-- Campo microscópico 100× inmersión con los 3 coccidios a escala relativa -->
        <g>
          <rect x="14" y="52" width="512" height="140" rx="8" fill="#0f534c" stroke="#16212c" stroke-width="1.8"/>
          <text x="270" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="700" fill="#d1fae5">CAMPO MICROSCÓPICO 100× (INMERSIÓN) · TAMAÑO RELATIVO Y AUTOFLUORESCENCIA UV</text>

          <!-- 1. Cryptosporidium spp. (4.2-5.4 µm) -->
          <g>
            <circle cx="100" cy="116" r="15" fill="#db2777" stroke="#ffffff" stroke-width="2"/>
            <path d="M93 111 C96 109, 100 112, 97 116" fill="none" stroke="#fce7f3" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M103 109 C107 111, 108 115, 104 118" fill="none" stroke="#fce7f3" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M94 121 C98 124, 103 123, 105 120" fill="none" stroke="#fce7f3" stroke-width="1.8" stroke-linecap="round"/>
            <circle cx="100" cy="116" r="2.2" fill="#831843"/>
            <text x="100" y="150" text-anchor="middle" font-family="Source Serif 4, serif" font-size="12" font-weight="700" fill="#ffffff">Cryptosporidium</text>
            <text x="100" y="164" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.6" fill="#a7f3d0">4.2–5.4 µm · Rojo uniforme</text>
            <rect x="48" y="170" width="104" height="15" rx="7.5" fill="#921515"/>
            <text x="100" y="181" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#ffffff">UV: NO AUTOFLUORESCE</text>
          </g>

          <!-- 2. Cyclospora cayetanensis (8-10 µm) -->
          <g>
            <circle cx="270" cy="116" r="24" fill="#ec4899" fill-opacity="0.72" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="5 2"/>
            <circle cx="263" cy="110" r="4.5" fill="#fbcfe8" opacity="0.7"/>
            <circle cx="276" cy="112" r="5" fill="#be185d" opacity="0.8"/>
            <circle cx="266" cy="122" r="4.8" fill="#be185d" opacity="0.75"/>
            <circle cx="277" cy="123" r="4" fill="#fbcfe8" opacity="0.65"/>
            <text x="270" y="152" text-anchor="middle" font-family="Source Serif 4, serif" font-size="12" font-weight="700" fill="#ffffff">Cyclospora</text>
            <text x="270" y="165" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.6" fill="#a7f3d0">8–10 µm · Tinción variable</text>
            <rect x="218" y="170" width="104" height="15" rx="7.5" fill="#1d4ed8"/>
            <text x="270" y="181" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#ffffff">UV: AUTOFLUORESCE ✓</text>
          </g>

          <!-- 3. Cystoisospora belli (25-30 µm) -->
          <g>
            <ellipse cx="436" cy="116" rx="44" ry="23" fill="#ffffff" fill-opacity="0.14" stroke="#38bdf8" stroke-width="2"/>
            <ellipse cx="436" cy="116" rx="40" ry="19" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.6"/>
            <circle cx="422" cy="116" r="11" fill="#db2777" stroke="#fbcfe8" stroke-width="1.4"/>
            <circle cx="450" cy="116" r="11" fill="#db2777" stroke="#fbcfe8" stroke-width="1.4"/>
            <text x="436" y="152" text-anchor="middle" font-family="Source Serif 4, serif" font-size="12" font-weight="700" fill="#ffffff">Cystoisospora belli</text>
            <text x="436" y="165" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.6" fill="#a7f3d0">25–30 µm · 2 esporoblastos</text>
            <rect x="384" y="170" width="104" height="15" rx="7.5" fill="#1d4ed8"/>
            <text x="436" y="181" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#ffffff">UV: AUTOFLUORESCE ✓</text>
          </g>
        </g>

        <!-- Barra inferior química -->
        <rect x="14" y="198" width="512" height="24" rx="5" fill="#fef3c7" stroke="#e4be63" stroke-width="1.2"/>
        <text x="270" y="214" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.2" font-weight="700" fill="#3b2d0a">Fundamento: pared rica en lípidos y compuestos céreos (NO ácidos micólicos) · En esputo, ZN destruye Paragonimus</text>
      </svg>`,

    /* 07 · TINCIÓN TRICRÓMICA DE WHEATLEY / GOMORI (PVA) — Estilo BioRender / FigureLabs */
    dx07: `
      <svg viewBox="0 0 540 232" class="dx-svg" role="img" aria-label="Ilustración científica tipo BioRender de la tinción tricrómica de Wheatley comparando Entamoeba histolytica y Entamoeba coli">
        <rect x="4" y="4" width="532" height="224" rx="8" fill="#faf9f5" stroke="#dedcd2" stroke-width="1"/>

        <!-- Panel izquierdo: E. histolytica / E. dispar -->
        <g>
          <rect x="14" y="14" width="248" height="176" rx="8" fill="#e6f4f1" stroke="#0d7b68" stroke-width="1.8"/>
          <text x="138" y="33" text-anchor="middle" font-family="Source Serif 4, serif" font-size="12.5" font-weight="700" fill="#095c4e">E. histolytica / E. dispar</text>
          <!-- Campo circular 100× -->
          <circle cx="88" cy="100" r="52" fill="#d4efe9" stroke="#0d7b68" stroke-width="2"/>
          <!-- Trofozoíto / núcleo de alta resolución -->
          <circle cx="76" cy="96" r="24" fill="#6ab5a7" stroke="#095c4e" stroke-width="1.8"/>
          <!-- Núcleo rueda de carreta (cromatina fina regular + cariosoma puntual central) -->
          <circle cx="76" cy="96" r="13" fill="#e6f4f1" stroke="#7e22ce" stroke-width="1.8" stroke-dasharray="2.2 1.8"/>
          <circle cx="76" cy="96" r="2.5" fill="#7e22ce"/>
          <!-- Barra cromatoidal de extremos romos -->
          <rect x="104" y="74" width="26" height="9" rx="4.5" fill="#7e22ce" stroke="#4c1d95" stroke-width="1"/>
          <!-- Eritrocitos fagocitados (eritrofagocitosis) -->
          <circle cx="110" cy="108" r="8" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.2"/>
          <circle cx="110" cy="108" r="3" fill="#fca5a5" opacity="0.6"/>
          <circle cx="122" cy="118" r="7.5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.2"/>
          <circle cx="122" cy="118" r="2.8" fill="#fca5a5" opacity="0.6"/>

          <!-- Callouts derechos -->
          <text x="150" y="64" font-family="JetBrains Mono, monospace" font-size="8.4" font-weight="700" fill="#095c4e">4 NÚCLEOS (QUISTE)</text>
          <text x="150" y="80" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#16212c">• Cariosoma central</text>
          <text x="150" y="92" font-family="Inter, sans-serif" font-size="8.6" fill="#526273">  puntiforme</text>
          <text x="150" y="108" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#16212c">• Cromatina fina</text>
          <text x="150" y="120" font-family="Inter, sans-serif" font-size="8.6" fill="#526273">  uniforme en anillo</text>
          <text x="150" y="136" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#7e22ce">• Barras romas</text>
          <rect x="26" y="160" width="224" height="20" rx="4" fill="#fceaea" stroke="#e59a9a" stroke-width="1.1"/>
          <text x="138" y="173" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.8" font-weight="700" fill="#921515">Eritrofagocitosis = único criterio óptico patógeno</text>
        </g>

        <!-- Panel derecho: Entamoeba coli (comensal) -->
        <g>
          <rect x="278" y="14" width="248" height="176" rx="8" fill="#f3f1ea" stroke="#475569" stroke-width="1.8"/>
          <text x="402" y="33" text-anchor="middle" font-family="Source Serif 4, serif" font-size="12.5" font-weight="700" fill="#16212c">Entamoeba coli (Comensal)</text>
          <!-- Campo circular 100× -->
          <circle cx="352" cy="100" r="52" fill="#e2ece9" stroke="#475569" stroke-width="2"/>
          <!-- Núcleo grueso excéntrico -->
          <circle cx="338" cy="96" r="26" fill="#77b3a8" stroke="#334155" stroke-width="1.8"/>
          <circle cx="338" cy="96" r="14" fill="#edf2f7" stroke="#7e22ce" stroke-width="3.2" stroke-dasharray="6 2.5"/>
          <circle cx="344" cy="91" r="4.6" fill="#7e22ce"/>
          <!-- Cuerpos cromatoidales astillados en aguja -->
          <polygon points="368,78 398,71 384,84 368,82" fill="#7e22ce"/>
          <polygon points="370,104 398,114 382,115 368,108" fill="#7e22ce"/>
          <polygon points="374,90 396,92 380,97" fill="#581c87"/>

          <text x="414" y="64" font-family="JetBrains Mono, monospace" font-size="8.4" font-weight="700" fill="#334155">8 NÚCLEOS (QUISTE)</text>
          <text x="414" y="80" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#16212c">• Cariosoma grande</text>
          <text x="414" y="92" font-family="Inter, sans-serif" font-size="8.6" fill="#526273">  y excéntrico</text>
          <text x="414" y="108" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#16212c">• Cromatina gruesa</text>
          <text x="414" y="120" font-family="Inter, sans-serif" font-size="8.6" fill="#526273">  en grumos irregulares</text>
          <text x="414" y="136" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#7e22ce">• Cuerpos astillados</text>
          <rect x="290" y="160" width="224" height="20" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>
          <text x="402" y="173" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.8" font-weight="600" fill="#334155">Sin eritrofagocitosis · Mayor tamaño (15–25 µm)</text>
        </g>

        <!-- Leyenda tintorial inferior -->
        <g>
          <rect x="14" y="196" width="512" height="26" rx="5" fill="#ffffff" stroke="#c9c7bc" stroke-width="1.2"/>
          <circle cx="34" cy="209" r="5.5" fill="#7e22ce"/>
          <text x="46" y="213" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#16212c">Cromótropo 2R: núcleos/barras rojo-púrpura</text>
          <circle cx="272" cy="209" r="5.5" fill="#5fb8a5"/>
          <text x="284" y="213" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#16212c">Verde luz: citoplasma verde-azul · Fijado PVA/SAF</text>
        </g>
      </svg>`,

    /* 08 · FROTIS SANGUÍNEO DELGADO Y GOTA GRUESA (GIEMSA pH 7.2) — BioRender / FigureLabs */
    dx08: `
      <svg viewBox="0 0 540 232" class="dx-svg" role="img" aria-label="Ilustración científica tipo BioRender de gota gruesa y frotis sanguíneo delgado teñidos con Giemsa">
        <rect x="4" y="4" width="532" height="224" rx="8" fill="#faf9f5" stroke="#dedcd2" stroke-width="1"/>

        <!-- Portaobjetos único superior con preparación combinada (estándar OMS/CDC) -->
        <g>
          <rect x="22" y="14" width="496" height="60" rx="4" fill="#eef6fb" stroke="#475569" stroke-width="1.8"/>
          <rect x="25" y="17" width="490" height="4" rx="2" fill="#ffffff" opacity="0.8"/>
          <!-- Etiqueta esmerilada -->
          <rect x="23" y="15" width="56" height="58" rx="3" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>
          <text x="51" y="42" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#334155">GIEMSA</text>
          <text x="51" y="54" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#475569">pH 7.2</text>

          <!-- Gota gruesa (NO fijada con metanol) -->
          <circle cx="148" cy="44" r="20" fill="#b91c1c" opacity="0.82" stroke="#7f1d1d" stroke-width="1.6"/>
          <circle cx="148" cy="44" r="14" fill="#991b1b" opacity="0.65"/>
          <rect x="94" y="2" width="108" height="15" rx="7.5" fill="#1e3a8a"/>
          <text x="148" y="12.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="700" fill="#ffffff">SIN METANOL (LISA GR)</text>

          <!-- Frotis delgado con borde plumoso (SÍ fijado con metanol) -->
          <path d="M226 62 L444 62 C474 62, 488 52, 488 44 C488 36, 474 26, 444 26 L226 26 Z" fill="#fca5a5" opacity="0.85" stroke="#b91c1c" stroke-width="1.4"/>
          <path d="M444 28 C464 31, 476 38, 476 44 C476 50, 464 57, 444 60" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3 2"/>
          <rect x="304" y="2" width="134" height="15" rx="7.5" fill="#b91c1c"/>
          <text x="371" y="12.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="700" fill="#ffffff">FIJADO CON METANOL</text>
        </g>

        <!-- Líneas líder desde el portaobjetos hacia las 2 lentes 100× -->
        <line x1="148" y1="65" x2="148" y2="92" stroke="#1e3a8a" stroke-width="1.6"/>
        <circle cx="148" cy="65" r="2.8" fill="#1e3a8a"/>
        <line x1="396" y1="62" x2="396" y2="92" stroke="#b91c1c" stroke-width="1.6"/>
        <circle cx="396" cy="62" r="2.8" fill="#b91c1c"/>

        <!-- Lente izquierda: Gota Gruesa (20–40× concentración) -->
        <g>
          <rect x="14" y="92" width="248" height="128" rx="8" fill="#eef2ff" stroke="#1e3a8a" stroke-width="1.8"/>
          <circle cx="72" cy="156" r="46" fill="#dbe4ff" stroke="#1e3a8a" stroke-width="2"/>
          <!-- Leucocito polimorfonuclear morado -->
          <circle cx="62" cy="144" r="11" fill="#4338ca"/>
          <circle cx="70" cy="138" r="7" fill="#312e81"/>
          <circle cx="56" cy="139" r="6" fill="#312e81"/>
          <!-- Múltiples parásitos en anillo libres (sin eritrocitos) -->
          <circle cx="88" cy="144" r="5.5" fill="none" stroke="#2563eb" stroke-width="2"/>
          <circle cx="93" cy="141" r="2.2" fill="#be185d"/>
          <circle cx="74" cy="172" r="6" fill="none" stroke="#2563eb" stroke-width="2"/>
          <circle cx="80" cy="169" r="2.3" fill="#be185d"/>
          <circle cx="48" cy="166" r="5" fill="none" stroke="#2563eb" stroke-width="2"/>
          <circle cx="52" cy="163" r="2" fill="#be185d"/>
          <circle cx="94" cy="166" r="5" fill="none" stroke="#2563eb" stroke-width="2"/>
          <circle cx="98" cy="163" r="2" fill="#be185d"/>

          <text x="128" y="114" font-family="JetBrains Mono, monospace" font-size="8.6" font-weight="700" fill="#1e3a8a">GOTA GRUESA (100×)</text>
          <text x="128" y="132" font-family="Source Serif 4, serif" font-size="13" font-weight="700" fill="#16212c">20–40× más sangre</text>
          <text x="128" y="148" font-family="Inter, sans-serif" font-size="9" fill="#16212c">Deshemoglobinización</text>
          <text x="128" y="161" font-family="Inter, sans-serif" font-size="9" fill="#16212c">osmótica (GR lisados)</text>
          <rect x="128" y="174" width="122" height="32" rx="5" fill="#1e3a8a"/>
          <text x="189" y="188" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="700" fill="#ffffff">FUNCIÓN PRINCIPAL:</text>
          <text x="189" y="200" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.8" font-weight="700" fill="#dbeafe">DETECTAR y cuantificar</text>
        </g>

        <!-- Lente derecha: Frotis Delgado (P. vivax con Schüffner + T. cruzi) -->
        <g>
          <rect x="276" y="92" width="250" height="128" rx="8" fill="#fceaea" stroke="#b91c1c" stroke-width="1.8"/>
          <circle cx="336" cy="156" r="46" fill="#fff5f5" stroke="#b91c1c" stroke-width="2"/>
          <!-- Eritrocito sano (referencia 7 µm) -->
          <circle cx="312" cy="136" r="12" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/>
          <circle cx="312" cy="136" r="5" fill="#fee2e2"/>
          <!-- Eritrocito agrandado (1.5-2×) con P. vivax + Schüffner -->
          <circle cx="348" cy="144" r="18" fill="#fecdd3" stroke="#be123c" stroke-width="1.7"/>
          <circle cx="338" cy="136" r="1.4" fill="#be185d"/><circle cx="358" cy="137" r="1.4" fill="#be185d"/>
          <circle cx="336" cy="150" r="1.4" fill="#be185d"/><circle cx="357" cy="153" r="1.4" fill="#be185d"/>
          <circle cx="347" cy="131" r="1.4" fill="#be185d"/><circle cx="348" cy="157" r="1.4" fill="#be185d"/>
          <path d="M342 142 C345 137, 353 139, 353 145 C353 150, 344 150, 342 145 Z" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
          <circle cx="352" cy="140" r="2.6" fill="#b91c1c"/>
          <!-- Tripomastigote de T. cruzi en "C" con cinetoplasto subterminal -->
          <path d="M312 168 C326 164, 338 176, 328 188 C322 193, 312 191, 309 185" fill="none" stroke="#6d28d9" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M328 188 L336 194" stroke="#6d28d9" stroke-width="1.4" stroke-linecap="round"/>
          <circle cx="310" cy="184" r="2.8" fill="#0f172a"/>
          <ellipse cx="326" cy="174" rx="2.8" ry="1.8" fill="#be185d"/>

          <text x="392" y="114" font-family="JetBrains Mono, monospace" font-size="8.6" font-weight="700" fill="#921515">FROTIS DELGADO (100×)</text>
          <text x="392" y="132" font-family="Source Serif 4, serif" font-size="12.5" font-weight="700" fill="#16212c">Monocapa intacta</text>
          <text x="392" y="148" font-family="Inter, sans-serif" font-size="9" fill="#16212c">• P. vivax: GR grande +</text>
          <text x="392" y="160" font-family="Inter, sans-serif" font-size="8.8" font-weight="700" fill="#be123c">  puntos de Schüffner</text>
          <text x="392" y="173" font-family="Inter, sans-serif" font-size="8.8" fill="#16212c">• T. cruzi agudo ("C"/"S")</text>
          <rect x="392" y="182" width="124" height="28" rx="5" fill="#b91c1c"/>
          <text x="454" y="199" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.8" font-weight="700" fill="#ffffff">IDENTIFICAR ESPECIE</text>
        </g>
      </svg>`,

    /* 09 · PRUEBAS INMUNOLÓGICAS Y MOLECULARES (ELISA / EITB / qPCR) — BioRender / FigureLabs */
    dx09: `
      <svg viewBox="0 0 540 232" class="dx-svg" role="img" aria-label="Ilustración científica tipo BioRender de ELISA coproantígenos, EITB Western blot y qPCR molecular">
        <rect x="4" y="4" width="532" height="224" rx="8" fill="#faf9f5" stroke="#dedcd2" stroke-width="1"/>

        <!-- Panel 1: ELISA Sandwich Coproantígenos (Anticuerpos en Y + Antígeno + Señal) -->
        <g>
          <rect x="14" y="14" width="164" height="204" rx="8" fill="#e6f4f1" stroke="#0d7b68" stroke-width="1.8"/>
          <text x="96" y="33" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="700" fill="#095c4e">ELISA / ICT COPRO-Ag</text>
          <!-- Pocillo de microplaca -->
          <path d="M36 62 L36 146 L156 146 L156 62" fill="#ffffff" stroke="#334155" stroke-width="2"/>
          <!-- Anticuerpos IgG de captura en Y -->
          <path d="M70 145 L70 124 M70 124 L60 112 M70 124 L80 112" stroke="#0d7b68" stroke-width="3" fill="none" stroke-linecap="round"/>
          <path d="M122 145 L122 124 M122 124 L112 112 M122 124 L132 112" stroke="#0d7b68" stroke-width="3" fill="none" stroke-linecap="round"/>
          <!-- Antígenos hexagonales capturados -->
          <polygon points="70,98 78,103 78,112 70,117 62,112 62,103" fill="#d97706" stroke="#78350f" stroke-width="1.3"/>
          <polygon points="122,98 130,103 130,112 122,117 114,112 114,103" fill="#d97706" stroke="#78350f" stroke-width="1.3"/>
          <!-- Anticuerpo conjugado detector + señal enzimática -->
          <path d="M70 72 L70 90 M70 90 L61 99 M70 90 L79 99" stroke="#1d4ed8" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <circle cx="70" cy="67" r="6" fill="#facc15" stroke="#ca8a04" stroke-width="1.4"/>
          <path d="M122 72 L122 90 M122 90 L113 99 M122 90 L131 99" stroke="#1d4ed8" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <circle cx="122" cy="67" r="6" fill="#facc15" stroke="#ca8a04" stroke-width="1.4"/>

          <text x="96" y="166" text-anchor="middle" font-family="Source Serif 4, serif" font-size="11.5" font-weight="700" fill="#16212c">Gal/GalNAc · GSA-65</text>
          <text x="96" y="180" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.6" fill="#16212c">E. histolytica · Giardia</text>
          <rect x="26" y="190" width="140" height="18" rx="4" fill="#fceaea" stroke="#e59a9a" stroke-width="1"/>
          <text x="96" y="202" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="700" fill="#921515">HECES FRESCAS (SIN FORMOL)</text>
        </g>

        <!-- Panel 2: EITB Western Blot (7 bandas LLGP + escalera kDa) -->
        <g>
          <rect x="188" y="14" width="164" height="204" rx="8" fill="#ebf1fe" stroke="#1d4ed8" stroke-width="1.8"/>
          <text x="270" y="33" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="700" fill="#163ba6">EITB (LLGP) · SEROLOGÍA</text>
          <!-- Escalera de pesos moleculares -->
          <text x="232" y="59" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#475569">50 kDa</text>
          <text x="232" y="88" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#475569">24 kDa</text>
          <text x="232" y="138" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#475569">13 kDa</text>
          <!-- Tira de nitrocelulosa con las 7 bandas LLGP -->
          <rect x="238" y="45" width="44" height="104" rx="3" fill="#ffffff" stroke="#163ba6" stroke-width="1.8"/>
          <rect x="244" y="54" width="32" height="4.5" rx="1" fill="#1e293b"/>
          <rect x="244" y="66" width="32" height="4" rx="1" fill="#1d4ed8"/>
          <rect x="244" y="83" width="32" height="4.5" rx="1" fill="#1e293b"/>
          <rect x="244" y="95" width="32" height="3.5" rx="1" fill="#1d4ed8"/>
          <rect x="244" y="107" width="32" height="4" rx="1" fill="#1e293b"/>
          <rect x="244" y="120" width="32" height="3.5" rx="1" fill="#1d4ed8"/>
          <rect x="244" y="133" width="32" height="4" rx="1" fill="#1e293b"/>
          <!-- Etiqueta lateral -->
          <text x="290" y="70" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#163ba6">7 BANDAS</text>
          <text x="290" y="82" font-family="Inter, sans-serif" font-size="8.2" fill="#16212c">Lectina de</text>
          <text x="290" y="93" font-family="Inter, sans-serif" font-size="8.2" fill="#16212c">lenteja</text>
          <text x="290" y="106" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#095c4e">~98 % sens.</text>
          <text x="290" y="118" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#095c4e">~100 % esp.</text>

          <text x="270" y="168" text-anchor="middle" font-family="Source Serif 4, serif" font-size="11.5" font-weight="700" fill="#16212c">NCC · Toxoplasma · Chagas</text>
          <text x="270" y="182" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" fill="#16212c">Avidez IgG alta: excluye ~4 m</text>
          <text x="270" y="196" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#163ba6">Chagas crónico: ≥2 serologías</text>
        </g>

        <!-- Panel 3: qPCR / NAAT (Hélice ADN + Curva sigmoidea Ct) -->
        <g>
          <rect x="362" y="14" width="164" height="204" rx="8" fill="#f3f1ea" stroke="#16212c" stroke-width="1.8"/>
          <text x="444" y="33" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="700" fill="#16212c">qPCR / NAAT MOLECULAR</text>
          <!-- Mini icono de doble hélice ADN -->
          <path d="M388 54 Q402 44, 416 54 T444 54 T472 54 T500 54" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
          <path d="M388 54 Q402 64, 416 54 T444 54 T472 54 T500 54" fill="none" stroke="#b91c1c" stroke-width="2.2"/>
          <!-- Gráfica qPCR -->
          <rect x="380" y="72" width="128" height="76" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <line x1="392" y1="82" x2="392" y2="138" stroke="#475569" stroke-width="1.4"/>
          <line x1="392" y1="138" x2="498" y2="138" stroke="#475569" stroke-width="1.4"/>
          <!-- Umbral Ct -->
          <line x1="392" y1="112" x2="496" y2="112" stroke="#0d7b68" stroke-width="1.4" stroke-dasharray="3 2"/>
          <!-- Curva sigmoidea de amplificación -->
          <path d="M394 134 C418 134, 430 132, 444 108 C456 88, 468 84, 494 84" fill="none" stroke="#b91c1c" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="441" cy="112" r="3.6" fill="#0d7b68" stroke="#ffffff" stroke-width="1"/>
          <text x="454" y="109" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#095c4e">Ct</text>
          <text x="444" y="168" text-anchor="middle" font-family="Source Serif 4, serif" font-size="11.5" font-weight="700" fill="#16212c">Especie Exacta (ADN)</text>
          <text x="444" y="182" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" fill="#16212c">Estándar oro: T. vaginalis</text>
          <text x="444" y="196" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#921515">LCR (AVL) · LA (≥18 sem)</text>
        </g>
      </svg>`
  };

  const temas = [
    /* ======================================================================
       01 / 11 · EXAMEN DIRECTO EN FRESCO (SALINA 0.85 % Y LUGOL)
       ====================================================================== */
    {
      id: "tecnicas-dx01",
      section: "tecnicas",
      subgroup: "temas",
      code: "DX01",
      orderLabel: "01 / 11",
      methodBadge: "COPROPARASITOSCÓPICO · EXAMEN DIRECTO",
      title: "Examen Coproparasitoscópico Directo en Fresco",
      shortTitle: "01 / 11 · Directo en Fresco",
      subtitle: "Solución Salina Isotónica (NaCl 0.85 %) y Lugol Parasitológico (yodo-yoduro 1:5)",
      accent: "emerald",
      populated: true,
      sources: ["1", "3", "4"],
      quickCards: [
        {
          label: "MUESTRA Y PRESERVADOR",
          html: `Heces frescas <strong>sin fijar ni refrigerar</strong> (≈2 mg). <strong>Líquidas: &lt; 30 min</strong> de emisión; blandas: &lt; 1 h; formadas: &lt; 24 h ${c(1, 4)}.`
        },
        {
          label: "OBJETIVO MICROSCÓPICO",
          html: `Barrido sistemático a <strong>10×</strong> (huevos, larvas, <em>B. coli</em>) y detalle a <strong>40×</strong> (trofozoítos móviles, eritrofagocitosis y quistes) ${c(1, 3, 4)}.`
        },
        {
          label: "SENSIBILIDAD / ALCANCE",
          html: `<strong>Único método que conserva motilidad.</strong> Sensibilidad baja en muestra única; requiere <strong>serie de 3 días alternos</strong> (1 − (1 − s)<sup>3</sup> ≈ 94 % si s = 0.60) + concentración ${c(1, 4)}.`
        }
      ],
      fundamentoBlock: {
        heading: "Fundamento Fisicoquímico y Tintorial (Doble Campo)",
        bullets: [
          `<strong>Solución salina isotónica (NaCl 0.85 %):</strong> Sin gradiente osmótico respecto al citoplasma, conserva volumen, forma y <strong>motilidad en vivo</strong> (en agua destilada hipotónica el trofozoíto estalla) ${c(1, 3, 4)}.`,
          `<strong>${t("lugol_parasitologico", "Lugol parasitológico")} (yodo-yoduro ≈1 %, diluido 1:5):</strong> El yodo penetra, fija y <strong>mata irreversiblemente</strong>; forma complejos pardo-caoba con el glucógeno y contrasta núcleos, cariosoma y cromatina (cuerpos cromatoidales quedan refringentes) ${c(1, 3, 4)}.`,
          `<strong>Serie de 3 en días alternos:</strong> La excreción de quistes y huevos es <strong>intermitente</strong> (p. ej. periodos negativos en <em>Giardia</em>); tres muestras del mismo día se comportan como una sola ${c(4)}.`
        ]
      },
      parasitosBlock: {
        heading: "Parásitos de Elección",
        bullets: [
          `<strong>Trofozoítos móviles (en salina):</strong> <em>Entamoeba histolytica</em> (seudópodo direccional + eritrofagocitosis), <em>Giardia duodenalis</em> ("hoja que cae"), <em>Balantioides coli</em> (rotación ciliada), <em>Trichomonas vaginalis</em> (exudado a 37 °C) y larvas móviles ${c(1, 3, 4)}.`,
          `<strong>Quistes y huevos (en lugol):</strong> Quistes de <em>Entamoeba</em>, <em>Giardia</em>, <em>Balantioides</em>, forma vacuolar de <em>Blastocystis</em> y huevos de helmintos en cargas moderadas/altas ${c(1, 3, 4)}.`
        ]
      },
      alertBlock: {
        heading: "Limitaciones y Contraindicaciones Críticas",
        bullets: [
          `<strong>NO refrigerar si se buscan trofozoítos:</strong> El frío los inmoviliza, los redondea (parecen leucocitos/macrófagos) y acelera su lisis ${c(4)}.`,
          `<strong>Nunca poner lugol en ambos campos:</strong> El yodo es oxidante y destruye de forma irreversible la motilidad de los trofozoítos; tampoco sirve si hay bario, aceite mineral, bismuto o antiparasitarios recientes ${c(1, 4)}.`,
          `<strong>Límite diagnóstico:</strong> No sustituye a la concentración, ni detecta lo que no se elimina por heces (<em>Enterobius</em>) o requiere tinción especial (<em>Cryptosporidium</em>) ${c(4)}.`
        ]
      },
      svgTitle: "Principio del Doble Campo (Salina vs. Lugol)",
      svgHtml: SVGS.dx01,
      svgCaption: "Primero observar motilidad en salina isotónica (sin contraste nuclear) y después morfología quística en el campo con Lugol [1][3][4].",
      steps: [
        { num: 1, title: "Verificación", text: "Confirmar frasco limpio sin orina, agua ni tierra; en heces líquidas procesar antes de 30 min." },
        { num: 2, title: "Gota Salina", text: "Colocar 1 gota de NaCl 0.85 % en el lado izquierdo del portaobjetos." },
        { num: 3, title: "Gota Lugol", text: "Colocar 1 gota de Lugol (1:5) en el lado derecho (nunca mezclar ambos campos)." },
        { num: 4, title: "Emulsión", text: "Tomar ≈2 mg de heces (elegir moco o sangre si hay), emulsionar suavemente y cubrir con laminilla." },
        { num: 5, title: "Lectura 10×/40×", text: "Examinar primero el campo en salina (motilidad viva) y luego el campo con Lugol (núcleos y quistes)." }
      ]
    },

    /* ======================================================================
       02 / 11 · CONCENTRACIÓN POR FLOTACIÓN DE FAUST (ZnSO4 ρ = 1.180)
       ====================================================================== */
    {
      id: "tecnicas-dx02",
      section: "tecnicas",
      subgroup: "temas",
      code: "DX02",
      orderLabel: "02 / 11",
      methodBadge: "CONCENTRACIÓN POR FLOTACIÓN · FAUST",
      title: "Concentración por Flotación de Faust",
      shortTitle: "02 / 11 · Flotación de Faust",
      subtitle: "Sulfato de Zinc (ZnSO₄) ajustado con hidrómetro a densidad exacta ρ = 1.180 g/mL",
      accent: "cobalt",
      populated: true,
      sources: ["1", "3", "4"],
      quickCards: [
        {
          label: "MUESTRA Y PRESERVADOR",
          html: `Heces frescas (ZnSO₄ <strong>ρ = 1.180 g/mL</strong>) o fijadas en formol al 10 % (elevar a <strong>ρ = 1.200 g/mL</strong>). Procesar 1–2 g ${c(1, 3, 4)}.`
        },
        {
          label: "OBJETIVO MICROSCÓPICO",
          html: `Película superficial (menisco) muy limpia con <strong>quistes de protozoarios y huevos ligeros</strong>; observación con Lugol a 10× y 40× ${c(1, 3, 4)}.`
        },
        {
          label: "SENSIBILIDAD / ALCANCE",
          html: `Alta sensibilidad para quistes (<em>Giardia</em>, amebas) y huevos livianos; <strong>selecciona por densidad</strong> (todo lo denso se descarta) ${c(1, 3, 4)}.`
        }
      ],
      fundamentoBlock: {
        heading: "Fundamento Fisicoquímico (Diferencia de Gravedad Específica)",
        bullets: [
          `<strong>Principio de ${t("flotacion_faust", "flotación de Faust")}:</strong> Utiliza una solución de sulfato de zinc con gravedad específica (<strong>1.180 g/mL</strong> en frescas; 1.200 en formol) mayor que la densidad de quistes y huevos ligeros (1.050–1.150 g/mL) ${c(1, 3, 4)}.`,
          `<strong>Separación limpia en menisco:</strong> Al centrifugar (≈500 ×g), los parásitos con <strong>ρ &lt; 1.180</strong> ascienden y se concentran en la película superficial, mientras los detritos fecales densos (<strong>ρ &gt; 1.180</strong>) sedimentan al fondo ${c(1, 3, 4)}.`
        ]
      },
      parasitosBlock: {
        heading: "Parásitos de Elección (Alta Recuperación)",
        bullets: [
          `<strong>Quistes de protozoarios:</strong> <em>Giardia duodenalis</em> (excelente rendimiento), complejo <em>Entamoeba histolytica/E. dispar</em>, <em>E. coli</em>, <em>Blastocystis</em> sp., <em>Balantioides coli</em> ${c(1, 3, 4)}.`,
          `<strong>Huevos livianos de helmintos:</strong> Huevos fértiles de <em>Ascaris lumbricoides</em>, <em>Trichuris trichiura</em>, uncinarias, <em>Hymenolepis nana</em> y ocasionalmente <em>Enterobius vermicularis</em> ${c(1, 3, 4)}.`
        ]
      },
      alertBlock: {
        heading: "Limitaciones y Contraindicaciones Críticas",
        bullets: [
          `<strong>NO recupera huevos pesados ni operculados:</strong> <em>Fasciola hepatica</em>, <em>Paragonimus mexicanus</em>, <em>Diphyllobothrium</em>, huevos infértiles de <em>Ascaris</em> y huevos de <em>Taenia</em> tienen <strong>ρ &gt; 1.180</strong> (sedimentan y se descartan); además la hiperosmolaridad abre opérculos y los hunde ${c(1, 3, 4)}.`,
          `<strong>Lisis osmótica de trofozoítos y límite de tiempo:</strong> Destruye inmediatamente trofozoítos por choque osmótico; si la lectura supera <strong>20–30 min</strong>, los quistes se colapsan y deforman por plasmólisis ${c(1, 3, 4)}.`
        ]
      },
      svgTitle: "Principio de Flotación en Menisco (ZnSO₄ ρ = 1.180)",
      svgHtml: SVGS.dx02,
      svgCaption: "Condición de flotación: ρ parásito < 1.180 asciende al menisco; ρ > 1.180 sedimenta y se pierde [1][3][4].",
      steps: [
        { num: 1, title: "Homogeneización", text: "Suspender 1–2 g de heces en 10 mL de agua corriente y filtrar por gasa doble." },
        { num: 2, title: "Lavados", text: "Centrifugar a ≈500 ×g (1–2 min), decantar sobrenadante y repetir lavados hasta clarificar." },
        { num: 3, title: "Adición de ZnSO₄", text: "Decantar agua, agregar ZnSO₄ (ρ = 1.180 verificado con hidrómetro), resuspender y aforar." },
        { num: 4, title: "Centrifugación", text: "Centrifugar 1–2 min a ≈500 ×g sin freno brusco; colocar tubo vertical sin agitar." },
        { num: 5, title: "Lectura Inmediata", text: "Recoger película superficial con asa o cubreobjetos, agregar Lugol y leer en < 20–30 min." }
      ]
    },

    /* ======================================================================
       03 / 11 · CONCENTRACIÓN POR SEDIMENTACIÓN DE RITCHIE
       ====================================================================== */
    {
      id: "tecnicas-dx03",
      section: "tecnicas",
      subgroup: "temas",
      code: "DX03",
      orderLabel: "03 / 11",
      methodBadge: "CONCENTRACIÓN POR SEDIMENTACIÓN · RITCHIE",
      title: "Concentración por Sedimentación de Ritchie",
      shortTitle: "03 / 11 · Sedimentación Ritchie",
      subtitle: "Formol al 10 % – Acetato de Etilo (o Éter): método de concentración universal del CDC",
      accent: "cobalt",
      populated: true,
      sources: ["1", "3", "4"],
      quickCards: [
        {
          label: "MUESTRA Y PRESERVADOR",
          html: `Heces frescas o fijadas en <strong>formol al 10 %</strong> (o SAF); emplea <strong>acetato de etilo</strong> (preferido hoy por menor inflamabilidad que el éter) ${c(1, 3, 4)}.`
        },
        {
          label: "OBJETIVO MICROSCÓPICO",
          html: `Sedimento del fondo (en fresco y con Lugol a 10×/40×) o para frotis de tinción ácido-resistente modificada ${c(1, 3, 4)}.`
        },
        {
          label: "SENSIBILIDAD / ALCANCE",
          html: `<strong>Técnica universal de rutina del CDC:</strong> NO selecciona por densidad; concentra <strong>todos</strong> los huevos, quistes, larvas y ooquistes ${c(1, 3, 4)}.`
        }
      ],
      fundamentoBlock: {
        heading: "Fundamento Fisicoquímico (4 Capas por Centrifugación)",
        bullets: [
          `<strong>Sin selección por densidad (${t("sedimentacion_ritchie", "Ritchie")}):</strong> Emplea soluciones de menor densidad que las formas parasitarias para que <strong>todas</strong> se concentren en el fondo del tubo al centrifugar (≈500 ×g, 10 min) ${c(1, 3, 4)}.`,
          `<strong>Acción sinérgica de reactivos:</strong> El <strong>formol al 10 %</strong> fija la morfología e inactiva formas infectantes; el <strong>acetato de etilo / éter</strong> disuelve grasas y extrae detritos lipídicos formando un tapón compacto en la interfase que se descarta ${c(1, 3, 4)}.`
        ]
      },
      parasitosBlock: {
        heading: "Parásitos de Elección (Concentración Universal)",
        bullets: [
          `<strong>Elección obligada para huevos pesados y operculados:</strong> <em>Fasciola hepatica</em>, <em>Paragonimus mexicanus</em> (heces en niños), <em>Taenia</em> spp., <em>Schistosoma</em> y <strong>huevos infértiles de <em>Ascaris</em></strong> ${c(1, 3, 4)}.`,
          `<strong>También recupera:</strong> Todos los huevos ligeros, quistes de protozoarios, larvas de helmintos y <strong>ooquistes de coccidios</strong> (previo a tinción Kinyoun/ZN) ${c(1, 3, 4)}.`
        ]
      },
      alertBlock: {
        heading: "Limitaciones y Contraindicaciones Críticas",
        bullets: [
          `<strong>Destruye motilidad:</strong> El formol fija y mata; nunca detecta trofozoítos móviles (ni preserva bien trofozoítos frágiles) ${c(1, 4)}.`,
          `<strong>Campo más sucio:</strong> Produce un sedimento con mayor cantidad de detritos que la flotación de Faust (lectura más exigente) y es ligeramente menos eficiente que Faust para quistes de <em>Giardia</em> e <em>Hymenolepis nana</em> ${c(4)}.`
        ]
      },
      svgTitle: "Separación en 4 Capas tras Centrifugación (Ritchie)",
      svgHtml: SVGS.dx03,
      svgCaption: "Se despega el tapón de detritos, se decantan las 3 capas superiores y se examina únicamente el sedimento concentrado [1][3][4].",
      steps: [
        { num: 1, title: "Tamizado y Lavado", text: "Emulsionar heces en salina/formol, filtrar con gasa húmeda y centrifugar (500 ×g) para lavar." },
        { num: 2, title: "Fijación Formol", text: "Resuspender el sedimento en 10 mL de formol al 10 % y reposar 5–10 min para fijar." },
        { num: 3, title: "Acetato de Etilo", text: "Agregar 3–4 mL de acetato de etilo (o éter), tapar y agitar vigorosamente 30 s." },
        { num: 4, title: "Centrifugación", text: "Centrifugar a ≈500 ×g por 10 min obteniendo exactamente 4 capas diferenciadas." },
        { num: 5, title: "Decantación y Lectura", text: "Despegar tapón lipídico con aplicador, decantar 3 capas superiores y leer el sedimento con Lugol." }
      ]
    },

    /* ======================================================================
       04 / 11 · MÉTODO DE CINTA ADHESIVA PERIANAL DE GRAHAM
       ====================================================================== */
    {
      id: "tecnicas-dx04",
      section: "tecnicas",
      subgroup: "temas",
      code: "DX04",
      orderLabel: "04 / 11",
      methodBadge: "MUESTRA PERIANAL · MÉTODO DE GRAHAM",
      title: "Método de Cinta Adhesiva Perianal de Graham",
      shortTitle: "04 / 11 · Método de Graham",
      subtitle: "Recuperación mecánica de huevos perianales de Enterobius vermicularis (estándar de oro)",
      accent: "cobalt",
      populated: true,
      sources: ["1", "2", "3", "4"],
      quickCards: [
        {
          label: "MUESTRA Y MOMENTO",
          html: `<strong>Piel y pliegues perianales</strong> tomados <strong>al despertar, ANTES de defecar y ANTES del baño</strong> (sin talcos ni cremas) ${c(1, 2, 4)}.`
        },
        {
          label: "OBJETIVO MICROSCÓPICO",
          html: `Lectura directa a <strong>10×</strong> (barrido) y <strong>40×</strong> buscando huevos incoloros planoconvexos en "D" (50–60 × 20–30 µm) ${c(1, 3, 4)}.`
        },
        {
          label: "SENSIBILIDAD / ALCANCE",
          html: `1 toma ≈ <strong>50 %</strong>; <strong>3 tomas en días consecutivos ≈ 90 %</strong> (5–6 tomas ≈ 99 %). El CPS convencional falla en 85–95 % ${c(1, 3, 4)}.`
        }
      ],
      fundamentoBlock: {
        heading: "Fundamento Biológico y Mecánico",
        bullets: [
          `<strong>Por qué no sirve el CPS:</strong> La hembra grávida de <em>Enterobius vermicularis</em> migra por la noche desde el ciego hacia los <strong>pliegues perianales</strong> para oviponer 10,000–15,000 huevos recubiertos por una película albuminoide pegajosa — <strong>NO ovipone en la luz intestinal</strong> ${c(1, 2, 4)}.`,
          `<strong>Adherencia mecánica directa:</strong> La cinta adhesiva transparente presionada sobre la piel perianal recoge mecánicamente los huevos embrionados (y ocasionalmente hembras adultas) justo en el sitio anatómico donde se depositan ${c(1, 3, 4)}.`
        ]
      },
      parasitosBlock: {
        heading: "Parásitos de Elección",
        bullets: [
          `<strong><em>Enterobius vermicularis</em> (estándar de oro):</strong> Huevos asimétricos planoconvexos en forma de letra "D", transparentes con larva rabditiforme plegada en su interior ${c(1, 2, 3, 4)}.`,
          `<strong>Hallazgo secundario útil:</strong> También puede recuperar huevos radiados de <em>Taenia</em> spp. (especialmente <em>T. saginata</em> por salida activa de proglótidos) adheridos a la región perianal ${c(3, 4)}.`
        ]
      },
      alertBlock: {
        heading: "Limitaciones y Contraindicaciones Críticas",
        bullets: [
          `<strong>Errores preanalíticos que invalidan la toma:</strong> Bañarse o defecar antes de la toma arrastra los huevos; usar <strong>cinta opaca/mate/translúcida</strong> impide la observación microscópica (exige cinta 100 % transparente) ${c(1, 4)}.`,
          `<strong>Bioseguridad obligatoria:</strong> Los huevos embrionan en 4–6 h y son <strong>inmediatamente infectantes</strong> al manipular la laminilla (usar guantes y descontaminar superficies) ${c(1, 3, 4)}.`
        ]
      },
      svgTitle: "Principio de Adherencia Perianal (Graham)",
      svgHtml: SVGS.dx04,
      svgCaption: "Toma matutina antes de aseo o evacuación; 3 muestras en días consecutivos alcanzan ~90 % de sensibilidad [1][3][4].",
      steps: [
        { num: 1, title: "Preparación", text: "Montar una tira de cinta adhesiva 100 % transparente sobre un abatelenguas con el pegamento hacia afuera." },
        { num: 2, title: "Toma Matutina", text: "Al despertar (antes de baño o evacuación), separar glúteos y presionar suavemente en varios pliegues perianales." },
        { num: 3, title: "Montaje", text: "Extender la cinta con el lado adhesivo hacia abajo sobre un portaobjetos limpio sin dejar burbujas." },
        { num: 4, title: "Aclarado Opcional", text: "Opcionalmente levantar un extremo y colocar 1 gota de tolueno o xilol para aclarar detritos cutáneos." },
        { num: 5, title: "Serie de 3 Días", text: "Examinar a 10× y 40× buscando huevos en \"D\"; repetir durante 3 mañanas consecutivas antes de descartar." }
      ]
    },

    /* ======================================================================
       05 / 11 · TÉCNICA CUANTITATIVA DE KATO-KATZ
       ====================================================================== */
    {
      id: "tecnicas-dx05",
      section: "tecnicas",
      subgroup: "temas",
      code: "DX05",
      orderLabel: "05 / 11",
      methodBadge: "TÉCNICA CUANTITATIVA OMS · KATO-KATZ",
      title: "Técnica Cuantitativa de Kato-Katz",
      shortTitle: "05 / 11 · Kato-Katz (HPG)",
      subtitle: "Frotis grueso calibrado (41.7 mg) con celofán embebido en glicerina–verde de malaquita",
      accent: "cobalt",
      populated: true,
      sources: ["1", "3", "4"],
      quickCards: [
        {
          label: "MUESTRA Y CALIBRACIÓN",
          html: `Heces frescas pastosas/formadas tamizadas; plantilla volumétrica exacta de <strong>41.7 mg</strong> (factor multiplicador <strong>× 24 = HPG</strong>) ${c(1, 3, 4)}.`
        },
        {
          label: "OBJETIVO MICROSCÓPICO",
          html: `Conteo sistemático total del frotis a <strong>10×</strong> (confirmación a 40×) para clasificar intensidad <strong>OMS (leve / moderada / grave)</strong> ${c(1, 3, 4)}.`
        },
        {
          label: "SENSIBILIDAD / ALCANCE",
          html: `Estándar OMS en encuestas de geohelmintiasis y evaluación de desparasitación; <strong>cargas bajas requieren 2 frotis o varios días</strong> ${c(1, 3, 4)}.`
        }
      ],
      fundamentoBlock: {
        heading: "Fundamento Fisicoquímico (Calibración y Aclaramiento Óptico)",
        bullets: [
          `<strong>Calibración volumétrica (${t("kato_katz", "Kato-Katz")}):</strong> La plantilla retiene una masa fija de 41.7 mg de heces tamizadas, permitiendo extrapolar a huevos por gramo mediante <strong>HPG = huevos contados × (1000 / 41.7) = huevos × 24</strong> ${c(1, 3, 4)}.`,
          `<strong>Aclaramiento óptico por glicerina:</strong> La glicerina higroscópica deshidrata los detritos fecales e iguala su índice de refracción volviéndolos translúcidos mientras las cubiertas de los huevos resisten; el <strong>verde de malaquita</strong> al 3 % reduce el brillo y mejora el contraste ${c(1, 3, 4)}.`
        ]
      },
      parasitosBlock: {
        heading: "Parásitos de Elección y Umbrales OMS (HPG)",
        bullets: [
          `<strong>Geohelmintos (intensidad grave OMS):</strong> <em>Ascaris lumbricoides</em> (≥ 50,000 HPG; leve 1–4,999), <em>Trichuris trichiura</em> (≥ 10,000 HPG) y uncinarias (≥ 4,000 HPG; moderada 2,000–3,999) ${c(1, 3, 4)}.`,
          `<strong>Trematodos y cestodos con huevos gruesos:</strong> <em>Schistosoma mansoni</em> (≥ 400 HPG grave), <em>Fasciola hepatica</em> y <em>Taenia</em> spp. (evaluación de tasa de reducción de huevos y vigilancia de resistencia) ${c(1, 3, 4)}.`
        ]
      },
      alertBlock: {
        heading: "Limitaciones y Contraindicaciones Críticas",
        bullets: [
          `<strong>Ventana crítica para uncinarias (30–60 min):</strong> La glicerina sobreaclara rápidamente los huevos de cáscara fina de uncinarias hasta hacerlos <strong>invisibles</strong> tras 60 min (<em>Ascaris</em> y <em>Trichuris</em> toleran varias horas) ${c(1, 3, 4)}.`,
          `<strong>NO sirve para protozoarios, <em>Enterobius</em> ni <em>Strongyloides</em>:</strong> El aclaramiento destruye quistes/trofozoítos, no es apta para heces diarreicas líquidas ni para larvas, y el volumen pequeño (41.7 mg) puede dar falsos negativos en infecciones leves ${c(1, 3, 4)}.`
        ]
      },
      svgTitle: "Principio Cuantitativo y Aclaramiento Óptico (Kato-Katz)",
      svgHtml: SVGS.dx05,
      svgCaption: "La misma cifra de HPG implica distinta intensidad clínica según la especie (umbrales OMS) [1][3][4].",
      steps: [
        { num: 1, title: "Tamizado", text: "Presionar una malla de nylon o metal sobre heces frescas para separar fibras gruesas." },
        { num: 2, title: "Plantilla 41.7 mg", text: "Colocar plantilla perforada sobre el portaobjetos, llenar el orificio al ras y retirar verticalmente." },
        { num: 3, title: "Celofán Humectado", text: "Cubrir el cilindro fecal con celofán previamente remojado ≥24 h en glicerina–verde de malaquita." },
        { num: 4, title: "Compresión y Espera", text: "Comprimir suavemente contra superficie plana hasta extender en capa fina; aclarar 30–60 min." },
        { num: 5, title: "Conteo × 24", text: "Contar todos los huevos del frotis a 10× y multiplicar por 24 para reportar HPG e intensidad OMS." }
      ]
    },

    /* ======================================================================
       06 / 11 · TINCIONES ÁCIDO-ALCOHOL RESISTENTES MODIFICADAS (ZN / KINYOUN)
       ====================================================================== */
    {
      id: "tecnicas-dx06",
      section: "tecnicas",
      subgroup: "temas",
      code: "DX06",
      orderLabel: "06 / 11",
      methodBadge: "TINCIÓN ESPECIAL · COCCIDIOS INTESTINALES",
      title: "Tinciones Ácido-Alcohol Resistentes Modificadas",
      shortTitle: "06 / 11 · Kinyoun / ZN Modificado",
      subtitle: "Ziehl-Neelsen Modificado y Kinyoun en frío para ooquistes de coccidios intestinales",
      accent: "carmine",
      populated: true,
      sources: ["1", "2", "3", "4"],
      quickCards: [
        {
          label: "MUESTRA Y PRESERVADOR",
          html: `Sedimento de heces frescas o fijadas en <strong>formol al 10 %</strong> (preferiblemente concentrado por Ritchie antes del frotis) ${c(1, 3, 4)}.`
        },
        {
          label: "OBJETIVO MICROSCÓPICO",
          html: `Barrido a 40× y <strong>confirmación con inmersión 100×</strong> (micrómetro ocular): ooquistes <strong>rojo-magenta</strong> sobre fondo azul o verde ${c(1, 3, 4)}.`
        },
        {
          label: "SENSIBILIDAD / ALCANCE",
          html: `Imprescindible en diarrea acuosa persistente e <strong>inmunocompromiso (VIH)</strong>; el CPS rutinario en fresco pasa por alto a <em>Cryptosporidium</em> ${c(1, 2, 4)}.`
        }
      ],
      fundamentoBlock: {
        heading: "Fundamento Tintorial (Pared Lipídica — NO Ácidos Micólicos)",
        bullets: [
          `<strong>Química de la pared ooquística (${t("tincion_kinyoun", "Kinyoun / ZN modificado")}):</strong> La ácido-alcohol resistencia de los ooquistes coccidios obedece a una <strong>pared rica en lípidos y compuestos céreos</strong> (<em>NO ácidos micólicos</em>, exclusivos de <em>Mycobacterium</em>) que retiene la carbolfucsina tras el decolorante suave ${c(1, 3, 4)}.`,
          `<strong>Kinyoun (en frío) vs. ZN modificado:</strong> Kinyoun aumenta la concentración de fucsina básica y fenol para penetrar en frío <strong>sin calentar</strong>. El protocolo CDC emplea decolorante de <strong>H₂SO₄ al 10 % en etanol (2 min)</strong> (o H₂SO₄ acuoso al 1–3 % en variantes escolares), contrastando el fondo con azul de metileno o verde de malaquita ${c(1, 3, 4)}.`
        ]
      },
      parasitosBlock: {
        heading: "Diagnóstico Diferencial de Coccidios (Tamaño + Autofluorescencia UV)",
        bullets: [
          `<strong><em>Cryptosporidium</em> spp.:</strong> Ooquistes esféricos de <strong>4.2–5.4 µm</strong>, tinción rojo-magenta uniforme, 4 esporozoítos internos, <strong>NO autofluorescen</strong> con luz UV ${c(1, 2, 4)}.`,
          `<strong><em>Cyclospora cayetanensis</em> y <em>Cystoisospora belli</em>:</strong> <em>Cyclospora</em> mide <strong>8–10 µm</strong> (tinción variable de fucsia a incoloro "fantasma") y <em>C. belli</em> mide <strong>25–30 µm</strong> (ovalado con 1–2 esporoblastos); <strong>ambos autofluorescen azul/verde en UV</strong> ${c(2, 4)}.`
        ]
      },
      alertBlock: {
        heading: "Limitaciones y Contraindicaciones Críticas",
        bullets: [
          `<strong>TRAMPA CLÁSICA EN ESPUTO (<em>Paragonimus</em>):</strong> La tinción de Ziehl-Neelsen <strong>DESTRUYE los huevos de <em>Paragonimus mexicanus</em></strong> en esputo (hemoptisis que simula TB). Si se sospecha paragonimiasis, examinar siempre esputo en fresco (o digerido con NaOH al 3 % si es viscoso) ${c(1, 3, 4)}.`,
          `<strong>Errores técnicos frecuentes:</strong> No usar HCl-alcohol fuerte (3 % del ZN micobacteriano) porque decolora los ooquistes; siempre medir con micrómetro para distinguir <em>Cryptosporidium</em> (4–5 µm) de levaduras o <em>Cyclospora</em> (8–10 µm) ${c(1, 4)}.`
        ]
      },
      svgTitle: "Contraste Tintorial y Diferenciación de Coccidios (Kinyoun / ZN Mod.)",
      svgHtml: SVGS.dx06,
      svgCaption: "Ooquistes rojo-magenta sobre fondo verde/azul; pared rica en lípidos/ceras (NO ácidos micólicos) [1][3][4].",
      steps: [
        { num: 1, title: "Frotis y Fijación", text: "Extender sedimento de Ritchie en capa fina, secar al aire y fijar 1 min con metanol absoluto." },
        { num: 2, title: "Carbolfucsina", text: "Cubrir con carbolfucsina de Kinyoun en frío durante 5 min (sin calentar) y enjuagar con agua." },
        { num: 3, title: "Decoloración Suave", text: "Decolorar 2 min con H₂SO₄ 10 % en etanol (CDC) o H₂SO₄ acuoso 1–3 % hasta dejar de desprender color." },
        { num: 4, title: "Contratinción", text: "Enjuagar y contrateñir 1–2 min con azul de metileno al 0.3 % o verde de malaquita al 3 %." },
        { num: 5, title: "Lectura 100×", text: "Secar al aire y revisar con aceite de inmersión (100×), verificando diámetro en µm." }
      ]
    },

    /* ======================================================================
       07 / 11 · TINCIÓN TRICRÓMICA DE WHEATLEY / GOMORI (PVA)
       ====================================================================== */
    {
      id: "tecnicas-dx07",
      section: "tecnicas",
      subgroup: "temas",
      code: "DX07",
      orderLabel: "07 / 11",
      methodBadge: "TINCIÓN PERMANENTE · TRICRÓMICA DE WHEATLEY",
      title: "Tinción Tricrómica de Wheatley / Gomori",
      shortTitle: "07 / 11 · Tinción Tricrómica",
      subtitle: "Tinción permanente estándar de oro para arquitectura nuclear de protozoarios intestinales (PVA / SAF)",
      accent: "emerald",
      populated: true,
      sources: ["1", "2", "3", "4"],
      quickCards: [
        {
          label: "MUESTRA Y PRESERVADOR",
          html: `Heces preservadas en <strong>PVA (alcohol polivinílico)</strong>, fijador de Schaudinn o SAF. Indispensable para preservar trofozoítos delicados ${c(1, 3, 4)}.`
        },
        {
          label: "OBJETIVO MICROSCÓPICO",
          html: `Examen obligatorio con <strong>aceite de inmersión (100×)</strong>, revisando ≥300 campos: arquitectura nuclear y cromatina en alta resolución ${c(1, 4)}.`
        },
        {
          label: "SENSIBILIDAD / ALCANCE",
          html: `<strong>Estándar de oro CDC</strong> para identificar protozoarios intestinales en frotis permanentes y archivo de laminillas de referencia ${c(1, 4)}.`
        }
      ],
      fundamentoBlock: {
        heading: "Fundamento Tintorial Diferencial (3 Colorantes en Solución Ácida)",
        bullets: [
          `<strong>Mecanismo de la ${t("tincion_tricromica", "tinción tricrómica")}:</strong> Combina <strong>cromótropo 2R</strong> (rojo-púrpura), <strong>verde luz / verde rápido</strong> (verde-azul) y <strong>ácido fosfotúngstico</strong> en ácido acético; los colorantes compiten según tamaño molecular y permeabilidad tisular ${c(1, 3, 4)}.`,
          `<strong>Código cromático diagnóstico:</strong> La cromatina nuclear, el ${t("cariosoma", "cariosoma")}, los ${t("cuerpos_cromatoidales", "cuerpos cromatoidales")} y los eritrocitos fagocitados se tiñen de <strong>rojo-púrpura oscuro</strong>, mientras el citoplasma y el fondo quedan <strong>verde-azulados</strong> ${c(1, 3, 4)}.`
        ]
      },
      parasitosBlock: {
        heading: "Parásitos de Elección y Diferenciación Nuclear",
        bullets: [
          `<strong>Amebas intestinales:</strong> Distingue con precisión complejo <em>Entamoeba histolytica/E. dispar</em> (cariosoma central puntiforme, cromatina periférica fina, barras cromatoidales romas) frente a <em>E. coli</em> (cariosoma grande excéntrico, cromatina gruesa, cuerpos astillados), <em>Endolimax nana</em> e <em>Iodamoeba bütschlii</em> ${c(1, 3, 4)}.`,
          `<strong>Flagelados y otros protozoarios:</strong> Excelente detalle en trofozoítos/quistes de <em>Giardia duodenalis</em>, <em>Dientamoeba fragilis</em> (solo detectable en tinción permanente) y <em>Blastocystis</em> sp. ${c(1, 4)}.`
        ]
      },
      alertBlock: {
        heading: "Limitaciones y Contraindicaciones Críticas",
        bullets: [
          `<strong>NO diferencia <em>E. histolytica</em> de <em>E. dispar</em> ni <em>E. moshkovskii</em>:</strong> A menos que se observen trofozoítos con <strong>${t("eritrofagocitosis", "eritrofagocitosis")}</strong> inequívoca; de lo contrario informar "Complejo <em>E. histolytica/E. dispar</em>" y confirmar con ELISA Gal/GalNAc o PCR ${c(1, 2, 4)}.`,
          `<strong>Inadecuada para helmintos y coccidios:</strong> Los huevos de helmintos se sobrecolorean y deforman; los ooquistes de <em>Cryptosporidium</em> NO se tiñen adecuadamente (usar Kinyoun/ZN modificado) ${c(1, 4)}.`
        ]
      },
      svgTitle: "Contraste Nuclear en Tinción Tricrómica (E. histolytica vs. E. coli)",
      svgHtml: SVGS.dx07,
      svgCaption: "Cromótropo 2R (núcleos y barras rojo-púrpura) + Verde luz (citoplasma verde-azul) en frotis fijados con PVA/SAF [1][3][4].",
      steps: [
        { num: 1, title: "Frotis en PVA", text: "Preparar extensión fina de heces preservadas en PVA/Schaudinn y dejar secar completamente." },
        { num: 2, title: "Alcohol-Yodo", text: "Sumergir en etanol 70 % con yodo (si el fijador contiene mercurio) para eliminar cristales de HgCl₂." },
        { num: 3, title: "Tricrómico", text: "Teñir 10 min en solución tricrómica de Wheatley (cromótropo 2R + verde luz + ácido fosfotúngstico)." },
        { num: 4, title: "Diferenciación", text: "Enjuagar brevemente (1–3 s) en alcohol ácido al 90 % (ácido acético 0.45 %) para definir contraste." },
        { num: 5, title: "Deshidratación", text: "Deshidratar en alcoholes 95 %/100 %, aclarar en xilol, montar y examinar a 100× (inmersión)." }
      ]
    },

    /* ======================================================================
       08 / 11 · FROTIS SANGUÍNEO DELGADO Y GOTA GRUESA (GIEMSA / WRIGHT)
       ====================================================================== */
    {
      id: "tecnicas-dx08",
      section: "tecnicas",
      subgroup: "temas",
      code: "DX08",
      orderLabel: "08 / 11",
      methodBadge: "HEMOPARÁSITOS · GOTA GRUESA Y FROTIS DELGADO",
      title: "Frotis Sanguíneo Delgado y Gota Gruesa",
      shortTitle: "08 / 11 · Gota Gruesa y Frotis",
      subtitle: "Tinción de Giemsa / Wright (pH 7.2): detección de alta sensibilidad e identificación de especie",
      accent: "carmine",
      populated: true,
      sources: ["1", "2", "3", "4"],
      quickCards: [
        {
          label: "MUESTRA Y PRESERVADOR",
          html: `Sangre capilar (punción digital) o venosa en <strong>EDTA</strong> procesada en <strong>&lt; 1 h</strong> (el EDTA prolongado altera morfología eritrocitaria) ${c(1, 3, 4)}.`
        },
        {
          label: "OBJETIVO MICROSCÓPICO",
          html: `Inmersión <strong>100×</strong> con Giemsa tamponado <strong>pH 7.2</strong>: cromatina rojo-púrpura, citoplasma azul celeste y pigmento hemozoína pardo ${c(1, 3, 4)}.`
        },
        {
          label: "SENSIBILIDAD / ALCANCE",
          html: `La <strong>${t("gota_gruesa", "gota gruesa")}</strong> concentra <strong>20–40× más sangre</strong> que el frotis delgado (detecta/cuantifica); el <strong>frotis delgado</strong> identifica la especie ${c(1, 2, 4)}.`
        }
      ],
      fundamentoBlock: {
        heading: "Fundamento Dual (Lisis Osmótica vs. Fijación Metanólica)",
        bullets: [
          `<strong>Gota gruesa (NO fijar con metanol):</strong> Al teñir directamente con Giemsa acuoso ocurre <strong>deshemoglobinización osmótica</strong> (lisis de eritrocitos), dejando los parásitos libres y concentrados <strong>20–40×</strong> sobre un fondo transparente (función: <strong>DETECTAR y cuantificar</strong> parasitemia) ${c(1, 3, 4)}.`,
          `<strong>Frotis sanguíneo delgado (SÍ fijar con metanol):</strong> El metanol absoluto fija la monocapa celular preservando los glóbulos rojos intactos, su tamaño relativo y sus inclusiones (función: <strong>IDENTIFICAR ESPECIE</strong> y % de eritrocitos parasitados) ${c(1, 3, 4)}.`
        ]
      },
      parasitosBlock: {
        heading: "Parásitos de Elección y Rasgos Diagnósticos",
        bullets: [
          `<strong><em>Plasmodium vivax</em> (estándar de oro):</strong> En frotis delgado con Giemsa pH 7.2 muestra eritrocitos agrandados (1.5–2×) con <strong>${t("granulaciones_schuffner", "granulaciones de Schüffner")}</strong>, trofozoítos ameboides, esquizontes con 12–24 merozoítos y gametocitos grandes. Recordar tamizaje de G6PD previo a ${t("primaquina_g6pd", "primaquina")} ${c(1, 2, 4)}.`,
          `<strong><em>Trypanosoma cruzi</em> (solo fase aguda):</strong> Tripomastigotes en forma de "C" o "S" con cinetoplasto subterminal prominente; en fase aguda el <strong>microhematocrito (capilar) o método de Strout</strong> superan en sensibilidad al frotis simple ${c(1, 3, 4)}.`
        ]
      },
      alertBlock: {
        heading: "Limitaciones y Contraindicaciones Críticas",
        bullets: [
          `<strong>Nunca fijar la gota gruesa con metanol:</strong> Fijarla impide la lisis de los eritrocitos y convierte la gota en una masa opaca e ilegible; en paludismo, 1 lámina negativa NO descarta infección (repetir cada 8–12 h durante 48 h) ${c(1, 4)}.`,
          `<strong>Chagas crónico (TRAMPA CLÁSICA):</strong> En fase crónica la parasitemia es ultrabaja y la gota gruesa/frotis es casi siempre <strong>negativa</strong>; el diagnóstico exige <strong>≥2 pruebas serológicas de principio distinto</strong> (ELISA + IFI/HAI) ${c(1, 2, 4)}.`
        ]
      },
      svgTitle: "Complementariedad Diagnóstica: Gota Gruesa vs. Frotis Delgado",
      svgHtml: SVGS.dx08,
      svgCaption: "Gota gruesa sin metanol (lisis eritrocitaria, 20–40× sensibilidad) + Frotis fijado en metanol (morfología de especie) [1][3][4].",
      steps: [
        { num: 1, title: "Doble Extensión", text: "En un mismo portaobjetos preparar gota gruesa (≈1 cm, sangre desfibrinada) y frotis delgado con borde plumoso." },
        { num: 2, title: "Secado Completo", text: "Dejar secar ambas preparaciones al aire (proteger del polvo e insectos; nunca calentar)." },
        { num: 3, title: "Fijación Selectiva", text: "Fijar ÚNICAMENTE el frotis delgado con metanol absoluto (1 min), evitando que toque la gota gruesa." },
        { num: 4, title: "Tinción Giemsa", text: "Teñir con Giemsa recién diluido en tampón fosfato pH 7.2 (15–30 min); la gota gruesa se deshemoglobiniza." },
        { num: 5, title: "Lectura 100×", text: "Detectar y contar parásitos/200 leucocitos en gota gruesa; confirmar especie y Schüffner en frotis delgado." }
      ]
    },

    /* ======================================================================
       09 / 11 · PRUEBAS INMUNOLÓGICAS Y MOLECULARES (ELISA / EITB / PCR)
       ====================================================================== */
    {
      id: "tecnicas-dx09",
      section: "tecnicas",
      subgroup: "temas",
      code: "DX09",
      orderLabel: "09 / 11",
      methodBadge: "INMUNODIAGNÓSTICO & BIOLOGÍA MOLECULAR",
      title: "Pruebas Inmunológicas y Moleculares",
      shortTitle: "09 / 11 · ELISA, EITB y PCR",
      subtitle: "ELISA Coproantígenos, Inmunocromatografía (ICT), EITB (LLGP), Avidez IgG y PCR / qPCR / NAAT",
      accent: "cobalt",
      populated: true,
      sources: ["1", "2", "3", "4"],
      quickCards: [
        {
          label: "MUESTRA Y PRESERVADOR",
          html: `<strong>Coproantígenos / PCR fecal:</strong> heces frescas o congeladas (<strong>NO fijadas en formol</strong> para la mayoría de ELISA Ag). <strong>Serología:</strong> suero/LCR ${c(1, 4)}.`
        },
        {
          label: "OBJETIVO ANALÍTICO",
          html: `Antígenos parasitarios solubles (Gal/GalNAc, ${t("gsa_65", "GSA-65")}, HRP2/pLDH), anticuerpos específicos (IgG/IgM, ${t("eitb_llgp", "EITB")}) o ADN parasitario (qPCR/NAAT) ${c(1, 2, 4)}.`
        },
        {
          label: "SENSIBILIDAD / ALCANCE",
          html: `Superan las brechas de la microscopía: distinguen especies crípticas, detectan infecciones tisulares ocultas y datan infección en embarazo ${c(1, 2, 4)}.`
        }
      ],
      fundamentoBlock: {
        heading: "Fundamento Inmunoquímico y Molecular (3 Pilares)",
        bullets: [
          `<strong>ELISA de coproantígenos e ICT (flujo lateral):</strong> Capturan antígenos solubles mediante anticuerpos monoclonales sin depender de quistes intactos: <strong>lectina Gal/GalNAc (170 kDa)</strong> diferencia <em>E. histolytica</em> de <em>E. dispar</em>; <strong>${t("gsa_65", "GSA-65")} (65 kDa)</strong> es específico de <em>Giardia duodenalis</em>; ICT detecta <em>Cryptosporidium</em> o pLDH/HRP2 en malaria ${c(1, 2, 4)}.`,
          `<strong>Serología específica y ${t("eitb_llgp", "EITB (Western blot)")}:</strong> El EITB para neurocisticercosis usa 7 glucoproteínas purificadas por <strong>afinidad a lectina de lenteja (LLGP, 13–50 kDa)</strong> (~98 % sens. en ≥2 quistes viables, ~100 % espec.). En <em>Toxoplasma</em>, la <strong>${t("avidez_igg", "avidez de IgG")} alta</strong> excluye infección en los <strong>~4 meses previos</strong> (útil en 1.er trimestre); en Chagas crónico se exigen <strong>≥2 pruebas de distinto principio</strong> ${c(1, 2, 4)}.`,
          `<strong>PCR / qPCR y NAAT:</strong> Amplificación específica de ADN/ARN parasitario con sensibilidad/especificidad &gt;95–99 % (estándar de oro en <em>T. vaginalis</em> [NAAT], LCR para <em>Naegleria</em>/<em>Acanthamoeba</em>/<em>Balamuthia</em> y líquido amniótico ≥18 sem para toxoplasmosis congénita) ${c(2, 4)}.`
        ]
      },
      parasitosBlock: {
        heading: "Indicaciones de Primera Elección",
        bullets: [
          `<strong>Infecciones tisulares / extraintestinales:</strong> Absceso hepático amebiano (serología IgG + imagen), neurocisticercosis (EITB LLGP + TC/RM), Chagas crónico (2 serologías) y toxoplasmosis gestacional (IgG/IgM + avidez + PCR LA) ${c(1, 2, 4)}.`,
          `<strong>Diferenciación de especie y alta sensibilidad:</strong> <em>E. histolytica</em> vs. <em>E. dispar</em> (ELISA Gal/GalNAc o PCR), <em>Giardia</em> con CPS negativos (GSA-65), <em>T. vaginalis</em> (NAAT) y amebas de vida libre (PCR multiplex en LCR/biopsia) ${c(2, 4)}.`
        ]
      },
      alertBlock: {
        heading: "Limitaciones y Contraindicaciones Críticas",
        bullets: [
          `<strong>Trampa del formol y las IgM persistentes:</strong> El formol desnaturaliza epítopos (invalida la mayoría de ELISA de coproantígenos y reduce el rendimiento de PCR). En <em>Toxoplasma</em>, la <strong>IgM puede persistir &gt;1 año</strong> y por sí sola NO confirma infección aguda reciente ${c(2, 4)}.`,
          `<strong>Limitaciones de EITB y pruebas rápidas (ICT):</strong> El EITB en NCC pierde sensibilidad en <strong>quiste único parenquimatoso o lesiones calcificadas</strong> (~50–70 %); las ICT de malaria NO cuantifican parasitemia y pueden dar falsos negativos en parasitemias muy bajas ${c(1, 4)}.`
        ]
      },
      svgTitle: "Plataformas Inmunológicas y Moleculares (ELISA Ag · EITB · qPCR)",
      svgHtml: SVGS.dx09,
      svgCaption: "ELISA coproantígenos (Gal/GalNAc, GSA-65), EITB con glucoproteínas LLGP (7 bandas) y amplificación qPCR/NAAT [1][2][4].",
      steps: [
        { num: 1, title: "Muestra Adecuada", text: "Enviar heces frescas/congeladas (sin formol) para Ag/PCR, suero para serología o LCR/LA para qPCR." },
        { num: 2, title: "Extracción / Captura", text: "Inmovilizar antígeno/anticuerpo en placa o tira (ELISA/ICT/EITB) o extraer ADN purificado (PCR)." },
        { num: 3, title: "Unión / Amplificación", text: "Incubar con conjugado enzimático o ejecutar ciclos térmicos con cebadores específicos de especie." },
        { num: 4, title: "Revelado / Señal", text: "Leer absorbancia colorimétrica, bandas diagnósticas (LLGP) o curva de fluorescencia (Ct en qPCR)." },
        { num: 5, title: "Correlación Clínica", text: "Integrar con clínica e imagen (TC/RM en NCC, edad gestacional en avidez IgG, 2 serologías en Chagas)." }
      ]
    }
  ];

  /* ========================================================================
     2 DIAPOSITIVAS DE SÍNTESIS COMPARATIVA DE LABORATORIO (10 / 11 y 11 / 11)
     ======================================================================== */
  const sintesis = [
    /* ======================================================================
       10 / 11 · SÍNTESIS 01 — ALGORITMO DE SELECCIÓN POR MUESTRA CLÍNICA
       ====================================================================== */
    {
      id: "tecnicas-s01",
      section: "tecnicas",
      subgroup: "sintesis",
      code: "S01",
      orderLabel: "10 / 11",
      methodBadge: "SÍNTESIS DIAGNÓSTICA 01 · ALGORITMO POR MUESTRA",
      title: "Algoritmo de Selección Diagnóstica por Muestra Clínica",
      shortTitle: "10 / 11 · Algoritmo por Muestra",
      subtitle: "Cruce interactivo de Muestra Biológica → Sospecha Clínica → Técnica de Elección → Estadio Diagnóstico → Trampa a Evitar",
      accent: "emerald",
      populated: true,
      sources: ["1", "2", "3", "4"],
      filters: [
        { key: "all", label: "Todas las muestras (18)" },
        { key: "heces", label: "Heces / Perianal (9)" },
        { key: "sangre", label: "Sangre / Suero (5)" },
        { key: "otras", label: "LCR / Esputo / Exudado / Piel (4)" }
      ],
      rows: [
        {
          group: "heces",
          muestra: "Heces líquidas frescas (<30 min, sin refrigerar)",
          sospecha: "Disentería amebiana (<em>Entamoeba histolytica</em>)",
          tecnica: "Directo en salina 0.85 % + Tricrómica (PVA) + ELISA Gal/GalNAc o PCR",
          estadio: "Trofozoíto móvil con eritrofagocitosis (o antígeno 170 kDa)",
          trampa: "Refrigerar la muestra o reportar <em>E. histolytica</em> solo por quistes tetranucleados (indistinguibles de <em>E. dispar</em>).",
          targetSlideId: "teoria-p01"
        },
        {
          group: "heces",
          muestra: "Heces seriadas (3 días alternos)",
          sospecha: "Diarrea malabsortiva / esteatorrea (<em>Giardia duodenalis</em>)",
          tecnica: "Flotación de Faust / Ritchie + ELISA coproantígeno <strong>GSA-65</strong>",
          estadio: "Quistes ovalados (4 núcleos) o trofozoítos piriformes",
          trampa: "Descartar con 1 solo CPS negativo (excreción intermitente) o pedir formol para ELISA Ag.",
          targetSlideId: "teoria-p02"
        },
        {
          group: "heces",
          muestra: "Heces líquidas / concentrado Ritchie",
          sospecha: "Diarrea acuosa prolongada o VIH (<em>Cryptosporidium</em> spp.)",
          tecnica: "<strong>Kinyoun / Ziehl-Neelsen modificado</strong> (100×) o ICT / PCR",
          estadio: "Ooquistes rojo-magenta 4.2–5.4 µm (NO autofluorescen)",
          trampa: "Confiar en CPS directo o tinción tricrómica (no los tiñe) o confundir con <em>Cyclospora</em> (8–10 µm, UV+).",
          targetSlideId: "teoria-p03"
        },
        {
          group: "heces",
          muestra: "Heces frescas (<30 min) o formol 10 %",
          sospecha: "Colitis en contacto porcino (<em>Balantioides coli</em>)",
          tecnica: "Directo en fresco (10×/40×) + Sedimentación de Ritchie",
          estadio: "Trofozoíto ciliado gigante (50–100 µm) o quiste con macronúcleo",
          trampa: "Confundir el quiste con un huevo de helminto por su gran tamaño (40–60 µm).",
          targetSlideId: "teoria-p04"
        },
        {
          group: "heces",
          muestra: "Cinta adhesiva perianal matutina (3 días)",
          sospecha: "Prurito anal nocturno infantil (<em>Enterobius vermicularis</em>)",
          tecnica: "<strong>Método de Graham</strong> (antes de baño y evacuación)",
          estadio: "Huevos incoloros planoconvexos en \"D\" (50–60 µm)",
          trampa: "Pedir CPS coproparasitoscópico de rutina (85–95 % falsos negativos) o usar cinta opaca/mate.",
          targetSlideId: "teoria-n02"
        },
        {
          group: "heces",
          muestra: "Heces frescas o fijadas en formol 10 %",
          sospecha: "Ascariasis / geohelmintos (<em>Ascaris lumbricoides</em>)",
          tecnica: "Ritchie (recupera fértiles e infértiles) + <strong>Kato-Katz</strong> (HPG)",
          estadio: "Huevos mamelonados fértiles/infértiles o gusano adulto",
          trampa: "Usar solo Faust (pierde huevos infértiles pesados) o leer Kato-Katz >60 min si coexisten uncinarias.",
          targetSlideId: "teoria-n01"
        },
        {
          group: "heces",
          muestra: "Heces frescas (NUNCA refrigeradas)",
          sospecha: "Sospecha de hiperinfección / larvas (<em>Strongyloides stercoralis</em>)",
          tecnica: `<strong>${t("baermann_harada", "Baermann")}</strong> (larvas L1 vivas) o cultivo en placa de agar`,
          estadio: "Larvas rabditiformes L1 (vestíbulo bucal corto, primordio genital grande)",
          trampa: "Refrigerar las heces (inmoviliza larvas e invalida Baermann) o confundir Baermann con Harada-Mori.",
          targetSlideId: "tecnicas-s02"
        },
        {
          group: "heces",
          muestra: "Heces (Ritchie) + Proglótidos grávidos",
          sospecha: "Teniasis intestinal (<em>Taenia solium</em> vs. <em>T. saginata</em>)",
          tecnica: "Ritchie + conteo de ramas uterinas (lactofenol / tinta china) o escólex",
          estadio: "Huevos con embrióforo radiado (género); proglótido ≤13 vs. >15 ramas (especie)",
          trampa: "Diferenciar especie a partir del huevo (son idénticos al microscopio) o usar Faust (baja recuperación).",
          targetSlideId: "teoria-c01"
        },
        {
          group: "heces",
          muestra: "Heces seriadas (Ritchie) / Bilis",
          sospecha: "Fasciolosis biliar crónica (<em>Fasciola hepatica</em>)",
          tecnica: "<strong>Sedimentación de Ritchie</strong> (o sedimentación rápida de Lumbreras) + serología en fase aguda",
          estadio: "Huevos operculados gigantes (130–150 µm) sin hombros",
          trampa: "Pedir flotación de Faust (se hunden y descartan) o buscar huevos en fase migratoria aguda (prepatente).",
          targetSlideId: "teoria-t01"
        },
        {
          group: "sangre",
          muestra: "Sangre capilar / EDTA (<1 h)",
          sospecha: "Fiebre terciana (<em>Plasmodium vivax</em>)",
          tecnica: "<strong>Gota gruesa</strong> (detectar/cuantificar) + <strong>Frotis delgado</strong> Giemsa pH 7.2",
          estadio: "Trofozoítos ameboides, esquizontes y eritrocitos con Schüffner",
          trampa: "Fijar gota gruesa con metanol o descartar con una sola muestra negativa (repetir c/8–12 h × 48 h).",
          targetSlideId: "teoria-p11"
        },
        {
          group: "sangre",
          muestra: "Sangre periférica (fase aguda)",
          sospecha: "Enfermedad de Chagas aguda / congénita (<em>Trypanosoma cruzi</em>)",
          tecnica: "<strong>Microhematocrito / Strout</strong> (concentración) + Gota gruesa / PCR",
          estadio: "Tripomastigotes sanguíneos en \"C\" o \"S\" con cinetoplasto grande",
          trampa: "Pedir solo serología IgG en los primeros días (aún negativa) o conformarse con un frotis simple.",
          targetSlideId: "teoria-p06"
        },
        {
          group: "sangre",
          muestra: "Suero (fase crónica)",
          sospecha: "Cardiopatía / megavísceras chagásicas (<em>Trypanosoma cruzi</em>)",
          tecnica: "<strong>≥2 pruebas serológicas de principio distinto</strong> (ELISA + IFI / HAI)",
          estadio: "Anticuerpos IgG anti-<em>T. cruzi</em> concordantes",
          trampa: "Solicitar gota gruesa o frotis sanguíneo (parasitemia ultrabaja; casi siempre falso negativo).",
          targetSlideId: "teoria-p06"
        },
        {
          group: "sangre",
          muestra: "Suero materno (1.er trim.) / Líquido amniótico (≥18 sem)",
          sospecha: "Toxoplasmosis en embarazo (<em>Toxoplasma gondii</em>)",
          tecnica: "IgG + IgM + <strong>Avidez de IgG</strong> (suero) + <strong>PCR en LA</strong> (≥18 sem)",
          estadio: "Alta avidez excluye infección en ~4 meses previos; ADN fetal en LA",
          trampa: "Asumir infección aguda solo por IgM positiva (persiste >1 año) o usar avidez alta tardía en 3.er trimestre.",
          targetSlideId: "teoria-p08"
        },
        {
          group: "sangre",
          muestra: "Suero + Neuroimagen (TC / RM)",
          sospecha: "Neurocisticercosis / Absceso hepático amebiano",
          tecnica: "NCC: <strong>EITB (LLGP, 7 bandas)</strong> + TC/RM. AHA: Serología IgG + US/TC",
          estadio: "NCC: escólex en \"hoyo con punto\" + bandas LLGP. AHA: IgG >90 %",
          trampa: "Buscar huevos de <em>Taenia</em> en heces para descartar NCC o esperar CPS positivo en AHA (negativo en >80 %).",
          targetSlideId: "teoria-c02"
        },
        {
          group: "otras",
          muestra: "LCR fresco inmediato (sin refrigerar)",
          sospecha: "Meningoencefalitis fulminante tras agua dulce tibia (<em>Naegleria fowleri</em>)",
          tecnica: "<strong>Examen en fresco directo</strong> (placa tibia) + Giemsa/Wright + PCR LCR",
          estadio: "Trofozoítos ameboides móviles con lobópodos eruptivos (15–25 µm)",
          trampa: "Refrigerar/centrifugar el LCR o hacer tinción de <strong>Gram (destruye los trofozoítos)</strong>.",
          targetSlideId: "teoria-p10"
        },
        {
          group: "otras",
          muestra: "Exudado vaginal / uretral o primera orina",
          sospecha: "Leucorrea espumosa / pH >4.5 / cérvix en fresa (<em>Trichomonas vaginalis</em>)",
          tecnica: "<strong>NAAT (estándar de oro)</strong> o examen en fresco inmediato en salina a 37 °C",
          estadio: "Trofozoítos piriformes con movimiento espasmódico/rotatorio (sin quiste)",
          trampa: "Enfriar la muestra o demorar >15–30 min el fresco (pierde motilidad y sensibilidad cae a ~50–60 %).",
          targetSlideId: "teoria-p09"
        },
        {
          group: "otras",
          muestra: "Raspado/impronta de borde activo indurado de úlcera",
          sospecha: "Úlcera de los chicleros (<em>Leishmania mexicana</em>)",
          tecnica: "Frotis teñido con <strong>Giemsa</strong> (100×) + cultivo NNN / PCR de especie",
          estadio: "Amastigotes intracelulares en macrófagos (núcleo + cinetoplasto en barra)",
          trampa: "Tomar muestra del <strong>centro necrótico</strong> (solo detritos/bacterias) o confundir con <em>Histoplasma</em> (sin cinetoplasto).",
          targetSlideId: "teoria-p07"
        },
        {
          group: "otras",
          muestra: "Esputo matutino en fresco (o digerido con NaOH 3 %) + heces (Ritchie)",
          sospecha: "Hemoptisis crónica / \"pseudotuberculosis\" (<em>Paragonimus mexicanus</em>)",
          tecnica: "Examen de <strong>esputo en fresco</strong> (10×/40×) + Ritchie en heces (niños)",
          estadio: "Huevos pardo-dorados operculados con hombros marcados (80–100 µm)",
          trampa: "Solicitar <strong>Ziehl-Neelsen en esputo (destruye los huevos de <em>Paragonimus</em>)</strong> o pedir Faust en heces.",
          targetSlideId: "teoria-t02"
        }
      ]
    },

    /* ======================================================================
       11 / 11 · SÍNTESIS 02 — MATRIZ COMPARATIVA Y LOS 6 ERRORES CLÁSICOS
       ====================================================================== */
    {
      id: "tecnicas-s02",
      section: "tecnicas",
      subgroup: "sintesis",
      code: "S02",
      orderLabel: "11 / 11",
      methodBadge: "SÍNTESIS DIAGNÓSTICA 02 · MATRIZ COMPARATIVA",
      title: "Matriz Comparativa de Concentración, Tinciones y Errores Clásicos",
      shortTitle: "11 / 11 · Matriz Comparativa",
      subtitle: "Directo vs. Faust vs. Ritchie vs. Kato-Katz · Tricrómica vs. Kinyoun vs. Giemsa · Los 6 Errores de Examen",
      accent: "cobalt",
      populated: true,
      sources: ["1", "2", "3", "4"],
      concentracionRows: [
        {
          metodo: "Directo en Fresco",
          sub: "NaCl 0.85 % + Lugol",
          principio: "Isotónico (vivo) + yodo (contraste)",
          recupera: "Trofozoítos móviles (único), quistes y huevos en carga media/alta",
          pierde: "Cargas bajas; no concentra; <em>Enterobius</em> y <em>Cryptosporidium</em>",
          regla: "Heces líquidas <30 min; nunca refrigerar ni teñir ambos campos."
        },
        {
          metodo: "Flotación de Faust",
          sub: "ZnSO₄ ρ = 1.180",
          principio: "Gravedad específica (menisco limpio)",
          recupera: "Quistes (<em>Giardia</em>, amebas) y huevos ligeros (<em>Ascaris</em> fértil, uncinarias)",
          pierde: "Operculados/pesados (<em>Fasciola</em>, <em>Paragonimus</em>, <em>Taenia</em>, <em>Ascaris</em> infértil) y trofozoítos",
          regla: "Leer en <20–30 min o los quistes se colapsan; ρ = 1.200 si hay formol."
        },
        {
          metodo: "Sedimentación Ritchie",
          sub: "Formol 10 % + Acetato etilo",
          principio: "Sedimentación universal + extracción lipídica",
          recupera: "<strong>TODOS:</strong> huevos pesados/operculados, ligeros, quistes, larvas y ooquistes",
          pierde: "Trofozoítos móviles (formol fija y mata); campo con más detritos",
          regla: "Estándar de rutina CDC; 500 ×g × 10 min → 4 capas."
        },
        {
          metodo: "Kato-Katz (OMS)",
          sub: "41.7 mg + Glicerina",
          principio: "Calibración cuantitativa (N × 24 = HPG) + aclarado",
          recupera: "Conteo HPG de <em>Ascaris</em>, <em>Trichuris</em>, uncinarias, <em>S. mansoni</em>, <em>Fasciola</em>",
          pierde: "Protozoarios, larvas (<em>Strongyloides</em>), <em>Enterobius</em> y heces líquidas",
          regla: "Leer en 30–60 min para uncinarias (desaparecen tras 60 min)."
        }
      ],
      larvasNote: {
        title: "Nota Diferencial Obligatoria · Baermann vs. Harada-Mori (Larvas en Heces)",
        text: "<strong>Baermann</strong> recupera larvas <strong>L1 rabditiformes vivas</strong> de <em>Strongyloides stercoralis</em> en 1–4 h aprovechando su hidrotropismo/termotropismo positivo (agua tibia 37–45 °C; nunca refrigerar heces). <strong>Harada-Mori</strong> incuba papel filtro 5–10 días (25–28 °C) para cultivar huevos hasta <strong>larvas L3 filariformes infectantes</strong> y diferenciar <em>Necator</em> vs. <em>Ancylostoma</em> vs. <em>Strongyloides</em> (riesgo biológico percutáneo)."
      },
      tincionesRows: [
        {
          tincion: "Tricrómica (Wheatley)",
          muestra: "Heces en PVA / SAF",
          color: "Núcleos rojo-púrpura; citoplasma verde-azul",
          uso: "Estándar de oro para arquitectura nuclear de amebas y flagelados intestinales (100×)",
          limite: "NO distingue <em>E. histolytica/E. dispar</em> sin eritrofagocitosis; NO tiñe <em>Cryptosporidium</em>."
        },
        {
          tincion: "Kinyoun / ZN Modificado",
          muestra: "Sedimento Ritchie (Formol)",
          color: "Ooquistes rojo-magenta; fondo azul o verde",
          uso: "<em>Cryptosporidium</em> (4–5 µm, UV−), <em>Cyclospora</em> (8–10 µm, UV+) y <em>C. belli</em> (25–30 µm, UV+)",
          limite: "Pared lipídica/cérea (NO ácidos micólicos); en esputo <strong>destruye huevos de <em>Paragonimus</em></strong>."
        },
        {
          tincion: "Giemsa / Wright (pH 7.2)",
          muestra: "Sangre (Gota/Frotis), LCR, Raspado piel",
          color: "Cromatina rojo-púrpura; citoplasma azul celeste",
          uso: "<em>Plasmodium</em> (Schüffner), <em>T. cruzi</em> agudo, amastigotes de <em>L. mexicana</em>, <em>N. fowleri</em>",
          limite: "Nunca fijar gota gruesa con metanol; en Chagas crónico casi siempre negativa (usar 2 serologías)."
        }
      ],
      sixErrors: [
        {
          num: "01",
          title: "Pedir Faust para huevos pesados",
          text: "<em>Fasciola</em>, <em>Paragonimus</em>, <em>Taenia</em> y <em>Ascaris</em> infértil tienen ρ > 1.180: se hunden y descartan. Usar siempre <strong>sedimentación de Ritchie</strong>."
        },
        {
          num: "02",
          title: "Refrigerar heces o usar Lugol para trofozoítos",
          text: "El frío inmoviliza y redondea trofozoítos; el Lugol y el ZnSO₄ los matan/lisan. Examinar <strong>fresco en salina 0.85 % en &lt;30 min</strong>."
        },
        {
          num: "03",
          title: "Reportar E. histolytica solo por quistes",
          text: "Los quistes de 4 núcleos son idénticos a <em>E. dispar</em> y <em>E. moshkovskii</em>. Exige <strong>eritrofagocitosis, ELISA Gal/GalNAc o PCR</strong>."
        },
        {
          num: "04",
          title: "Buscar Enterobius en CPS de rutina",
          text: "La hembra ovipone en pliegues perianales (CPS falla en 85–95 %). Solicitar <strong>cinta de Graham matutina × 3 días</strong>."
        },
        {
          num: "05",
          title: "Un solo CPS negativo o frotis en Chagas crónico",
          text: "En intestinales la excreción es intermitente (serie de 3 días alternos). En Chagas crónico se requieren <strong>2 serologías distintas</strong>."
        },
        {
          num: "06",
          title: "ZN en esputo para Paragonimus / \"quistes\" de helmintos",
          text: "Los helmintos <strong>NO se enquistan</strong>; el ZN en esputo <strong>destruye los huevos de <em>Paragonimus</em></strong>; en <em>P. vivax</em> siempre pedir <strong>G6PD</strong> antes de primaquina."
        }
      ]
    }
  ];

  return { temas, sintesis };
})();
