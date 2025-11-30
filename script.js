// Manejo del formulario de calculadora de huella de carbono
document.getElementById('carbonForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Obtener valores del formulario
    const transport = parseFloat(document.getElementById('transport').value);
    const transportType = parseFloat(document.getElementById('transportType').value);
    const electricity = parseFloat(document.getElementById('electricity').value);
    const diet = parseFloat(document.getElementById('diet').value);
    const waste = parseFloat(document.getElementById('waste').value);
    const flights = parseFloat(document.getElementById('flights').value);
    
    // Calcular emisiones por categoría (en toneladas de CO₂)
    // Transporte: km diarios * factor de emisión * 365 días / 1000
    const transportCO2 = (transport * transportType * 365) / 1000;
    
    // Electricidad: kWh mensuales * 12 meses * 0.5 kg CO₂/kWh / 1000
    const electricityCO2 = (electricity * 12 * 0.5) / 1000;
    
    // Dieta: valor anual directo en toneladas
    const dietCO2 = diet;
    
    // Residuos: kg semanales * 52 semanas * 0.5 factor / 1000
    const wasteCO2 = (waste * 52 * 0.5) / 1000;
    
    // Vuelos: número de vuelos * 0.9 toneladas promedio
    const flightsCO2 = flights * 0.9;
    
    // Calcular total
    const totalCO2 = transportCO2 + electricityCO2 + dietCO2 + wasteCO2 + flightsCO2;
    
    // Calcular porcentaje comparado con promedio mundial
    const worldAverage = 4;
    const percentage = (totalCO2 / worldAverage) * 100;
    
    // Mostrar resultado total
    document.getElementById('totalCarbon').textContent = totalCO2.toFixed(2) + ' ton CO₂';
    
    // Actualizar barra de progreso
    const progressBar = document.getElementById('progressBar');
    progressBar.style.width = Math.min(percentage, 100) + '%';
    progressBar.textContent = percentage.toFixed(0) + '%';
    
    // Determinar veredicto según el total
    let verdict = '';
    let color = '';
    
    if (totalCO2 < 2) {
        verdict = '🌟 ¡Excelente! Tu huella está muy por debajo del promedio. ¡Sigue así!';
        color = 'var(--primary)';
    } else if (totalCO2 < 4) {
        verdict = '👍 ¡Bien hecho! Estás por debajo del promedio mundial.';
        color = 'var(--primary)';
    } else if (totalCO2 < 6) {
        verdict = '⚠️ Tu huella está por encima del promedio. Hay espacio para mejorar.';
        color = 'var(--warning)';
    } else {
        verdict = '🔴 Tu huella es considerablemente alta. ¡Aplica nuestros consejos para reducirla!';
        color = 'var(--danger)';
    }
    
    // Mostrar veredicto con estilo
    const verdictEl = document.getElementById('verdict');
    verdictEl.textContent = verdict;
    verdictEl.style.color = color;
    verdictEl.style.fontWeight = 'bold';
    verdictEl.style.fontSize = '1.1rem';
    verdictEl.style.marginTop = '1rem';
    
    // Crear desglose por categoría
    const breakdown = document.getElementById('breakdown');
    breakdown.innerHTML = `
        <div style="margin: 1rem 0;">
            <strong>🚗 Transporte:</strong> ${transportCO2.toFixed(2)} ton (${((transportCO2/totalCO2)*100).toFixed(0)}%)
        </div>
        <div style="margin: 1rem 0;">
            <strong>⚡ Electricidad:</strong> ${electricityCO2.toFixed(2)} ton (${((electricityCO2/totalCO2)*100).toFixed(0)}%)
        </div>
        <div style="margin: 1rem 0;">
            <strong>🍽️ Alimentación:</strong> ${dietCO2.toFixed(2)} ton (${((dietCO2/totalCO2)*100).toFixed(0)}%)
        </div>
        <div style="margin: 1rem 0;">
            <strong>🗑️ Residuos:</strong> ${wasteCO2.toFixed(2)} ton (${((wasteCO2/totalCO2)*100).toFixed(0)}%)
        </div>
        <div style="margin: 1rem 0;">
            <strong>✈️ Vuelos:</strong> ${flightsCO2.toFixed(2)} ton (${((flightsCO2/totalCO2)*100).toFixed(0)}%)
        </div>
    `;
    
    // Mostrar sección de resultados con animación
    document.getElementById('results').classList.add('show');
    
    // Scroll suave hacia los resultados
    document.getElementById('results').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'nearest' 
    });
});

// Contador animado para estadísticas de impacto
let userCount = 1247;
let co2Count = 342;
let treeCount = 15890;

// Actualizar contadores cada 5 segundos para simular actividad en tiempo real
setInterval(() => {
    // Incrementar valores de forma aleatoria
    userCount += Math.floor(Math.random() * 3);
    co2Count += Math.random() * 0.5;
    treeCount += Math.floor(Math.random() * 5);
    
    // Actualizar elementos del DOM con formato de números
    document.getElementById('totalUsers').textContent = userCount.toLocaleString();
    document.getElementById('co2Saved').textContent = Math.floor(co2Count).toLocaleString();
    document.getElementById('treesEquiv').textContent = treeCount.toLocaleString();
}, 5000);