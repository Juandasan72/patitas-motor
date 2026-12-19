# Patitas-motor v1.0

## ¿Qué es el proyecto?

Patitas-motor es un proyecto desarrollado en JavaScript para administrar los historiales clínicos de una veterinaria y organizar los turnos de la sala de espera.

Permite registrar las atenciones de diferentes mascotas, consultar sus historiales, buscar atenciones, insertar y eliminar registros, calcular el número de atenciones y sumar sus costos.

## ¿Cómo ejecutar el proyecto?

Uso Node.js (probado con v24.21.0) y Git para clonar el repositorio. El motor funciona en la terminal y usa datos en memoria. No requiere instalar paquetes ni configurar una base de datos.

```bash
git clone https://github.com/Juandasan72/patitas-motor.git
cd patitas-motor
node demo.js
node pruebas/todo.js
```

Si ya tengo el proyecto, ejecuto los dos comandos de Node desde la carpeta principal.

### Demostración de Patitas v1.0 · MiniReto 12

1. Recorro el catálogo con 9 servicios y 3 niveles.
2. Simulo la mañana del sábado con un solo consultorio. Atiendo primero las urgencias que ya llegaron y muestro los tiempos de espera.
3. Corrijo el registro de Luna en el historial de Toby. Después deshago la corrección y la recupero con `rehacer()`.
4. Reviso las siete atenciones finales. Cada mascota conserva su consulta.
5. Busco Gata, muestro su ruta y su precio de $280.000. El paquete completo de Cirugías cuesta $702.000 con el descuento.

En `pruebas/todo.js` cada comprobación imprime `OK` o `FALLA`. Al final veo el número de pruebas y fallas. Si alguna falla, el programa termina con código 1. El mensaje de sala vacía corresponde a una prueba de la recepción.

### Organización de los archivos

| Ruta | Uso |
| --- | --- |
| `demo.js` | Ejecuta las cinco partes de la demostración. |
| `src/estructuras/` | Nodo, lista enlazada, cola y pila. |
| `src/dominio/` | Registro clínico, recepción, editor y catálogo. |
| `src/manana.js` | Simula los eventos y arma el reporte del sábado. |
| `src/simulacion.js` | Ejecuta solo la recepción y los historiales del sábado. |
| `src/historiales.js` y `src/Reporte.js` | Datos y reporte de las ocho atenciones del primer día. |
| `pruebas/` | Pruebas finales y ejercicios individuales. |

### Reporte de los historiales de Lola, Toby y Mía

1. Tener instalado Node.js.
2. Abrir el proyecto `patitas-motor` en Visual Studio Code.
3. Abrir la terminal en la carpeta principal del proyecto.
4. Ejecutar el siguiente comando.

```bash
node src/Reporte.js
```

Este comando muestra los historiales clínicos de Lola, Toby y Mía, con sus atenciones, cantidades, costos totales y vacunaciones registradas.

## Estructuras de datos del proyecto

**Nodo (`Nodo.js`):** representa cada elemento de la lista enlazada o de la cola. Contiene un dato y una referencia al siguiente nodo.

**Lista enlazada (`ListaEnlazada.js`):** organiza las atenciones mediante nodos conectados. Permite agregar, recorrer, buscar, insertar y eliminar registros.

**Objeto (`RegistroClinico.js`):** utiliza un objeto creado con `Object.create(null)` para organizar las mascotas. Cada nombre funciona como clave y su valor es una lista enlazada con las atenciones correspondientes.

**Cola de turnos (`Cola.js`):** reutiliza los nodos para atender a las mascotas en orden de llegada. El primer turno que entra es el primero que sale (FIFO). Con `encolar()` agrego un turno al final y con `desencolar()` retiro el primero.

Con `verFrente()` consulto quién sigue sin retirar el turno. Uso `estaVacia()` para saber si quedan mascotas esperando y `tamanio()` para saber cuántas hay.

**Recepción (`Recepcion.js`)** usa dos colas, una para urgencias y otra para consultas generales. Con `registrarLlegada(turno)` agrego cada mascota a la fila que le corresponde. Con `llamarSiguiente()` atiendo primero a las urgencias que ya llegaron. Dentro de cada fila respeto el orden de llegada.

**Reporte (`Reporte.js`):** registra las atenciones de las mascotas y utiliza los métodos de las listas enlazadas para consultar y mostrar su información.

## ¿Cómo probar la cola de turnos? · MiniReto 5

Desde la carpeta principal del proyecto ejecuto este comando.

```bash
node pruebas/cola.js
```

En la terminal puedo revisar cuatro pruebas.

1. Intento sacar un turno de la cola vacía y recibo `null`.
2. Agrego a Lola y la retiro. Como era la única en la fila, `frente` y `final` quedan en `null` y el tamaño vuelve a 0.
3. Registro cinco turnos con el nombre de la mascota, el tutor, la hora de llegada y el motivo. Compruebo que salen en el mismo orden en que llegaron, primero Lola, después Toby, Mía, Luna y por último Max.
4. Comparo cuánto tarda la cola en agregar y retirar 100.000 turnos con el tiempo que tarda un arreglo usando `push()` y `shift()`.

