<?php
// Habilitar CORS
header('Access-Control-Allow-Origin: *'); // En producción puedes poner tu dominio fijo
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// Manejo de preflight (OPTIONS)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Cargar el autoload de PHPMailer
require 'PHPMailer/Exception.php';
require 'PHPMailer/PHPMailer.php';
require 'PHPMailer/SMTP.php';

// Configurar encabezado para CORS (si tu frontend está en otro dominio o puerto)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Verifica que sea una petición POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405); // Method Not Allowed
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
    exit;
}

// Leer JSON sin asumir que existe
$input = file_get_contents('php://input');
file_put_contents('debug_input.txt', $input); // 🔍 Guardar temporalmente

$data = json_decode($input, true);

// Si no se pudo decodificar el JSON, mostrar error
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'JSON inválido o no recibido.']);
    exit;
}

// Guardar datos para depuración
file_put_contents('debug_parsed.txt', print_r($data, true));

// Obtener y sanitizar campos
$name    = htmlspecialchars($data['name'] ?? '');
$email   = htmlspecialchars($data['email'] ?? '');
$phone   = htmlspecialchars($data['phone'] ?? '');
$tipo_local = htmlspecialchars($data['tipoLocal'] ?? '');

// Validación
if (empty($name) || empty($email) || empty($phone)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Por favor completa todos los campos requeridos.']);
    exit;
}

$mail = new PHPMailer(true);

