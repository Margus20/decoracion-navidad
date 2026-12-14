// ============ TRADUCCIONES DE LAS REGLAS DEL ÁRBOL (idioma-arbol-reglas.js) ============
// Archivo complementario al idioma.js principal.
// Agrega las 6 claves de las reglas reconstruidas del Árbol en ambos idiomas.

(function () {
    'use strict';

    function agregarReglasArbol() {
        if (!window.SistemaIdioma || !window.SistemaIdioma.traducciones) return;

        const traducciones = window.SistemaIdioma.traducciones;

        // Español
        if (traducciones.es) {
            traducciones.es.rule_arbol_presente = 'El Árbol está en la escena';
            traducciones.es.rule_estrella_en_copa = 'La Estrella en la copa del Árbol';
            traducciones.es.rule_cascanuez_en_frente = 'El Cascanueces al frente (base) del Árbol';
            traducciones.es.rule_adornos_sobre_arbol = 'Adornos colocados sobre el Árbol';
            traducciones.es.rule_adornos_distribuidos = 'Adornos sin solaparse';
            traducciones.es.rule_todas_presentes = 'Las 8 piezas colocadas';
        }

        // Inglés
        if (traducciones.en) {
            traducciones.en.rule_arbol_presente = 'The Tree is on the scene';
            traducciones.en.rule_estrella_en_copa = 'The Star on the top of the Tree';
            traducciones.en.rule_cascanuez_en_frente = 'The Nutcracker at the front (base) of the Tree';
            traducciones.en.rule_adornos_sobre_arbol = 'Ornaments placed on the Tree';
            traducciones.en.rule_adornos_distribuidos = 'Ornaments not overlapping';
            traducciones.en.rule_todas_presentes = 'All 8 pieces placed';
        }
    }

    // Ejecutar cuando el SistemaIdioma esté listo
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', agregarReglasArbol);
    } else {
        agregarReglasArbol();
    }
})();