En la prueba de rendimiento, agregar los turnos fue más rápido con el arreglo. Retirarlos tomó 2,308 milisegundos con la cola y 15,746 segundos con el arreglo. Los tiempos pueden variar en cada ejecución.

En la [bitácora](bitacora.md) explico cómo cambian las referencias de la cola, cuánto tarda cada operación y por qué hay tanta diferencia al retirar los turnos.

## ¿Cómo simular la atención del sábado? · MiniReto 6

Desde la carpeta principal del proyecto ejecuto este comando.

```bash
node src/simulacion.js
```

En `manana.js` simulo una mañana con siete mascotas y un solo consultorio. Cada atención dura 20 minutos. Cuento los minutos desde las 8:00 a. m. y avanzo hasta la próxima llegada o hasta que se libera el consultorio, según lo que ocurra primero.

En la terminal puedo ver a qué hora llegó cada mascota, cuándo empezó su atención y cuántos minutos esperó.

| Mascota | Llegada | Inicio de atención | Espera |
| --- | --- | --- | ---: |
| Toby | 08:00 | 08:00 | 0 min |
| Luna | 08:10 | 08:20 | 10 min |
| Kira | 08:25 | 08:40 | 15 min |
| Rocky | 09:00 | 09:00 | 0 min |
| Max | 08:05 | 09:20 | 75 min |
| Simón | 08:20 | 09:40 | 80 min |
| Nala | 08:40 | 10:00 | 80 min |

Rocky llegó a las 09:00, justo cuando se liberó el consultorio. Como era una urgencia, pasó antes que Max, que llevaba esperando desde las 08:05.

Para calcular el promedio de cada fila, sumé los minutos de espera y los dividí entre la cantidad de mascotas atendidas en esa fila. El promedio fue de **8,33 minutos para urgencias** y **58,75 minutos para consultas generales**.

En la [bitácora](bitacora.md) anoté a mano quiénes esperaban en cada fila antes de llamar a la siguiente mascota. El orden de atención, los tiempos de espera y los dos promedios coincidieron con la simulación.

## ¿Cómo probar deshacer y rehacer? · MiniReto 7

En `Pila.js` reutilizo los nodos para guardar las acciones. La última acción que agrego es la primera que puedo sacar (LIFO).

En `Editor.js` uso dos pilas para manejar los cambios en el registro clínico. Con `agregar()` y `eliminar()` modifico el historial de una mascota. Con `deshacer()` revierto el último cambio y con `rehacer()` lo vuelvo a aplicar.

Desde la carpeta principal ejecuto las dos pruebas.

```bash
node pruebas/pila.js
node pruebas/editor.js
```

En la primera compruebo el orden en que salen los datos de la pila. En la segunda reviso el historial de Lola y las dos pilas después de cada cambio. Cuando agrego C, se vacía la pila de rehacer. Al intentar rehacer otra vez, el historial sigue en A, B y C.

En la [bitácora](bitacora.md) explico por qué usé nodos y muestro los ocho pasos de la prueba.

## ¿Cómo funciona la recepción completa? · MiniReto 8

```bash
node src/simulacion.js
```

Al terminar cada consulta guardo la atención con `Editor.agregar()`. Para probar la corrección de un error, guardo la consulta de Luna en el historial de Toby. Al comparar los nombres detecto el error, uso `deshacer()` y registro la consulta en el historial de Luna.

Al final puedo revisar el orden de atención, las horas de llegada, inicio y fin, los minutos de espera y los dos promedios. Después aparecen los siete historiales del sábado. Toby conserva su control de vacunas y Luna tiene su atención por intoxicación. Los historiales de esta simulación se crean en memoria cada vez que ejecuto el programa.

La última consulta termina a las 10:20. Si intento llamar a otra mascota, aparece el mensaje «La sala está vacía. No hay mascotas esperando.».

### Pruebas de la recepción y del editor

Desde la carpeta principal puedo ejecutar cada prueba por separado.

```bash
node pruebas/cola.js
node pruebas/recepcion.js
node pruebas/pila.js
node pruebas/editor.js
```

En la [bitácora](bitacora.md) dejé la corrección paso a paso y la tabla de estructuras con sus complejidades.

## ¿Cómo probar el catálogo de servicios? · MiniReto 9

En `src/dominio/catalogo.js` organicé los servicios de Patitas en Consultas, Cirugías y Vacunas. Cada categoría puede tener servicios propios y otras categorías dentro.

Desde la carpeta principal ejecuto las pruebas.

```bash
node pruebas/catalogo.js
```

