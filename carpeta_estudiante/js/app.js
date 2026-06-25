// Semana 10 - Observación de resultados y salidas
// Este archivo tiene una versión inicial. Busca las marcas TODO-S10 para mejorar el sistema.

const objetivoSistema = "Validar registros de producción rural y mostrar una salida clara de error, advertencia o éxito.";

const casosPrueba = [
  {
    id: 1,
    descripcion: "Datos normales",
    entrada: { dia: "Lunes", leche: "10", maiz: "20", responsable: "Ana" },
    esperadoTipo: "exito"
  },
  {
    id: 2,
    descripcion: "Campo obligatorio vacío",
    entrada: { dia: "", leche: "10", maiz: "20", responsable: "Ana" },
    esperadoTipo: "error"
  },
  {
    id: 3,
    descripcion: "Dato no numérico",
    entrada: { dia: "Martes", leche: "abc", maiz: "20", responsable: "Luis" },
    esperadoTipo: "error"
  },
  {
    id: 4,
    descripcion: "Cantidad negativa",
    entrada: { dia: "Miércoles", leche: "-5", maiz: "15", responsable: "Marta" },
    esperadoTipo: "error"
  },
  {
    id: 5,
    descripcion: "Cantidad en cero",
    entrada: { dia: "Jueves", leche: "0", maiz: "12", responsable: "Pedro" },
    esperadoTipo: "advertencia"
  },
  {
    id: 6,
    descripcion: "Producción baja",
    entrada: { dia: "Viernes", leche: "3", maiz: "8", responsable: "Sofía" },
    esperadoTipo: "advertencia"
  },
  {
    id: 7,
    descripcion: "Cantidad inusualmente alta",
    entrada: { dia: "Sábado", leche: "99999", maiz: "2000", responsable: "Elena" },
    esperadoTipo: "advertencia"
  }
];

const elementos = {
  dia: document.getElementById("dia"),
  leche: document.getElementById("leche"),
  maiz: document.getElementById("maiz"),
  responsable: document.getElementById("responsable"),
  salidaSistema: document.getElementById("salidaSistema"),
  interpretacion: document.getElementById("interpretacion"),
  validacionObjetivo: document.getElementById("validacionObjetivo"),
  tablaPruebas: document.getElementById("tablaPruebas"),
  btnValidar: document.getElementById("btnValidar"),
  btnCasos: document.getElementById("btnCasos"),
  btnLimpiar: document.getElementById("btnLimpiar")
};

function obtenerDatosFormulario() {
  return {
    dia: elementos.dia.value,
    leche: elementos.leche.value,
    maiz: elementos.maiz.value,
    responsable: elementos.responsable.value
  };
}

// TODO-S10-JS-01: Esta función genera una salida inicial, pero todavía no valida bien.
// Problema intencional: suma textos y acepta datos inválidos como si fueran correctos.
function procesarRegistro(datos) {
  const { dia, leche, maiz, responsable } = datos;
  const numLeche = Number(leche);
  const numMaiz = Number(maiz);

  if (!dia.trim() || !responsable.trim() || leche === "" || maiz === "") {
    return { tipo: "error", mensaje: "Error: Todos los campos son obligatorios.", entrada: datos };
  }

  if (isNaN(numLeche) || isNaN(numMaiz)) {
    return { tipo: "error", mensaje: "Error: Las cantidades deben ser numéricas.", entrada: datos };
  }

  if (numLeche < 0 || numMaiz < 0) {
    return { tipo: "error", mensaje: "Error: No se permiten cantidades negativas.", entrada: datos };
  }

  const total = numLeche + numMaiz;

  if (numLeche === 0 || numMaiz === 0) {
    return { tipo: "advertencia", mensaje: "Advertencia: Se detectó producción en cero.", total };
  }
  if (total < 10) {
    return { tipo: "advertencia", mensaje: "Advertencia: Producción total muy baja.", total };
  }
  if (total > 5000) {
    return { tipo: "advertencia", mensaje: "Advertencia: Cantidad inusualmente alta.", total };
  }

  return { tipo: "exito", mensaje: `Registro procesado. Total: ${total} unidades.`, total };
}

