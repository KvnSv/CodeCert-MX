// Banco de 16 preguntas serias para la certificación JavaScript
// Cada pregunta tiene: id, texto, opciones y la posición del índice correcto (0-based)
export const BANK_JS = [
  {
    id: 1,
    text: "¿Cuál de los siguientes NO es un tipo de dato primitivo en JavaScript?",
    options: ["String", "Boolean", "Object", "Number"],
    correct: 2
  },
  {
    id: 2,
    text: "¿Qué operador se usa para comparar tanto el valor como el tipo en JavaScript?",
    options: ["==", "===", "!=", "="],
    correct: 1
  },
  {
    id: 3,
    text: "¿Qué palabra clave se utiliza para declarar una constante?",
    options: ["var", "let", "const", "constant"],
    correct: 2
  },
  {
    id: 4,
    text: "¿Cuál es el resultado de typeof null en JavaScript?",
    options: ["'object'", "'null'", "'undefined'", "'number'"],
    correct: 0
  },
  {
    id: 5,
    text: "¿Qué método convierte un arreglo en una cadena separada por comas?",
    options: ["join()", "concat()", "split()", "toString()"],
    correct: 0
  },
  {
    id: 6,
    text: "¿Qué palabra clave detiene la ejecución de un bucle?",
    options: ["exit", "stop", "break", "halt"],
    correct: 2
  },
  {
    id: 7,
    text: "¿Cuál es la forma correcta de escribir un comentario de una sola línea en JavaScript?",
    options: ["<!-- comentario -->", "/* comentario */", "// comentario", "# comentario"],
    correct: 2
  },
  {
    id: 8,
    text: "¿Qué estructura se usa para manejar errores en JavaScript?",
    options: ["try/catch", "if/else", "switch", "error/handler"],
    correct: 0
  },
  {
    id: 9,
    text: "¿Qué método se usa para agregar un nuevo elemento al final de un arreglo?",
    options: ["push()", "pop()", "shift()", "concat()"],
    correct: 0
  },
  {
    id: 10,
    text: "¿Qué función convierte una cadena JSON en un objeto JavaScript?",
    options: ["JSON.parse()", "JSON.stringify()", "parse.JSON()", "stringToObject()"],
    correct: 0
  },
  {
    id: 11,
    text: "¿Cuál es el valor booleano de la expresión: Boolean('')?",
    options: ["true", "false", "null", "undefined"],
    correct: 1
  },
  {
    id: 12,
    text: "¿Qué palabra clave se utiliza para declarar una variable de alcance de bloque?",
    options: ["var", "let", "const", "static"],
    correct: 1
  },
  {
    id: 13,
    text: "¿Qué método elimina el último elemento de un arreglo?",
    options: ["push()", "shift()", "pop()", "slice()"],
    correct: 2
  },
  {
    id: 14,
    text: "¿Cuál es el valor devuelto por una función que no tiene la instrucción return?",
    options: ["null", "0", "undefined", "false"],
    correct: 2
  },
  {
    id: 15,
    text: "¿Qué operador lógico devuelve true si al menos una de las condiciones es verdadera?",
    options: ["&&", "||", "!", "=="],
    correct: 1
  },
  {
    id: 16,
    text: "¿Qué método se usa para recorrer todos los elementos de un arreglo?",
    options: ["forEach()", "map()", "filter()", "reduce()"],
    correct: 0
  }
];
