// Banco de retos. Cada pregunta tiene una sola respuesta correcta.
const BRAND = {
  title: "CIRCUITO ZERO",
  subtitle: "Salva la arena de desafíos",
  tagline: "LIGA DE CÓDIGO",
  accent: "#8d81ef",
  dark: "#1f2542",
  intro:
    "La liga está detenida por fallas de código. Completa los niveles y recupera el circuito.",
};
const LEVELS = [
  {
    id: 1,
    name: "Clasificación",
    questions: [
      {
        id: "D-N1-P1",
        text: "¿Qué componente crea un contenedor visual?",
        options: ["View", "span", "div", "section"],
        correct: 0,
      },
      {
        id: "D-N1-P2",
        text: "¿Qué propiedad controla estilo visual?",
        options: ["style", "src", "className web", "href"],
        correct: 0,
      },
      {
        id: "D-N1-P3",
        text: "¿Qué hace una función pura?",
        options: [
          "Siempre cambia la pantalla",
          "Devuelve resultado sin mutar entradas",
          "Siempre espera internet",
          "Solo usa imágenes",
        ],
        correct: 1,
      },
      {
        id: "D-N1-P4",
        text: "¿Cómo se actualiza un estado de forma segura?",
        options: [
          "state.score++",
          "setState(prev => ...)",
          "Array.push sobre state",
          "Editar directamente el objeto",
        ],
        correct: 1,
      },
    ],
  },
  {
    id: 2,
    name: "Semifinal",
    questions: [
      {
        id: "D-N2-P1",
        text: "¿Qué evita volver a contar la misma respuesta?",
        options: [
          "Controlar la transición y el evento",
          "Cambiar el texto",
          "Usar más colores",
          "Desactivar el WiFi",
        ],
        correct: 0,
      },
      {
        id: "D-N2-P2",
        text: "¿Qué verifica un test de regresión?",
        options: [
          "Que otra función no se haya dañado",
          "El tamaño de íconos",
          "La marca del computador",
          "La hora del salón",
        ],
        correct: 0,
      },
      {
        id: "D-N2-P3",
        text: "¿Qué operador calcula residuo?",
        options: ["%", "/", "===", "&&"],
        correct: 0,
      },
      {
        id: "D-N2-P4",
        text: "¿Qué indica que el puntaje es derivado?",
        options: [
          "Se calcula desde datos existentes",
          "Siempre es cero",
          "No puede cambiar",
          "Es una imagen",
        ],
        correct: 0,
      },
    ],
  },
  {
    id: 3,
    name: "Final",
    questions: [
      {
        id: "D-N3-P1",
        text: "¿Qué puede detener un juego?",
        options: [
          "Una condición de derrota",
          "Un encabezado",
          "Un color",
          "Un placeholder",
        ],
        correct: 0,
      },
      {
        id: "D-N3-P2",
        text: "¿Qué permite un arreglo de historial?",
        options: [
          "Registrar eventos ocurridos",
          "Acelerar el WiFi",
          "Ocultar botones",
          "Cambiar la versión de Expo",
        ],
        correct: 0,
      },
      {
        id: "D-N3-P3",
        text: "¿Qué significa depurar?",
        options: [
          "Encontrar y corregir defectos",
          "Crear un logo",
          "Escribir texto únicamente",
          "Apagar la computadora",
        ],
        correct: 0,
      },
      {
        id: "D-N3-P4",
        text: "¿Qué debe justificar el estudiante en la sustentación?",
        options: [
          "Las decisiones del código",
          "Solo el nombre del proyecto",
          "Solo el diseño gráfico",
          "Solo la calificación",
        ],
        correct: 0,
      },
    ],
  },
];
module.exports = { BRAND, LEVELS };
