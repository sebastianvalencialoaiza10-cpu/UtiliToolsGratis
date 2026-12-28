function calcular(op) {
    const a = Number(document.getElementById("n1").value);
    const b = Number(document.getElementById("n2").value);

    if (document.getElementById("n1").value === "" ||
        document.getElementById("n2").value === "") {
        document.getElementById("resultado").textContent = "Ingresa ambos números.";
        return;
    }

    let r;

    if (op === "+") r = a + b;
    if (op === "-") r = a - b;
    if (op === "*") r = a * b;
    if (op === "/") r = b === 0 ? "No se puede dividir por cero" : a / b;

    document.getElementById("resultado").textContent = "Resultado: " + r;
}

function porcentajes() {
    const p = Number(document.getElementById("porcentaje").value);
    const c = Number(document.getElementById("cantidad").value);

    document.getElementById("resultadoPorcentaje").textContent =
        "Resultado: " + (p * c / 100);
}

function generar() {
    const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*";
    const valores = new Uint32Array(16);
    crypto.getRandomValues(valores);

    let clave = "";

    for (let i = 0; i < valores.length; i++) {
        clave += caracteres[valores[i] % caracteres.length];
    }

    document.getElementById("clave").textContent = clave;
}

document.getElementById("texto").addEventListener("input", function() {
    const palabras = this.value.trim() ?
        this.value.trim().split(/\s+/).length : 0;

    document.getElementById("contador").textContent =
        palabras + " palabras | " + this.value.length + " caracteres";
});

document.getElementById("buscador").addEventListener("input", function() {
    const busqueda = this.value.toLowerCase();

    document.querySelectorAll(".card").forEach(card => {
        card.style.display = card.textContent.toLowerCase().includes(busqueda)
            ? "" : "none";
    });
});
