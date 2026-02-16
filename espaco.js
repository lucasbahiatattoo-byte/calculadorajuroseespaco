// espaco.js

function toggleAltura() {
    const alturaGroup = document.getElementById("alturaGroup");
    const checkbox = document.getElementById("incluirAltura");
    alturaGroup.style.display = checkbox.checked ? "block" : "none";
}

function toggleAlturaPreco() {
    const alturaGroup = document.getElementById("alturaGroupPreco");
    const checkbox = document.getElementById("incluirAlturaPreco");
    alturaGroup.style.display = checkbox.checked ? "block" : "none";
}

function calcularEspaco() {
    const largura = parseFloat(document.getElementById("largura").value);
    const profundidade = parseFloat(document.getElementById("profundidade").value);
    const incluirAltura = document.getElementById("incluirAltura").checked;
    let altura = 0;
    if (incluirAltura) {
        altura = parseFloat(document.getElementById("altura").value);
    }

    if (isNaN(largura) || isNaN(profundidade) || largura <= 0 || profundidade <= 0 || (incluirAltura && (isNaN(altura) || altura <= 0))) {
        alert("Preencha todos os campos corretamente com valores positivos.");
        return;
    }

    const resultadoDiv = document.getElementById("resultado");
    resultadoDiv.innerHTML = "";

    const areaQuadrada = largura * profundidade;
    let volumeCubico = 0;
    if (incluirAltura) {
        volumeCubico = areaQuadrada * altura;
    }

    let html = `
        <div class="resumo-final">
            <p><strong>Largura:</strong> ${largura} m</p>
            <p><strong>Profundidade:</strong> ${profundidade} m</p>
    `;

    if (incluirAltura) {
        html += `<p><strong>Altura:</strong> ${altura} m</p>`;
    }

    html += `
            <h2>Área Quadrada: ${areaQuadrada.toFixed(2)} m²</h2>
    `;

    if (incluirAltura) {
        html += `<h2>Volume Cúbico: ${volumeCubico.toFixed(2)} m³</h2>`;
    }

    html += `</div>`;

    resultadoDiv.innerHTML = html;
}

function calcularPreco() {
    const precoTotal = parseFloat(document.getElementById("precoTotal").value);
    const largura = parseFloat(document.getElementById("larguraPreco").value);
    const profundidade = parseFloat(document.getElementById("profundidadePreco").value);
    const incluirAltura = document.getElementById("incluirAlturaPreco").checked;
    let altura = 0;
    if (incluirAltura) {
        altura = parseFloat(document.getElementById("alturaPreco").value);
    }

    if (isNaN(precoTotal) || isNaN(largura) || isNaN(profundidade) || precoTotal <= 0 || largura <= 0 || profundidade <= 0 || (incluirAltura && (isNaN(altura) || altura <= 0))) {
        alert("Preencha todos os campos corretamente com valores positivos.");
        return;
    }

    const resultadoDiv = document.getElementById("resultadoPreco");
    resultadoDiv.innerHTML = "";

    const areaQuadrada = largura * profundidade;
    let volumeCubico = 0;
    let precoPorUnidade = precoTotal / areaQuadrada;
    let unidade = "m²";

    if (incluirAltura) {
        volumeCubico = areaQuadrada * altura;
        precoPorUnidade = precoTotal / volumeCubico;
        unidade = "m³";
    }

    let html = `
        <div class="resumo-final">
            <p><strong>Preço Total:</strong> R$ ${precoTotal.toFixed(2)}</p>
            <p><strong>Largura:</strong> ${largura} m</p>
            <p><strong>Profundidade:</strong> ${profundidade} m</p>
    `;

    if (incluirAltura) {
        html += `<p><strong>Altura:</strong> ${altura} m</p>`;
    }

    html += `
            <h2>Preço por ${unidade}: R$ ${precoPorUnidade.toFixed(2)}</h2>
    `;

    html += `</div>`;

    resultadoDiv.innerHTML = html;
}