// TODO-S10-JS-02: Mejora esta función para explicar el tipo de mensaje generado.
function interpretarMensaje(resultado) {
  // Mapeo de estados a descripciones profesionales y contextualizadas
  const descripciones = {
    error: "El sistema ha rechazado el registro debido a datos inválidos o campos obligatorios incompletos.",
    advertencia: "El registro se ha procesado, pero los valores detectados están fuera de los rangos normales y requieren supervisión.",
    exito: "La validación fue exitosa y la información de producción se ha registrado correctamente en el sistema."
  };
  
  // Retorna la descripción según el tipo de resultado o un mensaje de estado desconocido
  return descripciones[resultado.tipo] || "Estado de validación no reconocido por el sistema.";
}

// TODO-S10-JS-03: Mejora esta función para comparar esperado vs. obtenido.
function validarObjetivo(resultado, esperadoTipo) {
  const coincide = resultado.tipo === esperadoTipo;
  return {
    cumple: coincide,
    detalle: coincide 
      ? "La salida del sistema coincide con el resultado esperado para este caso." 
      : `Error de validación: se esperaba '${esperadoTipo}' pero se obtuvo '${resultado.tipo}'.`
  };
}

function mostrarSalida(resultado, esperadoTipo = null) {
  elementos.salidaSistema.textContent = resultado.mensaje;
  elementos.salidaSistema.className = `salida ${resultado.tipo}`;
  elementos.interpretacion.textContent = interpretarMensaje(resultado);

  if (esperadoTipo) {
    const validacion = validarObjetivo(resultado, esperadoTipo);
    elementos.validacionObjetivo.textContent = validacion.detalle;
  } else {
    elementos.validacionObjetivo.textContent = "Sistema en espera. Ingrese datos o ejecute una prueba para iniciar la validación."; 
  }

  console.log("Salida generada:", resultado);
}

function validarFormulario() {
  const datos = obtenerDatosFormulario();
  const resultado = procesarRegistro(datos);
  mostrarSalida(resultado);
}

// TODO-S10-JS-04: Revisa cómo se construye la tabla y mejora la interpretación de cada caso.
function ejecutarCasosPrueba() {
  elementos.tablaPruebas.innerHTML = "";

  casosPrueba.forEach((caso) => {
    const resultado = procesarRegistro(caso.entrada);
    const validacion = validarObjetivo(resultado, caso.esperadoTipo);
    const interpretacion = interpretarMensaje(resultado);

    const fila = document.createElement("tr");
    
    // Función interna para generar etiquetas profesionales
    const getBadge = (tipo) => `<span class="badge badge-${tipo.toLowerCase()}">${tipo.toUpperCase()}</span>`;

    fila.innerHTML = `
      <td><div style="font-weight:700; color:var(--primario)">${caso.id}</div><div style="font-size:0.7rem; color:var(--muted)">${caso.descripcion}</div></td>
      <td>
        <div class="info-snippet">
          <b>${caso.entrada.dia || 'N/A'}</b> · ${caso.entrada.responsable}<br>
          Leche: <b>${caso.entrada.leche}L</b> · Maíz: <b>${caso.entrada.maiz}kg</b>
        </div>
      </td>
      <td>${getBadge(caso.esperadoTipo)}</td>
      <td>${getBadge(resultado.tipo)}</td>
      <td class="status-check ${validacion.cumple ? 'status-si' : 'status-no'}">
        ${validacion.cumple ? "● SÍ" : "○ NO"}
      </td>
      <td style="font-size: 0.75rem; color: var(--muted); max-width: 200px;">${interpretacion}</td>
    `;
    elementos.tablaPruebas.appendChild(fila);
  });
}

function limpiar() {
  elementos.dia.value = "";
  elementos.leche.value = "";
  elementos.maiz.value = "";
  elementos.responsable.value = "";

  elementos.salidaSistema.textContent = "Sistema listo para una nueva validación.";
  elementos.salidaSistema.className = "salida";
  elementos.interpretacion.textContent = "Esperando análisis de datos de producción.";
  elementos.validacionObjetivo.textContent = "Seleccione una acción para iniciar la auditoría.";
  
  elementos.tablaPruebas.innerHTML = `
    <tr>
      <td colspan="6" style="text-align:center; color:var(--muted); padding:40px;">
        Sin pruebas ejecutadas en la sesión actual.
      </td>
    </tr>`;
}

elementos.btnValidar.addEventListener("click", validarFormulario);
elementos.btnCasos.addEventListener("click", ejecutarCasosPrueba);
elementos.btnLimpiar.addEventListener("click", limpiar);

console.info("Validador de Salidas Rurales iniciado. Revisa las marcas TODO-S10 en js/app.js.");
