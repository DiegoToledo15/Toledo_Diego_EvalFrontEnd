const boton = document.getElementById("btnCalcular");

boton.addEventListener("click", calcular);

function calcular() {
    const nombre = document.getElementById("nombre").value;
    const sucursal = document.getElementById("sucursal").value;
    const errores = document.getElementById("errores");
    const resultado = document.getElementById("resultado");

    errores.innerHTML = "";
    resultado.className = "";

    let sumaPesos = 0;
    let notaFinal = 0;
    let hayErrores = false;

    if (nombre === "" || sucursal === "") {
        errores.innerHTML += "<p>El nombre y la sucursal son obligatorios.</p>";
        hayErrores = true;
    }

    for (let i = 1; i <= 5; i++) {
        const puntaje = parseFloat(document.getElementById("puntaje" + i).value);
        const peso = parseFloat(document.getElementById("peso" + i).value);

        if (puntaje < 1 || puntaje > 5 || isNaN(puntaje)) {
            errores.innerHTML += "<p>El puntaje del criterio " + i + " debe estar entre 1 y 5.</p>";
            hayErrores = true;
        }

        if (peso < 0 || peso > 100 || isNaN(peso)) {
            errores.innerHTML += "<p>El peso del criterio " + i + " debe estar entre 0 y 100.</p>";
            hayErrores = true;
        }

        sumaPesos += peso;
        notaFinal += puntaje * peso / 100;
    }

    if (sumaPesos !== 100) {
        errores.innerHTML += "<p>Los pesos deben sumar 100% (actual: " + sumaPesos + "%).</p>";
        hayErrores = true;
    }

    if (hayErrores) {
        resultado.innerHTML = "No se puede calcular mientras existan errores.";
        return;
    }

    let categoria = "";

    if (notaFinal >= 4.5) {
        categoria = "Cliente Promotor";
        resultado.classList.add("cliente_Promotor");
    } else if (notaFinal >= 3.5) {
        categoria = "Cliente Satisfecho";
        resultado.classList.add("cliente_Satisfecho");
    } else if (notaFinal >= 2.5) {
        categoria = "Cliente Neutral";
        resultado.classList.add("cliente_Neutral");
    } else {
        categoria = "Cliente Detractor";
        resultado.classList.add("cliente_Detractor");
    }

    resultado.innerHTML =
        "Colaborador: " + nombre + "<br>" +
        "sucursal: " + sucursal + "<br>" +
        "Nota final: " + notaFinal.toFixed(2) + "<br>" +
        "Categoría: " + categoria;
}