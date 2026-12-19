# Bitácora de Patitas

**Diagrama de nodos y pérdida de enlace**

```text

cabeza
              |
              v
[ Nodo 1: Vacunación ]
[ 02/02 - $85.000   ]
              |
              v
             null

       ENLACE PERDIDO

[ Nodo 2: Control de peso ]
              |
              v
           perdido
[ Nodo 3: Limpieza dental ]
              |
              v
             null

```

**¿Qué ocurre cuando asignamos null?**

- Primero creamos tres nodos con las atenciones de Lola y los conectamos usando `siguiente`.
- Declaramos `cabeza` para tener la referencia al primer nodo.
- Después cambiamos `nodo1.siguiente` a `null` para perder la conexión con el segundo nodo. 
- Al ejecutar el `while`, solamente imprime la primera atención porque ya no puede avanzar al segundo nodo.
- El costo total pasa de $275.000 a $85.000 porque solamente recorre el primer nodo.
- Los otros nodos siguen existiendo, pero no podemos llegar a ellos desde `cabeza` porque se perdió el enlace.


## Punto 1(MiniReto2) Agregar nodos al inicio y al final de una lista enlazada

### . Lista vacía — Agregar al inicio

**Antes:**

cabeza → null

**Después:**

cabeza → [Nuevo] → null


- La cabeza antes apuntaba a `null`.
- Ahora la cabeza apunta al nuevo nodo.
- El nuevo nodo apunta a `null` porque es el único.

### . Lista vacía — Agregar al final

**Antes:**


cabeza → null


**Después:**

cabeza → [Nuevo] → null


- Como la lista está vacía, el nuevo nodo se convierte en la cabeza.
- Su siguiente queda en `null`.
- Agregar al inicio o al final de una lista vacía da el mismo resultado.

###  Lista con un nodo — Agregar al inicio

**Antes:**


cabeza → [Nodo 1] → null


**Después:**


cabeza → [Nuevo] → [Nodo 1] → null


- El nuevo nodo apunta al antiguo primer nodo.
- La cabeza cambia y ahora apunta al nuevo nodo.
- El Nodo 1 sigue apuntando a `null`.

###  Lista con un nodo — Agregar al final

**Antes:**


cabeza → [Nodo 1] → null


**Después:**


cabeza → [Nodo 1] → [Nuevo] → null


- El Nodo 1 cambia su siguiente de `null` al nuevo nodo.
- El nuevo nodo apunta a `null`.
- La cabeza no cambia porque sigue apuntando al Nodo 1.

###  Lista con varios nodos — Agregar al inicio

**Antes:**


cabeza → [Nodo 1] → [Nodo 2] → [Nodo 3] → null


**Después:**


cabeza → [Nuevo] → [Nodo 1] → [Nodo 2] → [Nodo 3] → null


- El nuevo nodo apunta al Nodo 1.
- La cabeza cambia y ahora apunta al nuevo nodo.
- Las conexiones entre los otros nodos se mantienen.

###  Lista con varios nodos — Agregar al final

**Antes:**


cabeza → [Nodo 1] → [Nodo 2] → [Nodo 3] → null


**Después:**


cabeza → [Nodo 1] → [Nodo 2] → [Nodo 3] → [Nuevo] → null


- El Nodo 3 cambia su siguiente de `null` al nuevo nodo.
- El nuevo nodo apunta a `null` porque queda de último.
- La cabeza sigue apuntando al Nodo 1.

### Conclusión

- Cuando agregamos un nodo al inicio, la cabeza debe apuntar al nuevo nodo.
- Cuando agregamos un nodo al final, cambiamos la referencia `siguiente` del último nodo.
- Si la lista está vacía, el nuevo nodo se convierte en la cabeza.
- Las referencias permiten mantener conectados los nodos sin perder el recorrido de la lista.

----------------------- punto 3 mini reto3 ----------------------------------------

# Punto 3. Método eliminar(condicion)

**Objetivo:** Eliminar el primer nodo que cumpla la condición, sin cortar las conexiones de nuestra lista, y devolver el dato eliminado.

## Caso 1. Eliminar la cabeza

**Antes:**


cabeza                  cola
   ↓                      ↓
  [5] → [8] → [12] → null
   ↑
 actual

anterior = null
tamanio = 3


**Después:**


cabeza          cola
   ↓              ↓
  [8] → [12] → null

tamanio = 2


**Explicación:**

Como `anterior` es `null`, significa que estamos en la cabeza. Actualizamos la cabeza para que apunte al siguiente nodo.

`this.cabeza = actual.siguiente`

-------------------------------------------------------------------------------


## Caso 2. Eliminar un nodo intermedio

**Antes:**


cabeza                  cola
   ↓                      ↓
  [5] → [8] → [12] → null
   ↑     ↑
anterior actual

tamanio = 3


**Después:**


cabeza          cola
   ↓              ↓
  [5] ───→ [12] → null

tamanio = 2


**Explicación:**

El nodo anterior (`5`) deja de apuntar al nodo actual (`8`) y pasa a apuntar al siguiente nodo (`12`).

`anterior.siguiente = actual.siguiente`

Así eliminamos el nodo sin cortar nuestra lista.

------------------------------------------------------------------------------------

