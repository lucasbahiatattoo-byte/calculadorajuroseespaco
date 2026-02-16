// script.js

function calcularTaxaJuros() {
    const valor = parseFloat(document.getElementById("valor").value);
    const pmt = parseFloat(document.getElementById("parcela").value);
    const n = parseInt(document.getElementById("prazo").value);

    if (isNaN(valor) || isNaN(pmt) || isNaN(n) || n <= 0 || pmt <= 0 || valor <= 0) {
        alert("Preencha todos os campos corretamente com valores positivos.");
        return;
    }

    const resultadoDiv = document.getElementById("resultado");
    resultadoDiv.innerHTML = "";

    // Método de bissecção para encontrar a taxa mensal r
    let low = 0;
    let high = 1; // Taxa máxima inicial de 100% ao mês (arbitrário, mas alto o suficiente)
    let r = (low + high) / 2;
    let precision = 0.000001; // Precisão de 0.0001%
    let maxIterations = 1000;

    function priceFormula(rate) {
        if (rate === 0) return valor / n - pmt;
        return (valor * rate) / (1 - Math.pow(1 + rate, -n)) - pmt;
    }

    let iterations = 0;
    while (Math.abs(priceFormula(r)) > precision && iterations < maxIterations) {
        if (priceFormula(r) > 0) {
            high = r;
        } else {
            low = r;
        }
        r = (low + high) / 2;
        iterations++;
    }

    if (iterations >= maxIterations) {
        alert("Não foi possível convergir para uma taxa precisa. Verifique os valores.");
        return;
    }

    const taxaMensal = r * 100; // Em %
    const taxaAnual = (Math.pow(1 + r, 12) - 1) * 100; // Taxa efetiva anual

    // Calcular valor total pago e total de juros
    const totalPago = pmt * n;
    const totalJuros = totalPago - valor;

    resultadoDiv.innerHTML = `
        <div class="resumo-final">
            <p><strong>Valor do empréstimo:</strong> R$ ${valor.toFixed(2)}</p>
            <p><strong>Valor da parcela:</strong> R$ ${pmt.toFixed(2)}</p>
            <p><strong>Prazo:</strong> ${n} meses</p>
            <p><strong>Valor total do empréstimo com juros:</strong> R$ ${totalPago.toFixed(2)}</p>
            <p><strong>Total de juros:</strong> R$ ${totalJuros.toFixed(2)}</p>
            <h2>Taxa de Juros Mensal: ${taxaMensal.toFixed(4)}%</h2>
            <h2>Taxa de Juros Anual: ${taxaAnual.toFixed(4)}%</h2>
        </div>
    `;
}
