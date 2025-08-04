// 1.  Luke Skywalker cumple años: Modifica el siguiente código JavaScModifica para actualizar la edad de Luke Skywalker a 25 años.

const jedi = {nombre: "Luke Skywalker", edad: 19};

jedi.edad = 25

console.log(jedi)


// 2. Presentación al estilo Leia Organa:  Crea tres variables con la siguiente información:
// Muestra un mensaje por consola que siga la siguiente estructura: "Soy Leia Organa, tengo 20 años y soy una princesa de Alderaan."

const nombre = "Leia"

const apellido = "Organa"

const edad = 20;

console.log(`Soy ${nombre} ${apellido}, tengo ${edad} y soy una princesa de Alderaan`)


//3. Calculando el coste total de sables de luz: Obtén el precio total de dos sables de luz: "Shoto de Yoda" y "sable de Darth Vader".

const sable1 = {nombre: "Shoto de Yoda", precio: 1500};
const sable2 = {nombre: "Sable de Darth Vader", precio: 2000};

console.log(`El precio total es ${sable1.precio + sable2.precio}`)




// 4. Actualizando el precio final de las naves: Modifica el valor de la variable global precioBaseGlobal a 25.000 créditos.
// Actualiza el precio final (precioFinal) de dos naves ("Ala-X" y "Halcón Milenario") sumando el valor de precioBaseGlobal a su precio base (precioBase).

let precioBaseGlobal = 10000;

// Cambia el precio base en esta linea modificando la variable

const nave1 = {nombre: "Ala-X", precioBase: 50000, precioFinal: 60000};
const nave2 = {nombre: "Halcón Milenario", precioBase: 70000, precioFinal: 80000};

// Tu código para actualizar el precio final de cada nave aquí...
nave1.precioFinal += precioBaseGlobal;
nave2.precioFinal += precioBaseGlobal;
console.log(nave1)
console.log(nave2)