## Caso 3. Eliminar la cola

**Antes:**


cabeza                  cola
   ↓                      ↓
  [5] → [8] → [12] → null
         ↑      ↑
      anterior actual

tamanio = 3


**Después:**


cabeza       cola
   ↓           ↓
  [5] → [8] → null

tamanio = 2


**Explicación:**

El nodo anterior (`8`) deja de apuntar al nodo `12` y pasa a apuntar a `null`.

Después actualizamos la cola para que apunte al nodo anterior.

`anterior.siguiente = actual.siguiente`

`this.cola = anterior`

En los tres casos disminuimos `this.tamanio` en uno y devolvemos el dato eliminado.


------------------------------- PUNTO 6 MINIRETO 3-------------------------------------

# Punto 6 Complejidad de las operaciones

**Objetivo:** Identificar la complejidad de los métodos `buscar(condicion)`, `insertarDespuesDe(condicion, dato)` y `eliminar(condicion)`.

## 1. Método buscar(condicion) — O(n)

Este método tiene complejidad **O(n)** porque necesita recorrer nuestra lista hasta encontrar el primer nodo que cumpla la condición.

Si el dato está al final o no existe, puede necesitar revisar todos los nodos.

**Ejemplo:**

```text
cabeza                    cola
   ↓                        ↓
  [5] → [8] → [12] → [20] → null
   1     2      3      4
```

Si buscamos el `20`, debemos revisar los cuatro nodos.

## 2. Método insertarDespuesDe(condicion, dato) — O(n)

Este método tiene complejidad **O(n)** porque primero debemos recorrer la lista para encontrar el nodo después del cual queremos insertar.

Una vez lo encontramos, conectar el nuevo nodo es una operación **O(1)**, porque solo actualizamos las referencias.

**Ejemplo:**

```text
ANTES:

cabeza                  cola
   ↓                      ↓
  [5] → [8] → [12] → null

DESPUÉS DE INSERTAR 25:

cabeza                         cola
   ↓                             ↓
  [5] → [8] → [12] → [25] → null
```

Debemos buscar el `12` para poder insertar el `25` después.

## 3. Método eliminar(condicion) — O(n)

Este método tiene complejidad **O(n)** porque puede necesitar recorrer toda la lista buscando el nodo que queremos eliminar.

Utilizamos `actual` para saber en qué nodo estamos y `anterior` para recordar cuál está antes.

Cuando encontramos el nodo, actualizamos las conexiones y disminuimos el tamaño.

## 4. ¿Por qué eliminar la cola requiere recorrer la lista?

En una lista simplemente enlazada, cada nodo conoce solamente al siguiente nodo, pero no al anterior.

Aunque tenemos `this.cola` para saber cuál es el último nodo, no podemos retroceder directamente al que está antes.

**Ejemplo:**

```text
ANTES:

cabeza                    cola
   ↓                        ↓
  [5] → [8] → [12] → null
         ↑      ↑
      anterior actual
```

Si queremos eliminar el `12`, debemos encontrar primero el nodo `8`, que está antes de la cola.

Para eso recorremos nuestra lista desde la cabeza.

Después hacemos:

`anterior.siguiente = actual.siguiente`

Esto hace que el nodo `8` deje de apuntar al `12` y pase a apuntar a `null`.

Luego actualizamos la cola:

`this.cola = anterior`

**Resultado:**

```text
DESPUÉS:

cabeza       cola
   ↓           ↓
  [5] → [8] → null
```

El nodo `8` ahora es la nueva cola.

Por eso eliminar la cola tiene complejidad **O(n)** en el caso general, ya que necesitamos recorrer la lista para encontrar el nodo anterior.

**Caso especial:** si la lista tiene un solo nodo, podemos eliminarlo en O(1), porque ese nodo es cabeza y cola al mismo tiempo.

## 5. Conclusión

Los tres métodos tienen complejidad O(n) en el peor caso, porque pueden necesitar recorrer toda nuestra lista.

O(1) significa que podemos realizar una operación directamente, sin que aumente la cantidad de pasos según el tamaño de la lista.

O(n) significa que la cantidad de pasos puede aumentar dependiendo de cuántos nodos tenga nuestra lista.

Aprendimos que lo más importante al eliminar o insertar es actualizar correctamente las referencias para no dejar nuestra lista cortada.


-----------------------  dia 1 semana 2 ( mini reto 1) ----------------------------------

# Punto 5. Comparación entre Lista Enlazada y Array

### 1. Agregar al final
- **Lista enlazada: O(1)** — Utilizamos `this.cola` para conectar directamente el nuevo nodo al final.
- **Array: O(1) amortizado** — Utilizamos `push()` para agregar un elemento al final.

### 2. Agregar al inicio
- **Lista enlazada: O(1)** — Creamos un nodo, lo conectamos con la cabeza actual y actualizamos `this.cabeza`.
- **Array: O(n)** — Utilizamos `unshift()`, que debe desplazar los elementos para hacer espacio al principio.

### 3. Acceder a la atención número k
- **Lista enlazada: O(n)** — Debemos recorrer los nodos desde la cabeza hasta llegar a la posición que necesitamos.
- **Array: O(1)** — Podemos acceder directamente a la posición usando su índice, por ejemplo `atenciones[2]`.

