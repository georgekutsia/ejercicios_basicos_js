
//Buscar la palabra más larga: Completa la función que tomando un array de strings como argumento devuelva el más largo, en caso de que dos strings tenga la misma longitud deberá devolver el primero.
// Puedes usar este array para probar tu función:

const avengers = ['Hulk', 'Thor', 'Iron Man', 'Captain A.', 'Spiderman', 'Captain M.'];
function findLongestWord(list) {
  let longest = "";
  for (let i = 0; i < list.length; i++) {
    if (list[i].length > longest.length) {
      longest = list[i];
    }
  }

  return longest;
}
console.log(findLongestWord(avengers))