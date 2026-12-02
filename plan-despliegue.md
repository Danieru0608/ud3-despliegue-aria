# Plan de despliegue — Cafetería Aria

## 1. Nueva funcionalidad

Se añadirá un nuevo producto a la carta: un bocadillo.

La modificación se publicará como versión 1.1.0.

## 2. Momento del despliegue

El despliegue se realizará fuera de las horas de mayor actividad de la cafetería.

La cafetería abre de 7:30 a 21:00. Se evitará especialmente la franja de 8:00 a 11:00, que corresponde al periodo de mayor actividad.

Se elegirá una hora de baja afluencia, preferiblemente después del cierre.

## 3. Responsable

La persona responsable del despliegue será el administrador de la aplicación.

Antes de comenzar, comprobará que la versión anterior funciona correctamente y que existe una copia del archivo WAR anterior.

## 4. Procedimiento

1. Realizar los cambios en el código.
2. Ejecutar las pruebas automatizadas.
3. Generar el archivo WAR.
4. Guardar una copia del artefacto de la nueva versión.
5. Desplegar la nueva versión en Tomcat.
6. Comprobar que la aplicación responde correctamente.
7. Verificar que el nuevo producto aparece en la carta.

## 5. Plan de reversión

Si la nueva versión presenta errores, se restaurará el archivo WAR de la versión 1.0.0.

Se copiará la versión anterior a la carpeta `C:\tomcat\webapps\carta.war` y se comprobará que la aplicación vuelve a funcionar.

## 6. Comunicación

Se informará al responsable de la cafetería cuando el despliegue haya terminado correctamente o cuando haya sido necesario realizar una reversión.