try {
    // Configuración del servidor SMTP
    $mail->isSMTP();
    $mail->Host       = 'smtp.hostinger.com'; // Cambia esto por tu servidor SMTP
    $mail->SMTPAuth   = true;
    $mail->Username   = 'admon@omegadesarrollos.mx';
    $mail->Password   = 'Omegadesarrollos.123';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port       = 465; 

    // Remitente y destinatario
    $mail->setFrom('admon@omegadesarrollos.mx', 'Omega Desarrollos');
    $mail->addAddress('ventas@omegadesarrollos.mx');

    $mail->isHTML(true);
    $mail->Subject = 'Nuevo Lead registrado!';

    // Cuerpo HTML del correo
    $mail->Body = "
    <!DOCTYPE html>
    <html lang='es'>
    <head>
      <meta charset='UTF-8' />
      <meta name='viewport' content='width=device-width, initial-scale=1.0' />
      <title>Nuevo Lead - RUBIKA</title>
      <!--[if mso]>
      <style type='text/css'>
        table {border-collapse: collapse;}
      </style>
      <![endif]-->
    </head>
    <body style='margin: 0; padding: 0; background-color: #f4f4f4; font-family: Arial, sans-serif;'>
      
      <!-- Contenedor principal -->
      <table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='background-color: #f4f4f4;'>
        <tr>
          <td align='center' style='padding: 0;'>
            
            <!-- Tabla contenedora con max-width -->
            <table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='max-width: 600px; background-color: #ffffff;'>
              
              <!-- LOGO TOP -->
              <tr>
                <td align='center' style='padding: 20px 0; background-color: #f4f4f4;'>
                  <img src='https://omega-v1.netlify.app/images/logo/omega-logo.svg' alt='RUBIKA Logo' width='200' style='display: block; max-width: 200px; width: 100%; height: auto;' />
                </td>
              </tr>

              <!-- HEADER -->
              <tr>
                <td align='center' style='background-color: #3c5840; padding: 40px 20px 20px 20px;'>
                  <h1 style='margin: 0; font-size: 24px; line-height: 28px; font-weight: bold; color: #ffffff; font-family: Arial, sans-serif;'>NUEVO LEAD DESDE MI PÁGINA WEB</h1>
                </td>
              </tr>

              <!-- HERO IMAGES - Estructura fluida -->
              <tr>
                <td style='background-color: #3c5840; padding: 10px;'>
                  
                  <!-- Contenedor de imágenes -->
                  <table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%'>
                    <tr>
                      <!-- Imagen izquierda -->
                      <td width='50%' style='padding: 5px;' align='center'>
                        <img src='https://omega-v1.netlify.app/images/vision/vision-image.png' alt='Imagen 1' width='280' style='display: block; max-width: 100%; width: 100%; height: 170px;' />
                      </td>
                      <!-- Imagen derecha -->
                      <td width='50%' style='padding: 5px;' align='center'>
                        <img src='https://omega-v1.netlify.app/images/intro/intro-img.png' alt='Imagen 2' width='280' style='display: block; max-width: 100%; width: 100%; height: 170px;' />
                      </td>
                    </tr>
                  </table>

                </td>
              </tr>

              <!-- TEXTO HERO -->
              <tr>
                <td align='center' style='background-color: #3c5840; padding: 15px 20px 20px 20px;'>
                  <p style='margin: 0; color: #ffffff; font-family: Arial, sans-serif; font-size: 18px; line-height: 26px;'>A continuación la información del lead interesado</p>
                </td>
              </tr>

              <!-- LEAD INFO -->
              <tr>
                <td style='padding: 30px 20px; font-size: 15px; line-height: 1.6; background-color: #ffffff; border-top: 5px solid #000000; font-family: Arial, sans-serif; color: #333333;'>
                  <p style='margin: 0 0 10px 0;'><strong>Nombre:</strong> $name</p>
                  <p style='margin: 0 0 10px 0;'><strong>Teléfono de contacto:</strong> $phone</p>
                  <p style='margin: 0 0 10px 0;'><strong>Correo electrónico:</strong> $email</p>
                  <p style='margin: 0;'><strong>Tipo de Modelo de interés:</strong> $tipo_local</p>
                </td>
              </tr>

              <!-- FOOTER -->
              <tr>
                <td style='background-color: #000000; padding: 30px 20px; text-align: center;'>
                  
                  <!-- Navegación -->
                  <table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='margin-bottom: 20px;'>
                    <tr>
                      <td align='center' style='padding-bottom: 15px; border-bottom: 1px solid #ffffff;'>
                        <table role='presentation' border='0' cellpadding='5' cellspacing='0'>
                          <tr>
                            <td><a href='https://omegadesarrollos.mx/#intro' style='color: #ffffff; text-decoration: none; font-size: 14px; font-family: Arial, sans-serif;'>Inicio</a></td>
                            <td style='padding: 0 5px; color: #ffffff;'>|</td>
                            <td><a href='https://omegadesarrollos.mx/nosotros' style='color: #ffffff; text-decoration: none; font-size: 14px; font-family: Arial, sans-serif;'>Nosotros</a></td>
                            <td style='padding: 0 5px; color: #ffffff;'>|</td>
                            <td><a href='https://omegadesarrollos.mx//#proyectos' style='color: #ffffff; text-decoration: none; font-size: 14px; font-family: Arial, sans-serif;'>Proyectos</a></td>
                            <td style='padding: 0 5px; color: #ffffff;'>|</td>
                            <td><a href='https://omegadesarrollos.mx//#contact' style='color: #ffffff; text-decoration: none; font-size: 14px; font-family: Arial, sans-serif;'>Contacto</a></td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>

                  <!-- Logo footer -->
                  <table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%'>
                    <tr>
                      <td align='center' style='padding: 20px 0;'>
                        <img src='https://omega-v1.netlify.app/images/header/logo-correo.svg' alt='RUBIKA Logo' width='120' style='display: block; max-width: 120px; height: auto;' />
                      </td>
                    </tr>
                  </table>

                  <!-- Texto footer -->
                  <table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%'>
                    <tr>
                      <td align='center' style='padding-bottom: 20px;'>
                        <p style='margin: 0; font-size: 12px; color: #ffffff; font-family: Arial, sans-serif;'>El objetivo de este correo es meramente informativo</p>
                      </td>
                    </tr>
                    <tr>
                      <td align='center'>
                        <a href='https://omegadesarrollos.mx/' style='background-color: #3c5840; color: #ffffff; text-decoration: none; padding: 12px 25px; border-radius: 25px; font-weight: bold; display: inline-block; font-size: 14px; font-family: Arial, sans-serif;'>VISITAR PÁGINA WEB</a>
                      </td>
                    </tr>
                  </table>

                </td>
              </tr>

            </table>
            <!-- Fin tabla contenedora -->

          </td>
        </tr>
      </table>
      <!-- Fin contenedor principal -->

    </body>
    </html>
    ";

    $mail->send();

    echo json_encode(['success' => true, 'message' => 'Mensaje enviado correctamente.']);
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error al enviar el mensaje. Intenta más tarde.',
        'error'   => $mail->ErrorInfo
    ]);
}
