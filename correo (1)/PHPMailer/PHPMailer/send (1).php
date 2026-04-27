<?php

// Habilitar CORS
header("Access-Control-Allow-Origin: *"); // En producción puedes poner tu dominio fijo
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
$message = nl2br(htmlspecialchars($data['message'] ?? ''));

// Validación
if (empty($name) || empty($email) || empty($message)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Por favor completa todos los campos requeridos.']);
    exit;
}

$mail = new PHPMailer(true);

try {
    // Configuración del servidor SMTP
    $mail->isSMTP();
    $mail->Host       = 'smtp-relay.brevo.com'; // Cambia esto por tu servidor SMTP
    $mail->SMTPAuth   = true;
    $mail->Username   = 'antonyrebolledo@gmail.com';
    $mail->Password   = 'aLjvMfGh7KTQ3E10';
    $mail->SMTPSecure = 'SSL';
    $mail->Port       = 587;

    /* credenciales smtp fh-construccion */
    /*  $mail->isSMTP();
    $mail->Host       = 'smtp-relay.brevo.com'; // Cambia esto por tu servidor SMTP
    $mail->SMTPAuth   = true;
    $mail->Username   = '91023c001@smtp-brevo.com';
    $mail->Password   = 'qX5ZIVkNUt61FwLR';
    $mail->SMTPSecure = 'SSL';
    $mail->Port       = 587; */

    // Remitente y destinatario
    $mail->setFrom('gespmexico@project.com', 'GESP-MEX');
    $mail->addAddress('noah.giovannelli@gespeducation.com');

    $mail->isHTML(true);
    $mail->Subject = 'Nuevo Lead registrado!';

    // Cuerpo HTML del correo
    $mail->Body = "
    <!DOCTYPE HTML PUBLIC '-//W3C//DTD XHTML 1.0 Transitional //EN' 'http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd'>
	<html xmlns='http://www.w3.org/1999/xhtml' xmlns:v='urn:schemas-microsoft-com:vml' xmlns:o='urn:schemas-microsoft-com:office:office'>
	<head>
	<meta http-equiv='Content-Type' content='text/html; charset=UTF-8'>
    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
    <meta name='x-apple-disable-message-reformatting'>
    <!--[if !mso]><!--><meta http-equiv='X-UA-Compatible' content='IE=edge'><!--<![endif]-->
    <title></title>
   <!--  {{-- <link rel='preconnect' href='https://fonts.googleapis.com'>
	<link rel='preconnect' href='https://fonts.gstatic.com' crossorigin>
	<link href='https://fonts.googleapis.com/css2?family=Amiko:wght@400;600;700&display=swap' rel='stylesheet'> --}} -->
	<style type='text/css'>
    	
        @media only screen and (min-width: 520px) 
        {
            .u-row {
                width: 500px !important;
            }
            .u-row .u-col {
                vertical-align: top;
            }

            .u-row .u-col-100 {
                width: 500px !important;
            }
	    }

        @media (max-width: 520px) {
            .u-row-container {
                max-width: 100% !important;
                padding-left: 0px !important;
                padding-right: 0px !important;
            }
            .u-row .u-col {
                min-width: 320px !important;
                max-width: 100% !important;
                display: block !important;
            }
            .u-row {
                width: 100% !important;
            }
            .u-col {
                width: 100% !important;
            }
            .u-col > div {
                margin: 0 auto;
            }
        }
        body {
            margin: 0;
            padding: 0;
        }

        table,
        tr,
        td {
            vertical-align: top;
            border-collapse: collapse;
        }

        p {
            margin: 0;
        }

        .ie-container table,
        .mso-container table {
            table-layout: fixed;
        }

        .title-mail {
            font-family: 'inter', sans-serif;
            font-size: 22px;
            font-weight: 700;
            line-height: 100%;
            letter-spacing: -4.5%;
            text-align: center;
            color: #fff
        }

        .w-100 {
            width: 100% !important;
        }

        .w-auto {
            width: auto !important;
        }

        * {
            line-height: inherit;
        }

		.data_email a {
			color: #fff !important;
			font-family:'Roboto';
		}

		.data_email a:hover{
			color: #fff !important;
		}

        a[x-apple-data-detectors='true'] {
            color: inherit !important;
            text-decoration: none !important;
        }

	    table, td { color: #000000; } 
        #u_body a { color: #0000ee; text-decoration: underline; } 
        @media (max-width: 480px) { 
            #u_content_image_1 .v-src-width { width: auto !important; } 
            #u_content_image_1 .v-src-max-width { max-width: 25% !important; } 
        }
	</style>
	</head>

	<body class='clean-body u_body' style='margin: 0;padding: 0;-webkit-text-size-adjust: 100%;background-color: #e7e7e7;color: #000000'>
	
		<table id='u_body' style='border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;min-width: 320px;Margin: 0 auto;background-color: #e7e7e7;width:100%' cellpadding='0' cellspacing='0'>
	<tbody>
	<tr style='vertical-align: top'>
		<td style='word-break: break-word;border-collapse: collapse !important;vertical-align: top'>
	<div class='u-row-container' style='padding: 20px 0px;background-color: #ffffff'>
	<div class='u-row' style='margin: 0 auto;min-width: 320px;max-width: 500px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;'>
		<div style='border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;'>
		
	<div class='u-col u-col-100' style='max-width: 320px;min-width: 500px;display: table-cell;vertical-align: top;'>
	<div style='background-color: #ffffff;height: 100%;width: 100% !important;'>
	<div style='box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;'>

	<table id='u_content_image_1' style='font-family:arial,helvetica,sans-serif;' role='presentation' cellpadding='0' cellspacing='0' width='100%' border='0'>
	  <tbody>
		<tr>
		  <td style='overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;' align='left'>
			
	<table width='100%' cellpadding='0' cellspacing='0' border='0'>
	  <tr>
		<td style='padding-right: 0px;padding-left: 0px;' align='center'>
		</td>
	  </tr>
	</table>

		  </td>
		</tr>
	  </tbody>
	</table>

	  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->
	  </div>
	</div>
	<!--[if (mso)|(IE)]></td><![endif]-->
		  <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->
		</div>
	  </div>
	  </div>
      
	<div class='u-row-container' style='padding: 0px;background-color: #ffffff'>
	  <div class='u-row' style='margin: 0 auto;min-width: 320px;max-width: 500px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;'>
		<div style='border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;'>
		  <!--[if (mso)|(IE)]><table width='100%' cellpadding='0' cellspacing='0' border='0'><tr><td style='padding: 0px;background-color: #ffffff;' align='center'><table cellpadding='0' cellspacing='0' border='0' style='width:500px;'><tr style='background-color: transparent;'><![endif]-->
		  
	<!--[if (mso)|(IE)]><td align='center' width='500' style='background-color: #5D6C58;width: 500px;padding: 20px 0px 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;' valign='top'><![endif]-->
	<div class='u-col u-col-100' style='max-width: 320px;min-width: 500px;display: table-cell;vertical-align: top;'>
	  <div style='background-color: #fff;height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;'>
	  <!--[if (!mso)&(!IE)]><!--><div style='box-sizing: border-box; height: 100%; padding: 20px 0px 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;'><!--<![endif]-->
	  
	<table style='font-family:arial,helvetica,sans-serif;' role='presentation' cellpadding='0' cellspacing='0' width='100%' border='0'>
	  <tbody>
		<tr>
		    <td style='background-color:#000000;overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;' align='center'>
                <img align='center' border='0' src='https://gesp-mexico.netlify.app/images/Footer/logo_footer_gesp.svg' alt='' title='' style='outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: auto;max-width: 200px; margin-top: 1rem; margin-bottom: 1rem; ' width='200' class='v-src-width v-src-max-width'/>
            </td>
		</tr>
	  </tbody>
	</table>

	  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->
	  </div>
	</div>
	<!--[if (mso)|(IE)]></td><![endif]-->
		  <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->
		</div>
	  </div>
	  </div>
	  


	  
	  
	<div class='u-row-container' style='padding: 0px;background-color: #ffffff'>
	  <div class='u-row' style='margin: 0 auto;min-width: 320px;max-width: 500px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;'>
		<div style='border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;'>
		  <!--[if (mso)|(IE)]><table width='100%' cellpadding='0' cellspacing='0' border='0'><tr><td style='padding: 0px;background-color: #ffffff;' align='center'><table cellpadding='0' cellspacing='0' border='0' style='width:500px;'><tr style='background-color: transparent;'><![endif]-->
		  
	<!--[if (mso)|(IE)]><td align='center' width='500' style='background-color: #5D6C58;width: 500px;padding: 20px 30px 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;' valign='top'><![endif]-->
	<div class='u-col u-col-100' style='max-width: 320px;min-width: 500px;display: table-cell;vertical-align: top;'>
	  <div style='background-color: #000000;height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;'>
	  <!--[if (!mso)&(!IE)]><!--><div style='box-sizing: border-box; height: 100%; padding: 20px 30px 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;'><!--<![endif]-->
	  
        <table style='font-family:arial,helvetica,sans-serif;' role='presentation' cellpadding='0' cellspacing='0' width='100%' border='0'>
        <tbody>
            <tr>
            <td style='overflow-wrap:break-word;word-break:break-word;padding:10px;padding-bottom: 0px; font-family:arial,helvetica,sans-serif;' align='left'>
                
        <div style='font-size: 14px; color: #ffffff; background: #383838; padding: 40px 20px; line-height: 140%; text-align: left; word-wrap: break-word;'>
            <p class='title-mail'>New lead from our website</p>
            <p style='line-height: 140%; margin-top: 1rem; font-family:Roboto; text-align: left; color:#ffffff; font-size: 15px; font-weight: 400;'>
                You’ve received a new lead from GESP’s website. Please find the details below;  
            </p>
            <p style='line-height: 140%; margin-top: 1rem; font-family:Roboto; text-align: left; color: white; font-size: 15px'>
                <strong>Nombre</strong>:  $name  <br>
				        <strong>Email</strong>: $email <br>
                <strong>Teléfono ó whatsapp</strong>: $phone  <br>
                <strong>Mensaje</strong>: $message </p>
        <img loading='lazy' class='w-100' style='margin-top: 3rem; margin-bottom: 0rem' src='https://gesp-mexico.netlify.app/images/correo/image-correo.png' alt=''>
        </div>

            </td>
            </tr>
        </tbody>
        </table>

	  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->
	  </div>
	</div>
	<!--[if (mso)|(IE)]></td><![endif]-->
		  <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->
		</div>
	  </div>
	  </div>
	<div class='u-row-container' style='padding: 0px;background-color: #ffffff'>
	  <div class='u-row' style='margin: 0 auto;min-width: 320px;max-width: 500px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: #000000;'>
		<div style='border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;'>
		  <!--[if (mso)|(IE)]><table width='100%' cellpadding='0' cellspacing='0' border='0'><tr><td style='padding: 0px;background-color: #ffffff;' align='center'><table cellpadding='0' cellspacing='0' border='0' style='width:500px;'><tr style='background-color: transparent;'><![endif]-->
		  
	<!--[if (mso)|(IE)]><td align='center' width='500' style='background-color: #5D6C58;width: 500px;padding: 20px 30px 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;' valign='top'><![endif]-->
	<div class='u-col u-col-100' style='max-width: 320px;min-width: 500px;display: table-cell;vertical-align: top;'>
	  <div style='background-color: #000;height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;'>
	  <!--[if (!mso)&(!IE)]><!--><div style='box-sizing: border-box; height: 100%; padding: 0px 40px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;'><!--<![endif]-->
	  
        <table style='font-family:arial,helvetica,sans-serif;' role='presentation' cellpadding='0' cellspacing='0' width='100%' border='0'>
        <tbody>
            <tr>
            <td style='overflow-wrap:break-word;word-break:break-word;padding:10px;padding-bottom: 20px; font-family:arial,helvetica,sans-serif; background: white;' align='left'>
                
        <div style='font-size: 14px; color: #ffffff; line-height: 140%; text-align: center; word-wrap: break-word; margin-top: 0rem; display:flex; flex-direction: column; align-items: center; gap: 1rem; justify-content: center;'>
            <p style='line-height: 140%; margin-top: 1rem; font-family:Roboto; text-align: center; color:#4A4949;'>
                This email is intended to inform the administrator of <br>
                GESP - México about new leads coming from their website.
            </p>
            <a href='https://gespmexico.com/' style='background: #FBBA00; border-radius: 20px; display: flex; justify-content: center; width: 30%; color: black; text-decoration: none; padding: 10px 20px; '>Go to website</a>
        </div>

            </td>
            </tr>
        </tbody>
        </table>

	  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->
	  </div>
	</div>
	<!--[if (mso)|(IE)]></td><![endif]-->
		  <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->
		</div>
	  </div>
	  </div>	  
		</td>
	  </tr>
	  </tbody>
	  </table>
	  <!--[if mso]></div><![endif]-->
	  <!--[if IE]></div><![endif]-->
	</body>

	</html>
    ";
    $mail->send();
    echo json_encode(['success' => true, 'message' => 'Mensaje enviado correctamente.']);
} catch (Exception $e) {
    http_response_code(409);
    file_put_contents('log.txt', 'ERROR: ' . $mail->ErrorInfo . PHP_EOL, FILE_APPEND);
    echo json_encode([
        'success' => false,
        'message' => 'Error al enviar el mensaje. Intenta más tarde.',
        'error'   => $mail->ErrorInfo
    ]);
}