### 4. Buscar una atención
- **Lista enlazada: O(n)** — Recorremos los nodos con `buscar(condicion)` hasta encontrar la atención.
- **Array: O(n)** — Podemos utilizar `find()` para buscar una atención, revisando los elementos hasta encontrarla.

### 5. Eliminar la primera atención
- **Lista enlazada: O(1)** — Actualizamos `this.cabeza` para que apunte al siguiente nodo, sin recorrer toda la lista.
- **Array: O(n)** — Utilizamos `shift()`, que elimina el primer elemento y desplaza los demás.

## MiniReto 5 — La sala de espera

Reutilicé la clase `Nodo` para guardar cada turno. Uso `frente` para consultar o retirar el primero, `final` para agregar al último y `cantidad` para saber cuántos turnos quedan.

**Después de encolar a Lola, Toby y Mía**

```text
 frente            final
   ↓                 ↓
[Lola] → [Toby] → [Mía] → null
```

**Después de desencolar una vez**

```text
 frente   final
   ↓        ↓
[Toby] → [Mía] → null
```

Salió Lola porque llegó primero. Al sacar el último turno, ambas referencias quedaron en `null`. También comprobé que desencolar una cola vacía devuelve `null` y que puedo volver a usar la cola después de vaciarla.

En `pruebas/cola.js` usé cinco objetos con mascota, tutor, hora de llegada y motivo. Verifiqué que consultar el frente conserva el tamaño y que el orden de atención fue Lola, Toby, Mía, Luna y Max. Para repetir las pruebas y la medición ejecuto `node pruebas/cola.js` desde la raíz del proyecto.

### Punto 5. Comparación con 100.000 turnos

En la prueba 4 de `pruebas/cola.js` agregué el mismo turno de Lola 100.000 veces en la cola y en el arreglo. Después saqué los turnos uno por uno hasta que ambos quedaron vacíos.

Usé `console.time()` para iniciar el cronómetro y `console.timeEnd()` para detenerlo. Medí por separado cuánto tardé en agregar y en retirar los 100.000 turnos.

| Operación | Cola con nodos | Arreglo |
| --- | --- | --- |
| Agregar al final | `encolar()` · 16,992 ms | `push()` · 3,246 ms |
| Retirar el primero | `desencolar()` · 2,308 ms | `shift()` · 15,746 s |

En esta prueba agregué los turnos más rápido con el arreglo. La mayor diferencia la vi al retirarlos. Con mi cola tardé un poco más de 2 milisegundos y con el arreglo casi 16 segundos. Los tiempos pueden variar cada vez que ejecuto la prueba.

### Punto 6. Complejidad de cada operación

Uso **n** para representar la cantidad de turnos que hay en la fila en ese momento.

| Operación | Cola con nodos | Arreglo |
| --- | --- | --- |
| Agregar al final | `encolar()` · O(1) | `push()` · O(1) amortizado |
| Retirar el primero | `desencolar()` · O(1) | `shift()` · O(n) |
| Ver quién sigue | `verFrente()` · O(1) | `arregloTurnos[0]` · O(1) |
| Revisar si está vacía | `estaVacia()` · O(1) | `arregloTurnos.length === 0` · O(1) |
| Consultar el tamaño | `tamanio()` · O(1) | `arregloTurnos.length` · O(1) |

**¿Qué pasa cuando agrego un turno?**

En mi cola uso `this.final` para llegar directamente al último nodo y conectarlo con el nuevo. Si la cola está vacía, el primer nodo queda como frente y final.

En el arreglo uso `push()`. Casi siempre agrego el turno directamente al final. Algunas veces el arreglo necesita más espacio y puede tener que copiar los datos. Al repartir ese trabajo entre todas las inserciones, el costo por turno es O(1) amortizado.

**¿Por qué hay tanta diferencia al retirar los turnos?**

Si tengo a Lola, Toby y Mía en la cola y atiendo a Lola, cambio `this.frente` para que apunte a Toby. Toby ya está conectado con Mía. Hago la misma cantidad de pasos aunque haya más mascotas esperando.

En el arreglo, cuando saco a Lola con `shift()`, Toby pasa de la posición 1 a la 0 y Mía de la 2 a la 1. Mientras más turnos queden, más posiciones hay que actualizar.

Al vaciar toda la fila, en mi cola hago n retiros de costo constante. En total es **O(n)**. En el arreglo, al retirar el primero quedan n − 1 posiciones por actualizar, luego n − 2 y así sucesivamente. Al sumar ese trabajo, el total es **O(n²)**.

**¿Cómo consulto la fila?**

Para saber quién sigue, consulto `this.frente` en la cola o la posición 0 en el arreglo. Para saber si la cola está vacía, reviso si `this.frente` es `null`. Para conocer su tamaño, consulto `this.cantidad`. En el arreglo uso `length` para las dos últimas consultas. Todas son O(1) porque puedo consultar esos datos directamente.

## MiniReto 6 — Urgencias primero

### Punto 2. Cálculo manual de la atención del sábado

Tengo un solo consultorio y cada atención dura 20 minutos. Cuando se libera el consultorio, anoto quiénes ya llegaron, incluyendo a quienes llegan en ese mismo minuto. Primero llamo a la urgencia que lleva más tiempo esperando. Si no hay urgencias, llamo al primero de la fila general.

