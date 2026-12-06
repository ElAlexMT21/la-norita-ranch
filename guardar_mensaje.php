<?php

// Comprobar que el formulario envió los datos
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: index.html#contacto");
    exit;
}

// Recibir los datos del formulario
$nombre = trim($_POST["nombre"] ?? "");
$correo = trim($_POST["correo"] ?? "");
$mensaje = trim($_POST["mensaje"] ?? "");

// Validar los campos
if (
    $nombre === "" ||
    $correo === "" ||
    $mensaje === "" ||
    strlen($nombre) > 100 ||
    strlen($correo) > 150 ||
    strlen($mensaje) > 5000 ||
    !filter_var($correo, FILTER_VALIDATE_EMAIL)
) {
    header("Location: index.html?mensaje=error#contacto");
    exit;
}

// Conectar con MariaDB
require_once "conexion.php";

try {

    // Preparar la consulta SQL
    $sql = "INSERT INTO mensajes_contacto
            (nombre, correo, mensaje)
            VALUES (:nombre, :correo, :mensaje)";

    $consulta = $conexion->prepare($sql);

    // Guardar los datos
    $consulta->execute([
        ":nombre" => $nombre,
        ":correo" => $correo,
        ":mensaje" => $mensaje
    ]);

    // Regresar a la página
    header("Location: index.html?mensaje=ok#contacto");
    exit;

} catch (PDOException $error) {

    // Guardar el error en el registro del servidor
    error_log("Error al guardar mensaje: " . $error->getMessage());

    header("Location: index.html?mensaje=error#contacto");
    exit;

}

?>