<?xml version="1.0" encoding="ISO-8859-1"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

 <xsl:output method="html" encoding="UTF-8" indent="yes"/>

	<xsl:template match="/">
		 <!-- Contenedor HTML donde se mostrará la información del curso de Salsa -->
        <div class="info" id="contenido">
		 <!-- Itera sobre todos los elementos <curso> dentro de <CodeAndDance/cursos> que sean del tipo 'Salsa' -->
            <xsl:for-each select="CodeAndDance/cursos/curso[tipo='Salsa']">
                
                <p><strong>Horario:</strong> <xsl:value-of select="horario"/></p><!--con el value-of etraemos el valor para mostrarlo-->
                <p><strong>Nivel:</strong> <xsl:value-of select="nivel"/></p>
                <p><strong>Precio:</strong> <xsl:value-of select="precio"/></p>
                <p><strong>Plazas:</strong> <xsl:value-of select="plazas"/></p>
                <p><strong>Profesor:</strong> <xsl:value-of select="profesor"/></p>
                <p><strong>Fecha de inicio:</strong> <xsl:value-of select="fecha_inicio"/></p>
                <p><strong>Fecha de fin:</strong> <xsl:value-of select="fecha_fin"/></p>
            </xsl:for-each>
        </div>
    </xsl:template>

</xsl:stylesheet>
