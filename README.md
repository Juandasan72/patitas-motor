# Patitas-motor v0.1

## ¿Qué es el proyecto?

Patitas-motor es un proyecto desarrollado en JavaScript para administrar los historiales clínicos de una veterinaria y organizar los turnos de la sala de espera.

Permite registrar las atenciones de diferentes mascotas, consultar sus historiales, buscar atenciones, insertar y eliminar registros, calcular el número de atenciones y sumar sus costos.

## ¿Cómo ejecutar el proyecto?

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

**Objeto (`RegistroClinico.js`):** utiliza `historiales = {}` para organizar las mascotas. Cada nombre funciona como clave y su valor es una lista enlazada con las atenciones correspondientes.

**Cola de turnos (`Cola.js`):** reutiliza los nodos para atender a las mascotas en orden de llegada. El primer turno que entra es el primero que sale (FIFO). Con `encolar()` agrego un turno al final y con `desencolar()` retiro el primero.

Con `verFrente()` consulto quién sigue sin retirar el turno. Uso `estaVacia()` para saber si quedan mascotas esperando y `tamanio()` para saber cuántas hay.

**Reporte (`Reporte.js`):** registra las atenciones de las mascotas y utiliza los métodos de las listas enlazadas para consultar y mostrar su información.

## ¿Cómo probar la cola de turnos? · MiniReto 5

Desde la carpeta principal del proyecto ejecuto este comando.

```bash
node Pruebas/cola.js
```

En la terminal puedo revisar cuatro pruebas.

1. Intento sacar un turno de la cola vacía y recibo `null`.
2. Agrego a Lola y la retiro. Como era la única en la fila, `frente` y `final` quedan en `null` y el tamaño vuelve a 0.
3. Registro cinco turnos con el nombre de la mascota, el tutor, la hora de llegada y el motivo. Compruebo que salen en el mismo orden en que llegaron, primero Lola, después Toby, Mía, Luna y por último Max.
4. Comparo cuánto tarda la cola en agregar y retirar 100.000 turnos con el tiempo que tarda un arreglo usando `push()` y `shift()`.

En la prueba de rendimiento, agregar los turnos fue más rápido con el arreglo. Retirarlos tomó 2,308 milisegundos con la cola y 15,746 segundos con el arreglo. Los tiempos pueden variar en cada ejecución.

En la [bitácora](bitacora.md) explico cómo cambian las referencias de la cola, cuánto tarda cada operación y por qué hay tanta diferencia al retirar los turnos.
