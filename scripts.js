const mensajes = {
  "Feliz": ["Sigue sonriendo, el mundo necesita más alegría como la tuya.", "Tu energía positiva ilumina a quienes te rodean.", "Hoy es un buen día para compartir tu felicidad."],
  "Triste": ["Está bien no estar bien. Permítete sentir y luego sigue adelante.", "Después de la tormenta, siempre llega la calma.", "Tómate tu tiempo, mañana será un nuevo comienzo."],
  "Estresado": ["Respira profundo. No tienes que hacerlo todo hoy.", "Un descanso también es productividad.", "Confía en ti, lo estás haciendo bien."],
  "Tranquilo": ["Disfruta este momento de paz, lo mereces.", "La serenidad es la fuerza del alma.", "Tu calma inspira a otros."],
  "Motivado": ["Ve por ello, los grandes logros comienzan con un paso.", "No hay límites cuando crees en ti mismo.", "Hoy es un excelente día para avanzar hacia tus metas."]
};

const frasesDelDia = [
  "Haz hoy algo que tu futuro agradecerá.",
  "Cada pequeño paso cuenta.",
  "Tu bienestar importa más de lo que crees.",
  "Eres más fuerte de lo que piensas.",
  "No te rindas, el esfuerzo vale la pena."
];

document.addEventListener("DOMContentLoaded", () => {
  const frase = frasesDelDia[Math.floor(Math.random() * frasesDelDia.length)];
  document.getElementById("fraseDia").textContent = "💡 " + frase;
  mostrarHistorial();
  actualizarGrafica();
});


function registrarAnimo(animo, emoji) {
  const mensajeAleatorio = mensajes[animo][Math.floor(Math.random() * mensajes[animo].length)];
  document.getElementById("mensaje").textContent = `${emoji} ${mensajeAleatorio}`;
  guardarRegistro(animo, emoji);
}


function registrarPersonalizado() {
  const animo = document.getElementById("customMood").value.trim();
  const emoji = document.getElementById("customEmoji").value.trim() || "🧩";

  if (animo === "") {
    alert("Por favor escribe una emoción.");
    return;
  }

  const mensaje = `Has añadido una emoción personalizada: ${animo}. ¡Gracias por expresarte!`;
  document.getElementById("mensaje").textContent = `${emoji} ${mensaje}`;
  guardarRegistro(animo, emoji);
  document.getElementById("customMood").value = "";
  document.getElementById("customEmoji").value = "";
}


function guardarRegistro(animo, emoji) {
  const nota = document.getElementById("notaInput").value.trim();
  const fecha = new Date();
  const registro = {
    id: Date.now(),
    fecha: fecha.toLocaleDateString(),
    hora: fecha.toLocaleTimeString(),
    animo,
    emoji,
    nota
  };

  let historial = JSON.parse(localStorage.getItem("historial")) || [];
  historial.push(registro);
  localStorage.setItem("historial", JSON.stringify(historial));

  document.getElementById("notaInput").value = "";
  mostrarHistorial();
  actualizarGrafica();
}


function mostrarHistorial() {
  const lista = document.getElementById("historial");
  lista.innerHTML = "";
  const historial = JSON.parse(localStorage.getItem("historial")) || [];

  historial.slice().reverse().forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div><b>${item.emoji} ${item.animo}</b> — ${item.fecha} ${item.hora}</div>
      ${item.nota ? `<div class="nota">💭 ${item.nota}</div>` : ""}
      <div class="acciones"><button onclick="borrarRegistro(${item.id})">❌ Borrar</button></div>
    `;
    lista.appendChild(li);
  });
}


function borrarRegistro(id) {
  let historial = JSON.parse(localStorage.getItem("historial")) || [];
  historial = historial.filter(item => item.id !== id);
  localStorage.setItem("historial", JSON.stringify(historial));
  mostrarHistorial();
  actualizarGrafica();
}


function cambiarColor() {
  const color = document.getElementById("colorPicker").value;
  document.documentElement.style.setProperty("--main-color", color);
  localStorage.setItem("colorTema", color);
}

const colorGuardado = localStorage.getItem("colorTema");
if (colorGuardado) {
  document.documentElement.style.setProperty("--main-color", colorGuardado);
}


function borrarDatos() {
  if (confirm("¿Seguro que deseas borrar todo tu historial emocional?")) {
    localStorage.removeItem("historial");
    mostrarHistorial();
    actualizarGrafica();
  }
}


let grafica;
function actualizarGrafica() {
  const historial = JSON.parse(localStorage.getItem("historial")) || [];
  const conteo = {};
  historial.forEach(item => { conteo[item.animo] = (conteo[item.animo] || 0) + 1; });
  const total = historial.length || 1;

  const etiquetas = Object.keys(conteo);
  const valores = Object.values(conteo);

  const ctx = document.getElementById("grafica").getContext("2d");
  if (grafica) grafica.destroy();

  grafica = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: etiquetas,
      datasets: [{
        data: valores,
        backgroundColor: ["#4caf50","#2196f3","#ff5722","#9c27b0","#ffeb3b","#ff9800","#8bc34a","#00bcd4","#f06292"],
        borderColor: "#fff",
        borderWidth: 2
      }]
    },
    options: {
      plugins: {
        legend: { position: "bottom", labels: { font: { size: 14 }, color: "#333" } },
        title: { display: true, text: "📊 Distribución emocional total", font: { size: 18, weight: "bold" } },
        datalabels: {
          color: "#fff",
          font: { weight: "bold", size: 14 },
          formatter: (value, context) => {
            const porcentaje = ((value / total) * 100).toFixed(1);
            const nombre = context.chart.data.labels[context.dataIndex];
            return `${nombre}\n${porcentaje}%`;
          }
        }
      },
      layout: { padding: 20 },
      responsive: true,
      maintainAspectRatio: false
    },
    plugins: [ChartDataLabels]
  });
}
