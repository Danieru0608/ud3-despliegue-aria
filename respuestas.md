# Respuestas · UD3 Servidores de aplicaciones

Nombre y apellidos: Daniel Cañete López
Grupo: 2º DAW

1. ¿Por qué no se puede acceder directamente a WEB-INF/web.xml?

Porque Tomcat protege el directorio WEB-INF y bloquea el acceso directo desde el navegador a sus archivos

2. ¿Qué código HTTP devuelve Tomcat cuando se solicita una ruta inexistente?

Devuelve el código HTTP 404 Not Found, que indica que el recurso solicitado no existe.

3. ¿Qué página personalizada se muestra?

Se muestra error404.html, que contiene el mensaje «Aquí no hay café».

1. Un servidor web sirve archivos estáticos y un servidor de aplicaciones ejecuta código y genera contenido dinámico. En mi práctica, la página principal es estática y la página de la hora es dinámica.

2. Init se ejecuta al iniciar el Servlet, doGet cuando recibe una petición y destroy cuando se detiene. El contador volvió a 1 porque se creó una instancia nueva. Una JSP se transforma en un Servlet para poder ejecutarse.

3. Maven compila el proyecto, ejecuta las pruebas y genera el archivo WAR. La API de Servlets no se incluye porque la proporciona Tomcat. El archivo web.xml configura las rutas y las páginas de error.

4. El error ocurrió porque desplegué la versión 1.1.0 con un precio incorrecto. Volví a la versión 1.0.0 y corregí el precio en la 1.1.1. Blue-green permite cambiar entre dos entornos y canary probar primero con pocos usuarios.

5. Package.json contiene las dependencias y los comandos del proyecto. Package-lock.json guarda las versiones exactas. En producción cambié el puerto y configuré el entorno sin modificar el código. PM2 mantiene la aplicación activa y Nginx gestiona las peticiones.

6. Mi pipeline hace distribución continua, pero no implementación continua, porque ejecuta las pruebas y genera el WAR, pero no lo instala automáticamente en producción. Para hacerlo tendría que añadir un paso de despliegue automático.