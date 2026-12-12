// ============ REGLAS DEL ÁRBOL (arbol-reglas.js) ============
// Reglas reconstruidas según la memoria del autor del juego:
// - El Árbol debe estar en la escena
// - La Estrella debe estar en la copa del Árbol (regla ineludible)
// - El Cascanueces debe estar al frente (base) del Árbol
// - Los demás adornos van sobre el Árbol, distribuidos sin solaparse
// - Las 8 piezas deben estar presentes

// --- Funciones auxiliares ---

// ¿El elemento A está dentro del recuadro del árbol?
function dentroDelArbol(a, arbol) {
    if (!a || !arbol) return false;
    return dentroDe(a, arbol);
}

// ¿El elemento A está en la COPA (tercio superior) del árbol?
function estaEnCopaDelArbol(a, arbol) {
    if (!a || !arbol) return 0;
    const ca = centro(a);
    const rb = arbol.getBoundingClientRect();
    if (ca.x < rb.left || ca.x > rb.right) return 0;
    const limiteCopa = rb.top + rb.height / 3;
    return ca.y <= limiteCopa ? 1 : 0;
}

// ¿El elemento A está en la BASE / FRENTE (tercio inferior) del árbol?
function estaEnBaseDelArbol(a, arbol) {
    if (!a || !arbol) return 0;
    const ca = centro(a);
    const rb = arbol.getBoundingClientRect();
    if (ca.x < rb.left || ca.x > rb.right) return 0;
    const limiteBase = rb.top + (rb.height * 2) / 3;
    return ca.y >= limiteBase ? 1 : 0;
}

// ¿Dos adornos se solapan? (sus rectángulos se intersectan)
function seSolapan(a, b) {
    if (!a || !b) return false;
    const ra = a.getBoundingClientRect();
    const rb = b.getBoundingClientRect();
    // Hay solapamiento si los rectángulos se intersectan en ambos ejes
    const solapanX = !(ra.right < rb.left || ra.left > rb.right);
    const solapanY = !(ra.bottom < rb.top || ra.top > rb.bottom);
    return solapanX && solapanY;
}

// ¿Los adornos están distribuidos sin solaparse?
function adornosDistribuidos(adornos) {
    if (adornos.length < 2) return adornos.length === 1 ? 1 : 0;
    let paresOk = 0;
    let paresTotal = 0;
    for (let i = 0; i < adornos.length; i++) {
        for (let j = i + 1; j < adornos.length; j++) {
            paresTotal++;
            if (!seSolapan(adornos[i], adornos[j])) paresOk++;
        }
    }
    return paresTotal > 0 ? paresOk / paresTotal : 0;
}

// --- Lista de criterios (suma 100 puntos, todos alcanzables) ---
const criterios = [
    {
        id: 'arbol_presente',
        nombre: 'El Árbol está en la escena',
        peso: 10,
        eval: function(m) { return m.arbol ? 1 : 0; }
    },
    {
        id: 'estrella_en_copa',
        nombre: 'La Estrella en la copa del Árbol',
        peso: 20,
        eval: function(m) {
            if (!m.estrella || !m.arbol) return 0;
            return estaEnCopaDelArbol(m.estrella, m.arbol);
        }
    },
    {
        id: 'cascanuez_en_frente',
        nombre: 'El Cascanueces al frente (base) del Árbol',
        peso: 15,
        eval: function(m) {
            if (!m.cascanuez || !m.arbol) return 0;
            return estaEnBaseDelArbol(m.cascanuez, m.arbol);
        }
    },
    {
        id: 'adornos_sobre_arbol',
        nombre: 'Adornos colocados sobre el Árbol',
        peso: 20,
        eval: function(m) {
            if (!m.arbol) return 0;
            const idsAdornos = ['bambalina', 'baston', 'bombilla', 'lazo', 'osito'];
            let suma = 0;
            let total = 0;
            idsAdornos.forEach(id => {
                if (m[id]) {
                    suma += dentroDelArbol(m[id], m.arbol) ? 1 : 0;
                    total++;
                }
            });
            return total > 0 ? suma / total : 0;
        }
    },
    {
        id: 'adornos_distribuidos',
        nombre: 'Adornos sin solaparse',
        peso: 20,
        eval: function(m) {
            if (!m.arbol) return 0;
            const idsAdornos = ['bambalina', 'baston', 'bombilla', 'lazo', 'osito'];
            const presentes = idsAdornos.map(id => m[id]).filter(Boolean);
            return adornosDistribuidos(presentes);
        }
    },
    {
        id: 'todas_presentes',
        nombre: 'Las 8 piezas colocadas',
        peso: 15,
        eval: function(m) { return idsNecesarios.every(id => m[id]) ? 1 : 0; }
    }
];

// --- Función principal: calcular el puntaje general (0 a 100) ---
function calcularScoreGeneral() {
    let total = 0;
    const m = obtenerMapa();
    criterios.forEach(c => {
        const val = c.eval(m);
        total += val * c.peso;
    });
    return Math.min(100, total);
}
