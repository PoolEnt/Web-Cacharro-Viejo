function mostrarauto(){
  const color = document.getElementById("color").value;

  document.getElementById("auto_blanco").style.display = "none";
  document.getElementById("auto_rojo").style.display = "none";
  document.getElementById("auto_negro").style.display = "none";

  if (color === "blanco") {
    document.getElementById("auto_blanco").style.display = "block";
  } else if (color === "rojo") {
    document.getElementById("auto_rojo").style.display = "block";
  } else if (color === "negro") {
    document.getElementById("auto_negro").style.display = "block";
  }
}



const VALOR_BASE_AUTOMOVIL = 3500000;

const RECARGOS_COLOR = {
    blanco: 0,
    negro: 800000,
    rojo: 400000
};



function calcularCompra() {
    let valorFinal = VALOR_BASE_AUTOMOVIL;
    let colorSeleccionado = "";
    let adicionalesSeleccionados = []; 

    const selectColor = document.getElementById("color");
    colorSeleccionado = selectColor.value; 
    valorFinal += RECARGOS_COLOR[colorSeleccionado]; 

    
    const checkboxesAdicionales = document.querySelectorAll('#accesorios input[type="checkbox"]:checked');
    
    let costoAdicionales = 0;
    checkboxesAdicionales.forEach(checkbox => {
        const valorAdicional = parseInt(checkbox.value); 
        costoAdicionales += valorAdicional;

        const nombreAdicional = checkbox.dataset.nombre || checkbox.id; 
        adicionalesSeleccionados.push({ nombre: nombreAdicional, valor: valorAdicional });
    });
    valorFinal += costoAdicionales;

    const resumenCompraSection = document.getElementById("resultado");
    resumenCompraSection.classList.remove("d-none"); 

    document.getElementById("resumenColor").textContent = colorSeleccionado.charAt(0).toUpperCase() + colorSeleccionado.slice(1); 

    const listaAdicionalesUl = document.getElementById("listaAdicionales");
    listaAdicionalesUl.innerHTML = ""; 

    if (adicionalesSeleccionados.length > 0) {
        adicionalesSeleccionados.forEach(adicional => {
            const li = document.createElement("li");
            li.textContent = `${adicional.nombre}: $${adicional.valor.toLocaleString('es-CL')}`; 
            listaAdicionalesUl.appendChild(li);
        });
    } else {
        const li = document.createElement("li");
        li.textContent = "Ningún adicional seleccionado.";
        li.classList.add("text-muted");
        listaAdicionalesUl.appendChild(li);
    }

    document.getElementById("valorFinal").textContent = `$${valorFinal.toLocaleString('es-CL')}`; 
}


document.addEventListener("DOMContentLoaded", () => {
    
    document.getElementById("color").addEventListener("change", mostrarauto);
    
    document.getElementById("calcularCompraBtn").addEventListener("click", calcularCompra);

    mostrarauto();
});