Con `contarServicios()` cuento los servicios de todas las categorías. Con `listarCatalogo()` muestro los nombres y precios con sangría. Con `profundidad()` cuento los niveles del camino más largo, incluyendo a Patitas como primer nivel.

El catálogo original tiene 9 servicios y 3 niveles. En la última prueba agrego Oftalmología dentro de Especializada. El listado muestra la nueva consulta y el resultado cambia a 10 servicios y 4 niveles.

En la [bitácora](bitacora.md) explico las tres funciones y muestro paso a paso cómo se cuentan los servicios de Cirugías.

## ¿Cómo buscar servicios y calcular paquetes? · MiniReto 10

Desde la carpeta principal ejecuto las pruebas con los nueve servicios originales.

```bash
node pruebas/busquedas.js
```

En `src/dominio/catalogo.js` agregué cuatro funciones para consultar el catálogo.

- Con `buscarServicio()` busco por nombre y devuelvo el primer servicio que encuentro.
- Con `rutaDeServicio()` obtengo el camino completo. Para Gata obtengo Patitas → Cirugías → Esterilización → Gata.
- Con `precioPaquete()` sumo los servicios de una categoría y sus subcategorías. Para Cirugías el total es $780.000 y queda en $702.000 con el 10 % de descuento.
- Con `serviciosEnRango()` filtro por precio e incluyo los dos límites. Entre $80.000 y $150.000 encuentro cinco servicios.

En la [bitácora](bitacora.md) muestro cómo armé la ruta y por qué aplico el descuento una sola vez al final.

## ¿Cómo comparar los historiales con recursión y con ciclos? · MiniReto 11

Desde la carpeta principal ejecuto la prueba.

```bash
node pruebas/historialRecursivo.js
```

En `src/historiales.js` guardé los datos de Lola, Toby y Mía para usar las mismas atenciones en el reporte y en las pruebas. En `src/estructuras/ListaEnlazada.js` agregué cuatro métodos.

- `tamanioRecursivo()` cuenta los nodos.
- `costoTotalRecursivo()` suma los costos.
- `buscarRecursivo(condicion)` devuelve la primera atención que cumple la condición.
- `imprimirAlReves()` muestra las atenciones desde la última que registré hasta la primera.

También probé una lista vacía y otra con 100.000 atenciones. En la última prueba apareció `RangeError: Maximum call stack size exceeded` al contar con recursión. La prueba muestra el error y sigue con el ciclo, que cuenta los 100.000 nodos.

En la [bitácora](bitacora.md) dejé la traza de Lola, los resultados, la comparación de tiempo y memoria y la versión que elegí para cada operación.

## Complejidad de las operaciones

Uso n para el número de elementos de la estructura. En el catálogo, n incluye categorías y servicios, h es la altura, k es la cantidad de coincidencias y s es el tamaño del texto impreso con sangría. Cuento la memoria adicional, incluido el resultado cuando se crea un arreglo.

| Estructura | Operaciones | Tiempo | Memoria adicional |
| --- | --- | --- | --- |
| Nodo | Crear y enlazar | O(1) | O(1) |
| Lista enlazada | Agregar al inicio o al final, consultar tamaño y comprobar si está vacía | O(1) | O(1) |
| Lista enlazada | Recorrer, buscar, insertar después de una coincidencia y eliminar por condición | O(n) en el peor caso | O(1) |
| Lista enlazada | Convertir a arreglo | O(n) | O(n) |
| Lista recursiva | Contar, sumar, buscar e imprimir al revés | O(n) en el peor caso | O(n) por las llamadas |
| Cola | Encolar, desencolar, ver el frente, consultar tamaño y comprobar si está vacía | O(1) | O(1) |
| Pila | Apilar, desapilar, ver el tope, consultar tamaño y comprobar si está vacía | O(1) | O(1) |
| Registro clínico | Consultar por nombre y agregar al final del historial | O(1) en promedio | O(1) por atención |
| Recepción | Registrar una llegada y llamar al siguiente | O(1) | O(1) |
| Editor | Agregar y guardar una acción | O(1) en promedio | O(1) por acción |
| Editor | Eliminar, deshacer o rehacer buscando una posición | O(n) en el peor caso | O(1) por operación |
| Catálogo | Contar, medir profundidad, buscar y calcular un paquete | O(n) en el peor caso | O(h) |
| Catálogo | Listar con sangría | O(n + s) | O(h) llamadas y hasta O(h²) en sangrías pendientes |
| Catálogo | Armar la ruta con inserciones al inicio | O(n + h²) | O(h) |
| Catálogo | Filtrar por precio y copiar las coincidencias al volver de cada rama | O(n + k × h) | O(h + k) |
| Simulación | Recorrer llegadas ya ordenadas y generar el reporte | O(n) para la mañana simulada | O(n) para turnos, acciones e historiales |

En la [bitácora](bitacora.md) están las trazas y el resumen de los doce MiniRetos.
