// Функція для суми двох чисел
export function sum(a, b) {
  return a + b
}

// Функція для ділення двох чисел
export function divide(a, b) {
  if (b === 0) {
    throw new Error("Ділення на нуль неможливе")
  }
  return a / b
}


// Імітація асинхронного запиту
export function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({name: "Lisa", age:19})
    }, 500)
  })
}