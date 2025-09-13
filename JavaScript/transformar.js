// Función que realiza una transformación XSLT y la inserta en el HTML
function transformar(xmlFile, xslFile, targetDivId) {
  const xmlDoc = new XMLHttpRequest();// Se crea una solicitud para cargar el archivo XML
  const xslDoc = new XMLHttpRequest();// Se crea otra solicitud para cargar el archivo XSL
 // Se configura la solicitud del XML 
  xmlDoc.open("GET", xmlFile, false);
  xmlDoc.send();// Se envía la solicitud del archivo XML

  xslDoc.open("GET", xslFile, false);
  xslDoc.send();
	 // Se crea el  XSLT que va a aplicar la transformación
  const xsltProcessor = new XSLTProcessor();
   // Se importa la hoja de estilos XSL cargada
  xsltProcessor.importStylesheet(xslDoc.responseXML);
	// Se realiza la transformación del XML utilizando la XSL
  const resultDocument = xsltProcessor.transformToFragment(xmlDoc.responseXML, document);
  // Se inserta el resultado transformado dentro del elemento indicado por su ID
  document.getElementById(targetDivId).appendChild(resultDocument);
}

// Ejecutamos las transformaciones
// Se llama a la función varias veces para transformar el mismo XML usando distintas hojas XSLT,
// cada una mostrando contenido diferente en su div correspondiente
transformar("../Xml/codeAndDance.xml", "../Xml/transformacion.xsl", "contenido");
transformar("../Xml/codeAndDance.xml", "../Xml/transformacionBachata.xsl", "contenidoBachata");
transformar("../Xml/codeAndDance.xml", "../Xml/transformacionCumbia.xsl", "contenidoCumbia");
transformar("../Xml/codeAndDance.xml", "../Xml/transformacionFlamenco.xsl", "contenidoFlamenco");