En la tabla escribí las dos filas justo antes de llamar a cada mascota. Para calcular la espera resté la hora de llegada a la hora de inicio de la atención.

| Inicio | Urgencias en fila | Generales en fila | A quién llamo | Llegada | Espera |
| --- | --- | --- | --- | --- | ---: |
| 08:00 | — | Toby | Toby | 08:00 | 0 min |
| 08:20 | Luna | Max, Simón | Luna | 08:10 | 10 min |
| 08:40 | Kira | Max, Simón, Nala | Kira | 08:25 | 15 min |
| 09:00 | Rocky | Max, Simón, Nala | Rocky | 09:00 | 0 min |
| 09:20 | — | Max, Simón, Nala | Max | 08:05 | 75 min |
| 09:40 | — | Simón, Nala | Simón | 08:20 | 80 min |
| 10:00 | — | Nala | Nala | 08:40 | 80 min |

A las 09:00, justo cuando terminó la atención de Kira, llegó Rocky. Aunque Max estaba esperando desde las 08:05, llamé primero a Rocky porque era una urgencia. A las 09:20 ya pude llamar a Max. Esperó 1 hora y 15 minutos, es decir, 75 minutos.

Terminé de atender a Nala a las 10:20 y las dos filas quedaron vacías.

### Punto 6. Comparación del cálculo manual con la simulación

Ejecuté `node src/simulacion.js` y comparé el reporte con la tabla del punto 2. Las siete mascotas salieron en el mismo orden y coincidieron las horas de llegada, las horas de atención y los minutos de espera.

Revisé el turno de Rocky. Llegó a las 09:00, justo cuando se liberó el consultorio. El programa registró su llegada antes de llamar al siguiente, así que Rocky entró de inmediato y Max pasó a las 09:20. Eso coincide con lo que calculé a mano.

Para comprobar los promedios, sumé las esperas de cada fila y dividí el resultado entre la cantidad de mascotas atendidas en esa fila. También conté a Toby y a Rocky, aunque esperaron 0 minutos.

| Fila | Cálculo manual | Promedio del programa |
| --- | --- | ---: |
| Urgencias | (10 + 15 + 0) / 3 ≈ 8,33 min | 8,33 min |
| Generales | (0 + 75 + 80 + 80) / 4 = 58,75 min | 58,75 min |

Los dos promedios coincidieron al redondearlos a dos decimales.
gi
## MiniReto 7 — Deshacer y rehacer

### Punto 1. ¿Por qué usé nodos para la pila?

Reutilicé `Nodo.js`. Cuando apilo una acción, la pongo en el tope y la conecto con la anterior. Cuando desapilo, el siguiente nodo pasa a ser el tope. Si apilo A y después B, sale B primero. A esto se le llama LIFO.

Los cinco métodos son O(1). Para `apilar()` y `desapilar()` cambio las referencias del tope. Para `verTope()` y `estaVacia()` consulto ese mismo nodo. Con `tamanio()` leo el contador. Si la pila está vacía, consultar o retirar el tope devuelve `null`.

### Puntos 2 y 3. ¿Cómo guardo los cambios?

En `Editor.js` uso el registro clínico y dos pilas. Al agregar o eliminar una atención guardo el tipo de acción, la mascota, la atención y su posición. Por ejemplo, al eliminar A del historial de Lola guardo la posición 0. Así, cuando deshago la eliminación, A vuelve a quedar antes de B.

Al deshacer, saco la última acción, hago lo contrario y la paso a la pila de rehacer. Al rehacer, repito esa acción y la devuelvo a la pila de deshacer. Mover una acción entre pilas es O(1). Buscar su lugar en la lista puede tomar O(n).

### Punto 4. ¿Cuándo vacío la pila de rehacer?

Cuando agrego o elimino una atención nueva, vacío la pila de rehacer. Si intento eliminar una atención que no existe, el historial sigue igual y conservo las acciones que puedo rehacer.

### Punto 5. Historial de Lola y estado de las dos pilas

Usé A para vacunación, B para control de peso y C para limpieza dental. En las dos pilas escribí primero el tope. El signo + significa agregar, el signo − significa eliminar y el guion largo indica una pila vacía.

| Paso | Historial | Deshacer | Rehacer |
| --- | --- | --- | --- |
| 1. Agregar A | A | +A | — |
| 2. Agregar B | A, B | +B, +A | — |
| 3. Eliminar A | B | −A, +B, +A | — |
| 4. Deshacer | A, B | +B, +A | −A |
| 5. Deshacer | A | +A | +B, −A |
| 6. Rehacer | A, B | +B, +A | −A |
| 7. Agregar C | A, B, C | +C, +B, +A | — |
| 8. Rehacer | A, B, C | +C, +B, +A | — |

### Punto 6. Resultado de las pruebas

Ejecuté `node pruebas/pila.js` y comprobé que B salió antes que A. Después ejecuté `node pruebas/editor.js` y comparé el historial y las dos pilas con lo esperado en cada paso.

