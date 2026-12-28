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
    const palabras = this.value.trim()
        ? this.value.trim().split(/\s+/).length : 0;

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

function convertirTemperatura() {
    const campo = document.getElementById("temperatura");
    const valor = Number(campo.value);
    const tipo = document.getElementById("tipoTemperatura").value;

    if (campo.value === "") {
        document.getElementById("resultadoTemperatura").textContent =
            "Ingresa una temperatura.";
        return;
    }

    const resultado = tipo === "cf"
        ? (valor * 9 / 5) + 32
        : (valor - 32) * 5 / 9;

    document.getElementById("resultadoTemperatura").textContent =
        "Resultado: " + resultado.toFixed(2);
}

function convertirDistancia() {
    const campo = document.getElementById("kilometros");

    if (campo.value === "") {
        document.getElementById("resultadoDistancia").textContent =
            "Ingresa los kilómetros.";
        return;
    }

    document.getElementById("resultadoDistancia").textContent =
        "Millas: " + (Number(campo.value) * 0.621371).toFixed(2);
}

function calcularEdad() {
    const fecha = document.getElementById("fechaNacimiento").value;

    if (!fecha) {
        document.getElementById("resultadoEdad").textContent =
            "Selecciona tu fecha de nacimiento.";
        return;
    }

    const nacimiento = new Date(fecha + "T00:00:00");
    const hoy = new Date();

    if (nacimiento > hoy) {
        document.getElementById("resultadoEdad").textContent =
            "La fecha no puede ser futura.";
        return;
    }

    let edad = hoy.getFullYear() - nacimiento.getFullYear();

    if (
        hoy.getMonth() < nacimiento.getMonth() ||
        (hoy.getMonth() === nacimiento.getMonth() &&
         hoy.getDate() < nacimiento.getDate())
    ) {
        edad--;
    }

    document.getElementById("resultadoEdad").textContent =
        "Edad: " + edad + " años";
}

function generarNumero() {
    const min = document.getElementById("minimo");
    const max = document.getElementById("maximo");
    const minimo = Number(min.value);
    const maximo = Number(max.value);

    if (min.value === "" || max.value === "" ||
        !Number.isSafeInteger(minimo) ||
        !Number.isSafeInteger(maximo) || minimo > maximo) {
        document.getElementById("resultadoNumero").textContent =
            "Introduce un rango válido de números enteros.";
        return;
    }

    const numero = Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;

    document.getElementById("resultadoNumero").textContent =
        "Número generado: " + numero;
}
