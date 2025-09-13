function transformar(xmlFile, xslFile, targetDivId) {
  const xmlDoc = new XMLHttpRequest();
  const xslDoc = new XMLHttpRequest();

  xmlDoc.open("GET", xmlFile, false);
  xmlDoc.send();

  xslDoc.open("GET", xslFile, false);
  xslDoc.send();

  const xsltProcessor = new XSLTProcessor();
  xsltProcessor.importStylesheet(xslDoc.responseXML);

  const resultDocument = xsltProcessor.transformToFragment(xmlDoc.responseXML, document);
  document.getElementById(targetDivId).appendChild(resultDocument);
}

// FUNCIONES PARA MODIFICAR Y ELIMINAR BAILARINES
// RELLENA EL FORMULARIO CON LOA DATOS DEL BAILARIN SELECCIONADO
function mostrarFormularioModificar(dni, nombre, apellido, telefono, direccion) {
	console.log(dni, nombre, apellido, telefono, direccion); // Verifica si los valores se están pasando
  document.getElementById('form-modificar').style.display = 'block';
  document.getElementById('mod-dni').value = dni;
  document.getElementById('mod-nombre').value = nombre;
  document.getElementById('mod-apellido').value = apellido;
  document.getElementById('mod-telefono').value = telefono;
  document.getElementById('mod-direccion').value = direccion;
}
// MENSAJE DE CONFIRMACION
function confirmarEliminar(dni) {
  if (confirm("¿Estás seguro de que deseas eliminar este bailarín?")) {
    window.location.href = "../Php/eliminarBailarin.php?dni=" + encodeURIComponent(dni);
  }
}
// CIERRA EL FORMULARIO AL DARLE CANCELAR
function cerrarFormularioModificar() {
  document.getElementById('formulario-modificar').style.display = 'none';
   // Limpia campos por si acaso
  document.getElementById('form-modificar').reset();
}

// Script para mostrar el mensaje de éxito o error después de la redirección

window.onload = function() {
  const urlParams = new URLSearchParams(window.location.search);
  const mensaje = urlParams.get('mensaje');
  const mensajeDiv = document.getElementById('mensaje');

  if (mensaje === 'eliminado') {
    mensajeDiv.textContent = 'El bailarín ha sido eliminado correctamente.';
    mensajeDiv.style.color = 'green';
    mensajeDiv.style.display = 'block';
  } else if (mensaje === 'modificado') {
    mensajeDiv.textContent = 'El bailarín ha sido modificado correctamente.';
    mensajeDiv.style.color = 'green';
    mensajeDiv.style.display = 'block';
  } else if (mensaje === 'error') {
    mensajeDiv.textContent = 'Hubo un error al procesar la solicitud.';
    mensajeDiv.style.color = 'red';
    mensajeDiv.style.display = 'block';
  } else if (mensaje === 'no_encontrado') {
    mensajeDiv.textContent = 'El bailarín no se encontró en la base de datos.';
    mensajeDiv.style.color = 'orange';
    mensajeDiv.style.display = 'block';
  }

  // Forzar recarga del XML con timestamp para evitar caché
  const timestamp = new Date().getTime();
  transformar("../Xml/codeAndDance.xml?t=" + timestamp, "../Xml/transformacionKaren.xsl", "contenidoKaren");
  transformar("../Xml/codeAndDance.xml?t=" + timestamp, "../Xml/transformacionUnai.xsl", "contenidoUnai");
  transformar("../Xml/codeAndDance.xml?t=" + timestamp, "../Xml/transformacionLuis.xsl", "contenidoLuis");
  transformar("../Xml/codeAndDance.xml?t=" + timestamp, "../Xml/transformacionMarcos.xsl", "contenidoMarcos");


};
