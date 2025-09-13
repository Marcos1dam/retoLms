<?xml version="1.0" encoding="ISO-8859-1"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:key name="cursoPorId" match="curso" use="@id"/>
  <xsl:key name="bailarinPorDNI" match="bailarin" use="@dni"/>

  <xsl:template match="/">
	 <!-- Contenedor HTML donde se mostrará la información del Profesor y los cursos con una tabla con bailarines -->
    <div class="info" id="profesor">
      <xsl:for-each select="CodeAndDance/profesores/profesor[nombre='Karen']">
        <h2>Informacion del Profesor</h2>
        <p><strong>Nombre:</strong> <xsl:value-of select="nombre"/></p>
        <p><strong>Apellido:</strong> <xsl:value-of select="apellido"/></p>
        <p><strong>Salario:</strong> <xsl:value-of select="salario"/>euros</p>
        <p><strong>Correo:</strong> <xsl:value-of select="email"/></p>
        <p><strong>Administrador:</strong> <xsl:value-of select="administrador"/></p>

        <h3>Cursos:</h3>
        <xsl:for-each select="cursos/curso">
          <xsl:variable name="curso" select="key('cursoPorId', @id)"/>
          <div class="curso">
            <p><strong>Tipo:</strong> <xsl:value-of select="$curso/tipo"/></p>
            <p><strong>Horario:</strong> <xsl:value-of select="$curso/horario"/></p>
            <p><strong>Nivel:</strong> <xsl:value-of select="$curso/nivel"/></p>
            <p><strong>Precio:</strong> <xsl:value-of select="$curso/precio"/>euros</p>
			<h4>Bailarines:</h4>
			<table border="1">
			  <thead>
				<tr>
				  <th>Nombre</th>
				  <th>Apellido</th>
				  <th>Telefono</th>
				  <th>Direccion</th>
				</tr>
			  </thead>
			  <tbody>
				<xsl:for-each select="$curso/bailarines/bailarin">
				  <xsl:variable name="dni" select="@dni"/>
				  <xsl:variable name="bailarin" select="key('bailarinPorDNI', $dni)"/>
				  <tr>
					<td><xsl:value-of select="$bailarin/nombre"/></td>
					<td><xsl:value-of select="$bailarin/apellido"/></td>
					<td><xsl:value-of select="$bailarin/contacto/telefono1"/></td>
					<td><xsl:value-of select="$bailarin/contacto/direccion1"/></td>
					<td>
						<!-- Botón Modificar que redirige la informacion a una funcion donde carga los datos y los puede modificar-->
						<button onclick="mostrarFormularioModificar('{$dni}', '{$bailarin/nombre}', '{$bailarin/apellido}', '{$bailarin/contacto/telefono1}', '{$bailarin/contacto/direccion1}')">Editar</button>

						<!-- Botón Eliminar que redirige a una funcion para eliminar el bailarin-->
						<button onclick="confirmarEliminar('{$dni}')">Eliminar</button>
					</td>
				  </tr>
				</xsl:for-each>
			  </tbody>
			</table>

          </div>
        </xsl:for-each>
      </xsl:for-each>
    </div>
  </xsl:template>

</xsl:stylesheet>