En el paso 6 todavía podía volver a eliminar A. Al agregar C en el paso 7, esa opción se borró. Por eso el último `rehacer()` devolvió `null` y Lola conservó sus tres atenciones en orden.

## MiniReto 8 — Patitas v0.2, la recepción completa

### Puntos 1 y 2. Registro y corrección de una atención

Guardo la atención cuando termina la consulta. Para probar el editor usé la segunda atención de la mañana. A las 08:40 terminó la consulta de Luna y elegí por error el historial de Toby.

| Paso | Historial de Toby | Historial de Luna |
| --- | --- | --- |
| Antes del error | Control de vacunas | Sin atenciones |
| Registro la consulta de Luna en Toby | Control de vacunas, intoxicación | Sin atenciones |
| Comparo los nombres y llamo a `deshacer()` | Control de vacunas | Sin atenciones |
| Agrego la consulta a Luna | Control de vacunas | Intoxicación |

Pude corregirlo porque la consulta equivocada era la última acción de la pila. Al guardar la atención correcta se vació la pila de rehacer.

### Puntos 3 y 4. Cierre de la mañana

Con `node src/simulacion.js` comprobé que el orden y las esperas coinciden con la tabla del MiniReto 6. Cada una de las siete mascotas quedó con una atención. El promedio fue de 8,33 minutos para urgencias y 58,75 minutos para consultas generales.

Después de atender a Nala a las 10:20, llamé otra vez. Las dos colas estaban vacías, así que `llamarSiguiente()` mostró el aviso y devolvió `null`. También probé la sala vacía antes de registrar la primera llegada en `pruebas/recepcion.js`.

### Punto 5. Estructuras del motor

| Estructura | Principio | Uso en Patitas | Complejidad de las operaciones principales |
| --- | --- | --- | --- |
| Nodo | Enlace secuencial | Guardo un dato y la referencia al siguiente nodo. | Crear, consultar o cambiar el enlace O(1). |
| Lista enlazada | Secuencial | Guardo las atenciones de una mascota en orden. | Agregar al inicio o al final y consultar el tamaño O(1). Recorrer, buscar, insertar o eliminar por condición O(n) en el peor caso. |
| Objeto de historiales | Acceso por clave | Busco la lista por el nombre de la mascota. | Consultar o asignar una clave O(1) en promedio. |
| Cola | FIFO | Atiendo primero a quien llegó primero dentro de cada fila. | Encolar, desencolar, ver el frente, consultar el tamaño y comprobar si está vacía O(1). |
| Recepción con dos colas | Prioridad y FIFO | Antes de llamar a una consulta general reviso si hay urgencias. | Registrar una llegada y llamar al siguiente O(1). |
| Pila | LIFO | Guardo la acción más reciente en el tope. | Apilar, desapilar, ver el tope, consultar el tamaño y comprobar si está vacía O(1). |
| Editor con dos pilas | LIFO y acceso secuencial al historial | Deshago y rehago acciones conservando la posición de la atención. | Agregar O(1) en promedio. Eliminar, deshacer o rehacer O(n) en el peor caso por el recorrido de la lista. |
| Arreglo de turnos y arreglo del reporte | Secuencial | Leo las llegadas en orden y guardo las consultas terminadas. | Acceder por índice O(1), agregar con `push()` O(1) amortizado y recorrer O(n). |

Uso n para representar la cantidad de elementos de la lista o del arreglo que estoy recorriendo. FIFO significa que sale primero el que entró primero. LIFO significa que sale primero el último que entró.

### Punto 6. Documentación

Actualicé el README a v0.2 con el comando de la simulación, la corrección del registro equivocado y las pruebas de las cuatro clases.

## MiniReto 9 — El catálogo de servicios anidado

### Punto 2. ¿Cómo voy a recorrer el catálogo?

Cada categoría tiene sus propios servicios y puede tener otras categorías dentro. Por eso puedo usar la misma función para recorrer Patitas, Consultas o Especializada.

En las tres funciones el caso base está en el arreglo de subcategorías. Si está vacío, el ciclo `for...of` termina sin hacer otra llamada. Una categoría puede tener servicios aunque no tenga subcategorías, como pasa con Vacunas.

#### 1. contarServicios(categoria)

- **Caso base.** Si la categoría no tiene subcategorías, devuelvo la cantidad de servicios que tiene directamente. En Vacunas cuento Rabia y Triple felina, así que devuelvo 2.
- **Reducción.** Llamo a `contarServicios` para cada subcategoría. Por ejemplo, dentro de Consultas vuelvo a contar los servicios de Especializada.
- **Combinación.** Sumo los servicios propios y los que devuelve cada llamada. Consultas tiene 2 propios y Especializada tiene 2. En total son 4.

En Patitas espero contar 4 de Consultas, 3 de Cirugías y 2 de Vacunas. El resultado debe ser 9.

#### 2. listarCatalogo(categoria, nivel)

- **Caso base.** Si la categoría no tiene subcategorías, muestro su nombre, sus servicios y sus precios. Ahí termina esa llamada.
- **Reducción.** Por cada subcategoría llamo otra vez a `listarCatalogo` con `nivel + 1`. Empiezo con Patitas en el nivel 0 de sangría y uso `"  ".repeat(nivel)` para poner dos espacios por nivel.
- **Combinación.** Primero imprimo el nombre de la categoría y debajo sus servicios con una sangría más. Después imprimo cada subcategoría con todo lo que contiene. El resultado se va formando en la consola.

