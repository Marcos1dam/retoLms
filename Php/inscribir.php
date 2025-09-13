<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Obtener los valores del formulario
    $dni = $_POST["dni"];
    $nombre = $_POST["nombre"];
    $apellido = $_POST["apellido"];
    $telefono = $_POST["telefono"];
    $direccion = $_POST["direccion"];
    $curso_tipo = $_POST["curso"];  // Tipo del curso (id del curso ahora)

    // Cargar el archivo XML
    $xmlFile = "../Xml/codeAndDance.xml";
    if (file_exists($xmlFile)) {
        $xml = simplexml_load_file($xmlFile);
    } else {
        $xml = new SimpleXMLElement('<CodeAndDance></CodeAndDance>');
    }

    // Buscar el curso por id (no tipo)
    $curso_encontrado = false;
    foreach ($xml->cursos->curso as $curso) {
        if ((string)$curso['id'] === $curso_tipo) {  // Buscar por id del curso
            // Verificar si el bailarín ya está inscrito en el curso
            $bailarin_existente = false;
            foreach ($curso->bailarines->bailarin as $bailarin) {
                if ((string)$bailarin['dni'] === $dni) {
                    $bailarin_existente = true;
                    break;
                }
            }

            if (!$bailarin_existente) {
                // Si el bailarín no está registrado, agregarlo al nodo bailarines del curso
                $bailarin = $curso->bailarines->addChild("bailarin");
                $bailarin->addAttribute("dni", $dni);

                // Agregar los datos del bailarín en el nodo global <bailarines> fuera del curso
                $bailarin_info = $xml->bailarines->addChild("bailarin");
                $bailarin_info->addAttribute("dni", $dni);
                $bailarin_info->addChild("nombre", $nombre);
                $bailarin_info->addChild("apellido", $apellido);
                
				// Crear el nodo <contacto> y sus hijos
				$contacto = $bailarin_info->addChild("contacto");
				$contacto->addChild("telefono1", $telefono);
				$contacto->addChild("direccion1", $direccion);

                // Marcamos que el curso ha sido encontrado
                $curso_encontrado = true;
            } else {
                // Si el bailarín ya está inscrito, redirigir con mensaje
                header("Location: ../Html/FormularioInscripcion.html?error=bailarinYaInscrito");
                exit();
            }
            break;
        }
    }

    // Si el curso no se encuentra, redirigir con un mensaje de error
    if (!$curso_encontrado) {
        header("Location: ../Html/FormularioInscripcion.html?error=cursoNoEncontrado");
        exit();
    }

    // Guardar el archivo XML actualizado
    $xml->asXML($xmlFile);

    // Redirigir al formulario con mensaje de éxito
    header("Location: ../Html/FormularioInscripcion.html?success=true");
    exit();
}

?>
