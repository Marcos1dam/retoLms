<?php
// Verifica si se ha enviado el formulario con el campo 'dni' (método POST)
if (isset($_POST['dni'])) {
	// Recoge los datos enviados desde el formulario
    $dniModificar = $_POST['dni'];
    $nuevoNombre = $_POST['nombre'];
    $nuevoApellido = $_POST['apellido'];
    $nuevoTelefono = $_POST['telefono'];
    $nuevaDireccion = $_POST['direccion'];
	
	// Carga el archivo XML donde están los datos
    $xml = new DOMDocument();
    $xml->preserveWhiteSpace = false;// Ignora espacios en blanco para evitar errores al modificar
    $xml->formatOutput = true;// Formatea el XML para que se vea bonito
    $xml->load('../Xml/codeAndDance.xml');// Carga el archivo XML
	
	   // Prepara la consulta XPath para buscar en el XML
    $xpath = new DOMXPath($xml);
     // Busca el nodo <bailarin> cuyo atributo dni coincida con el que recibimos
	$bailarin = $xpath->query("/CodeAndDance/bailarines/bailarin[@dni='$dniModificar']")->item(0);//Consulta xquery

	// Si existe
    if ($bailarin) {
		// Modifica el nombre y apellido
        $bailarin->getElementsByTagName("nombre")->item(0)->nodeValue = $nuevoNombre;
        $bailarin->getElementsByTagName("apellido")->item(0)->nodeValue = $nuevoApellido;

        // Al ser choise hay que acceder primero al nodo <contacto>
        $contacto = $bailarin->getElementsByTagName("contacto")->item(0);
		// Si el nodo <contacto> existe, se modifican teléfono y dirección
        if ($contacto) {
            $contacto->getElementsByTagName("telefono1")->item(0)->nodeValue = $nuevoTelefono;
            $contacto->getElementsByTagName("direccion1")->item(0)->nodeValue = $nuevaDireccion;
        }
		// Guarda los cambios en el archivo XML
        $xml->save('../Xml/codeAndDance.xml');
        header("Location: ../Html/CodeAndDance.html?mensaje=modificado");//Mensaje modificado
    } else {
        header("Location: ../Html/CodeAndDance.html?mensaje=no_encontrado");//Mensaje no encontrado
    }
} else {
    header("Location: ../Html/CodeAndDance.html?mensaje=error");//Mensaje error
}
?>
