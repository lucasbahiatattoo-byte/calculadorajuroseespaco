// emprestimo.js

function calcularEmprestimo() {
    const valor = parseFloat(document.getElementById("valor").value);
    let taxa = parseFloat(document.getElementById("taxa").value) / 100;
    const periodo = document.getElementById("periodo").value;
    const prazo = parseInt(document.getElementById("prazo").value);

    if (isNaN(valor) || isNaN(taxa) || isNaN(prazo)) {
        alert("Preencha todos os campos corretamente");
        return;
    }

    // Ajustar taxa para mensal se for anual (dividir por 12, taxa nominal)
    if (periodo === "ano") {
        taxa = taxa / 12;
    }

    const tabelaBody = document.querySelector("#tabela");
    tabelaBody.innerHTML = "";

    // Sistema PRICE
    const parcela = (valor * taxa) / (1 - Math.pow(1 + taxa, -prazo));

    let saldo = valor;
    let totalJuros = 0;

    for (let i = 1; i <= prazo; i++) {
        const juros = saldo * taxa;
        const amortizacao = parcela - juros;
        saldo -= amortizacao;
        totalJuros += juros;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${i}</td>
            <td>R$ ${parcela.toFixed(2)}</td>
            <td>R$ ${saldo > 0 ? saldo.toFixed(2) : "0.00"}</td>
        `;
        tabelaBody.appendChild(tr);
    }

    // Adicionar resumo final similar à outra página
    const resultadoDiv = document.getElementById("resultado");
    resultadoDiv.innerHTML = `
        <div class="resumo-final">
            <p><strong>Valor inicial:</strong> R$ ${valor.toFixed(2)}</p>
            <h2>Parcela Mensal: R$ ${parcela.toFixed(2)}</h2>
            <p><strong>Total de juros:</strong> R$ ${totalJuros.toFixed(2)}</p>
            <p><strong>Montante Final:</strong> R$ ${(parcela * prazo).toFixed(2)}</p>
        </div>
    `;
}