Así va a quedar la parte de consultas

```text
Patitas
  Consultas
    Consulta general - $60000
    Consulta a domicilio - $90000
    Especializada
      Dermatología - $110000
      Cardiología - $130000
```

#### 3. profundidad(categoria)

- **Caso base.** Si la categoría no tiene subcategorías, devuelvo 1 porque la categoría actual cuenta como un nivel.
- **Reducción.** Llamo a `profundidad` para cada subcategoría y guardo el mayor resultado. Empiezo con el máximo en 0.
- **Combinación.** Al mayor resultado le sumo 1 por la categoría actual. En Patitas, Consultas y Cirugías tienen 2 niveles cada una y Vacunas tiene 1. El mayor es 2, así que devuelvo 2 + 1 = 3.

Para contar los niveles sigo el camino más largo de categorías, por ejemplo Patitas - Consultas - Especializada. Dermatología es un servicio, así que no agrega otro nivel. Patitas se imprime con cero espacios al inicio y cuenta como el primer nivel de profundidad.

### Puntos 3 al 6. Pruebas del catálogo

Ejecuté `node pruebas/catalogo.js`. Primero conté 4 servicios en Consultas, 3 en Cirugías y 2 en Vacunas. Después agregué Oftalmología dentro de Especializada con un servicio de ejemplo de $120.000 y volví a llamar a las tres funciones.

| Función | Catálogo original | Con Oftalmología |
| --- | --- | --- |
| `contarServicios()` | 9 servicios | 10 servicios |
| `listarCatalogo()` | Especializada muestra Dermatología y Cardiología | Debajo de Especializada también aparece Oftalmología con su consulta y su precio |
| `profundidad()` | 3 niveles | 4 niveles |

La prueba agrega la subcategoría con `push()` en memoria. Cada vez que ejecuto el archivo empiezo con los 9 servicios originales.

### Punto 7. Pila de llamadas de Cirugías

Llamé a `contarServicios(cirugias)`. Cirugías tiene el arreglo de servicios vacío, pero tiene dos subcategorías. Por eso empiezo con 0 y sigo contando.

En la tabla leo la pila de izquierda a derecha. La última categoría es la que se está ejecutando. Cada llamada tiene su propia variable `total`.

| Paso | Pila de llamadas | ¿Qué pasa? |
| --- | --- | --- |
| 1 | Cirugías | Empiezo con 0 servicios propios. |
| 2 | Cirugías → Esterilización | Dejo Cirugías en espera. Cuento Gata y Perra. |
| 3 | Cirugías | Esterilización devuelve 2 y sale de la pila. Sumo 0 + 2 = 2. |
| 4 | Cirugías → Limpieza dental | Cirugías conserva su total de 2. En Limpieza dental cuento el servicio Con anestesia. |
| 5 | Cirugías | Limpieza dental devuelve 1 y sale de la pila. Sumo 2 + 1 = 3. |
| 6 | Vacía | Cirugías devuelve 3 y termina la llamada inicial. |

En Esterilización y Limpieza dental el arreglo de subcategorías está vacío. El ciclo termina y cada llamada devuelve su cantidad de servicios. El resultado de la traza coincide con los 3 servicios que obtuve en la prueba 2.

## MiniReto 10 — Buscar en profundidad, rutas y paquetes

### Punto 1. ¿Cómo busco un servicio?

En `buscarServicio()` primero reviso los servicios de la categoría actual. Si encuentro el nombre, devuelvo el servicio completo. Si no aparece, hago la misma búsqueda en cada subcategoría. Cuando una llamada devuelve un servicio, lo devuelvo de inmediato y dejo de buscar. Si termino de revisar todas las ramas, devuelvo `null`.

Al buscar Gata empiezo en Patitas. Consultas y Especializada terminan sin encontrarla. Sigo por Cirugías y entro en Esterilización. Allí encuentro Gata por $280.000. La respuesta regresa a Cirugías y luego a Patitas. Ya no necesito revisar Limpieza dental ni Vacunas.

### Punto 2. ¿Cómo armo la ruta?

En `rutaDeServicio()` hago la misma búsqueda. Cuando encuentro el servicio, armo un arreglo con la categoría y el nombre del servicio. Al regresar de cada llamada uso `unshift()` para agregar el nombre de la categoría al inicio del arreglo.

| Llamada que termina | Ruta que devuelve |
| --- | --- |
| Esterilización | Esterilización → Gata |
| Cirugías | Cirugías → Esterilización → Gata |
| Patitas | Patitas → Cirugías → Esterilización → Gata |

Si busco Peluquería, termino de recorrer el catálogo y recibo `null`. Así evito armar una ruta para un servicio que no existe.

### Punto 3. ¿Cómo calculo el precio de un paquete?

En `sumarPrecios()` sumo los precios propios y llamo a la misma función para cada subcategoría. Cuando llego a una categoría sin subcategorías, devuelvo la suma de sus servicios. Si está vacía, devuelvo 0.

