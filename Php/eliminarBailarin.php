<?php
// Verificamos si se ha recibido el parámetro 'dni' por la URL (método GET)
if (isset($_GET['dni'])) {
	// Guardamos el valor recibido en una variable
    $dniEliminar = $_GET['dni'];
	
	// Creamos un nuevo objeto DOMDocument para cargar el archivo XML
    $xml = new DOMDocument();
    $xml->load('../Xml/codeAndDance.xml');// Cargamos el archivo XML que contiene los datos
	
	// Creamos un objeto DOMXPath para hacer consultas sobre el XML
    $xpath = new DOMXPath($xml);
	
	// Buscamos un nodo 'bailarin' con el atributo 'dni' igual al valor recibido
    $bailarin = $xpath->query("/CodeAndDance/bailarines/bailarin[@dni='$dniEliminar']")->item(0);
	
	// Si se encontró 
    if ($bailarin) {
        $bailarin->parentNode->removeChild($bailarin);// Eliminamos el nodo del XML
        $xml->save('../Xml/codeAndDance.xml');
        header("Location: ../Html/CodeAndDance.html?mensaje=eliminado"); // Redirigimos con un mensaje de éxito
    } else {
        header("Location: ../Html/CodeAndDance.html?mensaje=no_encontrado"); // Si no se encuentra el bailarín, redirigimos con mensaje de "no encontrado"
    }
} else {
    header("Location: ../Html/CodeAndDance.html?mensaje=error");// Si no se recibe ningún parámetro 'dni', redirigimos con mensaje de error
}
?>
