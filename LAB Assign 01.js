//LAB TASK 01:
function add(a, b) {
  if (a === undefined || b === undefined) {
    return "Error: Missing argument(s)";
  }
  return a + b;
}

function subtract(a = 0, b = 0) {
  return a - b;
}

function multiply(...numbers) {
  return numbers.reduce((product, num) => product * num, 1);
}

function divide() {
  if (arguments.length < 2) {
    return "Error: Need at least two numbers to divide";
  }
  let result = arguments[0];
  for (let i = 1; i < arguments.length; i++) {
    result /= arguments[i];

    return result;
  }

  console.log("Add:", add(5, 3)); // 8
  console.log("Add with missing:", add(5)); // Error
  console.log("Subtract:", subtract(10, 3)); // 7
  console.log("Subtract default:", subtract(10)); // 10 - 0 = 10
  console.log("Multiply:", multiply(2, 3, 4)); // 24
  console.log("Divide:", divide(100, 5, 2)); // 10

  //LAB TASK 02:
  function SolveThis(obj) {
    let res = {};

    for (let key in obj) {
      let values = obj[key];

      switch (key) {
        case "sum":
          res[key] = values.reduce((a, b) => a + b, 0);
          break;

        case "max":
          res[key] = Math.max(...values);
          break;

        case "min":
          res[key] = Math.min(...values);
          break;

        case "round":
          res[key] = values.map((v) => Math.round(v));
          break;

        case "abs":
          res[key] = values.map((v) => Math.abs(v));
          break;

        case "ceil":
          res[key] = values.map((v) => Math.ceil(v));
          break;

        case "floor":
          res[key] = values.map((v) => Math.floor(v));
          break;

        case "random":
          res[key] = Math.random();
          break;

        default:
          res[key] = "Operation not defined";
      }
    }

    return res;
  }

  console.log(
    SolveThis({
      sum: [3, 2, 4],
      max: [2, 4, 3, 5],
      min: [5, 3, 4, 3],
      round: [3.6, 7.2],
      abs: [-3, -7],
      ceil: [3.2, 4.1],
      floor: [5.9, 2.3],
      random: [],
    })
  );
}