Al entrar en Cirugías empiezo con $0. Esterilización devuelve $630.000 y Limpieza dental devuelve $150.000. Cirugías suma los dos resultados y devuelve $780.000. En `precioPaquete()` resto el 10 % una sola vez.

### Punto 4. ¿Cómo filtro los precios?

En `serviciosEnRango()` guardo los servicios que cuestan entre el mínimo y el máximo, incluyendo los dos límites. Repito el proceso en cada subcategoría y agrego sus resultados al arreglo. Si una categoría no tiene subcategorías, devuelve solo sus coincidencias. Si no hay coincidencias, devuelve un arreglo vacío.

Por ejemplo, al buscar entre $80.000 y $150.000 en Cirugías, Esterilización devuelve un arreglo vacío. Limpieza dental devuelve Con anestesia porque cuesta justo $150.000. Cirugías devuelve ese servicio y Patitas lo reúne con los tres de Consultas y uno de Vacunas.

### Punto 5. Pruebas manuales

Ejecuté `node pruebas/busquedas.js` con los nueve servicios originales.

| Prueba | Resultado |
| --- | --- |
| Consulta general | $60.000, en Patitas → Consultas → Consulta general |
| Gata | $280.000, en Patitas → Cirugías → Esterilización → Gata |
| Peluquería | La búsqueda y la ruta devuelven `null` |
| Paquetes | Consultas $351.000, Esterilización $567.000 y Cirugías $702.000 |
| Entre $80.000 y $150.000 | Consulta a domicilio, Dermatología, Cardiología, Con anestesia y Triple felina |
| Entre $1 y $1.000 | Arreglo vacío |
| Categoría vacía | Servicio y ruta en `null`, paquete en $0 y rango vacío |

### Punto 6. ¿Qué pasa si descuento el 10 % en cada llamada?

Si aplicara el descuento en cada subcategoría y después en Cirugías, haría estas cuentas.

| Categoría | Cálculo con el descuento repetido | Resultado |
| --- | --- | ---: |
| Esterilización | ($280.000 + $350.000) × 0,90 | $567.000 |
| Limpieza dental | $150.000 × 0,90 | $135.000 |
| Cirugías | ($567.000 + $135.000) × 0,90 | $631.800 |

Al llegar a Cirugías ya tendría los $702.000 con descuento. Si volviera a descontar el 10 %, cobraría $70.200 de menos. Por eso separé la suma del descuento. La cuenta correcta es $780.000 − $78.000 = **$702.000**.

## MiniReto 11 — El historial de forma recursiva

### Punto 1. ¿Cómo recorro la lista?

Empiezo en `this.cabeza`. En cada llamada le paso a la función auxiliar el nodo siguiente. Si la lista está vacía, desde el principio recibo `null`.

| Método | Caso base | Cómo avanzo y qué devuelvo |
| --- | --- | --- |
| `tamanioRecursivo()` | En `null` devuelvo 0. | Cuento el resto de la lista y le sumo 1 por el nodo actual. |
| `costoTotalRecursivo()` | En `null` devuelvo 0. | Sumo el costo actual al total que devuelve la llamada siguiente. |
| `buscarRecursivo(condicion)` | En `null` devuelvo `null`. | Si la atención cumple la condición, la devuelvo ahí mismo. Si no, devuelvo lo que encuentre desde el siguiente nodo. |
| `imprimirAlReves()` | En `null` termino sin imprimir. | Primero visito el siguiente nodo y al regresar imprimo la atención actual. |

### Punto 2. ¿Por qué puedo imprimir al revés?

Probé con Lola. Cada llamada queda esperando en la pila de JavaScript hasta que termina la siguiente. Al regresar, cada llamada todavía tiene la referencia a su nodo y puede imprimirlo.

| Paso | Llamadas pendientes, desde la primera hasta el tope | Qué se imprime |
| --- | --- | --- |
| 1 | 02/02 | Nada |
| 2 | 02/02 → 15/03 | Nada |
| 3 | 02/02 → 15/03 → 20/05 | Nada |
| 4 | 02/02 → 15/03 → 20/05 → null | Termina el caso base |
| 5 | 02/02 → 15/03 → 20/05 | Limpieza dental del 20/05 |
| 6 | 02/02 → 15/03 | Control de peso del 15/03 |
| 7 | 02/02 | Vacunación anual del 02/02 |

El método usa la pila de llamadas del propio JavaScript. Los enlaces de la lista quedan iguales. Como registré las atenciones en orden de fecha, la última que agregué es la más reciente.

### Punto 3. Comparación con los historiales

Ejecuté `node pruebas/historialRecursivo.js`. Para comparar conté y sumé con `recorrer()`, busqué con `buscar()` y recorrí de atrás hacia adelante el arreglo que devuelve `aArreglo()`. Ese arreglo solo se usa en la comparación iterativa.

| Historial | Cantidad | Costo total | Primera vacunación anual | Fechas en orden inverso |
| --- | ---: | ---: | --- | --- |
| Lola | 3 | $275.000 | 02/02 | 20/05, 15/03, 02/02 |
| Toby | 3 | $265.000 | 05/04 | 05/04, 12/01, 10/01 |
| Mía | 2 | $280.000 | null | 25/02, 18/02 |
| Lista vacía | 0 | $0 | null | Ninguna |

