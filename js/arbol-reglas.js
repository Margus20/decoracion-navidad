// ============ REGLAS DEL ÁRBOL (arbol-reglas.js) ============

// Funciones auxiliares para evaluar posiciones
function estaArriba(a, b) {
    if (!a || !b) return 0;
    const ca = centro(a);
    const cb = centro(b);
    return ca.y < cb.y ? 1 : 0;
}

function estaCercaDe(a, b, umbral) {
    if (!a || !b) return 0;
    return cerca(a, b, umbral) ? 1 : 0;
}

function estaEnZonaInferior(el, umbralY) {
    if (!el) return 0;
    const c = centro(el);
    const yPct = (c.y / window.innerHeight) * 100;
    return yPct >= umbralY ? 1 : 0;
}

function estaEnZonaSuperior(el, umbralY) {
    if (!el) return 0;
    const c = centro(el);
    const yPct = (c.y / window.innerHeight) * 100;
    return yPct <= umbralY ? 1 : 0;
}

// Lista de criterios del Árbol (suma 100 puntos)
const criterios = [
    {
        id: 'estrella_arriba',
        peso: 20,
        eval: function(m) {
            if (!m.estrella || !m.arbol) return 0;
            return estaArriba(m.estrella, m.arbol);
        }
    },
    {
        id: 'adornos_cerca_arbol',
        peso: 25,
        eval: function(m) {
            if (!m.arbol) return 0;
            let suma = 0;
            let total = 0;
            ['bombilla', 'lazo', 'baston'].forEach(id => {
                if (m[id]) {
                    suma += estaCercaDe(m[id], m.arbol, 25);
                    total++;
                }
            });
            return total > 0 ? suma / total : 0;
        }
    },
    {
        id: 'figuras_base',
        peso: 15,
        eval: function(m) {
            let suma = 0;
            let total = 0;
            ['cascanuez', 'osito'].forEach(id => {
                if (m[id]) {
                    suma += estaEnZonaInferior(m[id], 60);
                    total++;
                }
            });
            return total > 0 ? suma / total : 0;
        }
    },
    {
        id: 'bambalina_arriba',
        peso: 10,
        eval: function(m) {
            if (!m.bambalina) return 0;
            return estaEnZonaSuperior(m.bambalina, 40);
        }
    },
    {
        id: 'equilibrio',
        peso: 20,
        eval: function(m) {
            if (!m.arbol) return 0;
            const centroArbol = centro(m.arbol).x;
            let izquierda = 0;
            let derecha = 0;
            ['bombilla', 'lazo', 'baston', 'cascanuez', 'osito'].forEach(id => {
                if (m[id]) {
                    const cx = centro(m[id]).x;
                    if (cx < centroArbol) izquierda++;
                    else derecha++;
                }
            });
            if (izquierda === 0 && derecha === 0) return 0.5;
            const total = izquierda + derecha;
            const proporcion = Math.min(izquierda, derecha) / total;
            return Math.min(1, proporcion * 2);
        }
    },
    {
        id: 'todas_presentes',
        peso: 10,
        eval: function(m) {
            const todas = idsNecesarios.every(id => m[id]);
            return todas ? 1 : 0;
        }
    }
];

// Función principal: calcular el puntaje general (0 a 100)
function calcularScoreGeneral() {
    let total = 0;
    const m = obtenerMapa();
    criterios.forEach(c => {
        const val = c.eval(m);
        total += val * c.peso;
    });
    return Math.min(100, total);
}
