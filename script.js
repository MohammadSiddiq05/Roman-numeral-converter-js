const inputNumber = document.getElementById("number");
const convertBtn = document.getElementById("convert-btn");
const result = document.getElementById("output");

convertBtn.addEventListener("click", () => {
  const input = parseInt(inputNumber.value);

  if (isNaN(input)) {
    result.innerText = "Please enter a valid number";
    return;
  } else if (input < 1) {
    result.innerText = "Please enter a number greater than or equal to 1";
    return;
  } else if (input > 3999) {
    result.innerText = "Please enter a number less than or equal to 3999";
    return;
  }

  result.innerText = convertToRoman(input);
});

const convertToRoman = (num) => {
  const roman = {
    M: 1000,
    CM: 900,
    D: 500,
    CD: 400,
    C: 100,
    XC: 90,
    L: 50,
    XL: 40,
    X: 10,
    IX: 9,
    V: 5,
    IV: 4,
    I: 1,
  };

  let result = "";
  for (let key in roman) {
    while (num >= roman[key]) {
      result += key;
      num -= roman[key];
    }
  }
  return result;
};
