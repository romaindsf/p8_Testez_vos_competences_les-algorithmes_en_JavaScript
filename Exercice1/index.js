//votre code ici

function pairNumbers(min, max) {
  let evenNumbers = "";
  for (let i = min; i <= max; i++) {
    if (i % 2 === 0) {
      evenNumbers += evenNumbers === "" ? i : "," + i;
    }
  }
  return evenNumbers;
}

export default pairNumbers
