let yigindi = 0;
function uzunlik(str) {
  for (let i in str) {
    yigindi++;
  }
}
uzunlik("salomm");
console.log(yigindi);