Las dos versiones dieron los mismos resultados. En Lola la búsqueda terminó en el primer nodo, en Toby llegó al último y en Mía llegó a `null`. El control de Mía costó $0 y también contó como atención.

### Punto 4. ¿Qué pasó con 100.000 atenciones?

Generé 100.000 atenciones y ejecuté la prueba con Node.js v24.21.0. Obtuve este resultado.

```text
Cantidad guardada: 100000
RangeError: Maximum call stack size exceeded
Cantidad con ciclo: 100000
```

Al contar con recursión, cada llamada espera el resultado de la siguiente para sumarle 1. La pila se llenó antes de llegar a `null`. La memoria adicional crece con la cantidad de nodos, por eso es O(n). El límite exacto depende del entorno.

Usé `try` para intentar el conteo y `catch` para mostrar el error de la pila y continuar con la prueba iterativa. Con el ciclo pude terminar porque avanzo de un nodo a otro sin dejar llamadas pendientes.

### Punto 5. Tiempo y memoria

Tomé n como la cantidad de atenciones. Comparé el peor caso y conté la memoria adicional, sin incluir la lista original.

| Operación | Tiempo iterativo | Memoria iterativa | Tiempo recursivo | Memoria recursiva |
| --- | --- | --- | --- | --- |
| Contar recorriendo los nodos | O(n) | O(1) | O(n) | O(n) |
| Sumar costos | O(n) | O(1) | O(n) | O(n) |
| Buscar una atención | O(n) | O(1) | O(n) | O(n) |
| Imprimir al revés | O(n) | O(n) por el arreglo | O(n) | O(n) por las llamadas |

Si encuentro la atención en el primer nodo, las dos búsquedas tardan O(1). Para consultar el tamaño también tengo `obtenerTamanio()`, que lee el contador en O(1) de tiempo y memoria.

### Punto 6. ¿Qué usaría en el motor?

- **Cantidad.** Mantengo `obtenerTamanio()` porque ya actualizo el contador cuando agrego o elimino un nodo.
- **Costo total.** Mantengo `recorrer()` con un acumulador porque solo necesito guardar la suma mientras avanzo.
- **Búsqueda.** Mantengo `buscar()` porque se detiene en la primera coincidencia y puede recorrer historiales largos sin llenar la pila.
- **Orden inverso.** Para historiales grandes prefiero `aArreglo()` con un ciclo desde el final. Usa memoria adicional, pero evita el límite de llamadas. Para practicar con los historiales cortos dejé `imprimirAlReves()` con recursión.

## MiniReto 12 — Patitas v1.0

### ¿Qué construí durante la semana?

| MiniReto | Qué hice | Qué elegí y por qué |
| --- | --- | --- |
| 1. La consulta cero | Conecté tres atenciones de Lola y sumé sus costos. | Usé nodos para pasar de una atención a la siguiente. |
| 2. Lista enlazada | Agregué atenciones al inicio y al final. | Guardé la cabeza y la cola para llegar directamente a los extremos. |
| 3. Corregir el historial | Busqué, inserté y eliminé atenciones. | Guardé el nodo anterior al eliminar para volver a conectar la lista. |
| 4. Patitas v0.1 | Separé los historiales de Lola, Toby y Mía. | Usé el nombre como clave para encontrar la lista de cada mascota. |
| 5. Sala de espera | Registré turnos por orden de llegada. | Con una cola puedo retirar el primero sin desplazar los demás. |
| 6. Urgencias primero | Simulé un consultorio con atenciones de 20 minutos. | Separé urgencias y generales en dos colas para respetar el turno dentro de cada fila. |
| 7. Deshacer y rehacer | Recuperé registros en su posición original. | Con dos pilas puedo mover la última acción de una a otra. |
| 8. Patitas v0.2 | Conecté la recepción con el editor y los historiales. | Usé el editor para corregir la consulta de Luna sin perder la de Toby. |
| 9. Catálogo | Conté y listé servicios y calculé la profundidad. | Cada categoría tiene la misma forma que sus subcategorías, así que usé recursión. |
| 10. Rutas y paquetes | Busqué servicios, armé rutas y filtré precios. | Sumé cada rama antes de descontar el 10 % una sola vez. |
| 11. Historial recursivo | Comparé ciclos y llamadas recursivas. | Elegí el contador y los ciclos para historiales grandes porque con 100.000 nodos se llenó la pila. |
| 12. Patitas v1.0 | Reuní el catálogo, la mañana, las correcciones, los historiales y la búsqueda en una demostración. | Separé las estructuras del código de la clínica para compartir las mismas clases entre la demostración y las pruebas. |

### ¿Cómo comprobé la corrección?

En `node demo.js` guardé por error la consulta de Luna en Toby y deshice ese cambio. Luego guardé la consulta en Luna. Para comprobar que podía recuperarla, deshice también el registro correcto. El historial de Luna pasó a tener 0 atenciones. Al rehacerlo volvió a tener 1. Al terminar la mañana revisé que las siete atenciones correspondieran a las siete mascotas.

Con `node pruebas/todo.js` probé casos normales y casos borde. Revisé, entre otros, qué ocurre al sacar un turno de una cola vacía, buscar un servicio inexistente y rehacer después de una acción nueva.
