document.addEventListener("DOMContentLoaded", function () {
    const bancoPreguntas = [
      // Preguntas Participante 1
      { pregunta: "¿Cuál es el río más largo del mundo?", opciones: ["Nilo", "Amazonas", "Misisipi", "Yangtsé"], correcta: 1 },
      { pregunta: "¿Qué elemento químico tiene el símbolo 'O'?", opciones: ["Oro", "Osmo", "Oxígeno", "Plata"], correcta: 2 },
      { pregunta: "¿En qué año llegó el hombre a la Luna?", opciones: ["1965", "1969", "1972", "1959"], correcta: 1 },
      { pregunta: "¿Cuál es el país más grande del mundo por superficie?", opciones: ["China", "Canadá", "Rusia", "EE. UU."], correcta: 2 },
      { pregunta: "¿Cuántos lados tiene un heptágono?", opciones: ["6", "7", "8", "9"], correcta: 1 },
  
      // Preguntas Participante 2
      { pregunta: "¿Cuál es la capital de Italia?", opciones: ["Venecia", "Milán", "Roma", "Nápoles"], correcta: 2 },
      { pregunta: "¿Qué órgano del cuerpo humano bombea sangre?", opciones: ["Pulmón", "Hígado", "Corazón", "Cerebro"], correcta: 2 },
      { pregunta: "¿Cuál es el planeta más grande del sistema solar?", opciones: ["Tierra", "Júpiter", "Saturno", "Marte"], correcta: 1 },
      { pregunta: "¿Qué idioma se habla en Brasil?", opciones: ["Español", "Portugués", "Inglés", "Francés"], correcta: 1 },
      { pregunta: "¿Cuánto es 9 x 9?", opciones: ["72", "81", "99", "64"], correcta: 1 }
    ];
  
    let p1Nombre = "Participante 1";
    let p2Nombre = "Participante 2";
    let p1Puntos = 0;
    let p2Puntos = 0;
    
    let turnoActual = 1;
    let indiceEnTurno = 0;
    let bloqueado = false;
  
    const pantallaRegistro = document.getElementById("pantalla-registro");
    const pantallaQuiz = document.getElementById("pantalla-quiz");
    const pantallaResultado = document.getElementById("pantalla-resultado");
  
    const nombreTurno = document.getElementById("nombre-turno");
    const contadorPregunta = document.getElementById("contador-pregunta");
    const txtPregunta = document.getElementById("pregunta");
    const contenedorOpciones = document.getElementById("opciones");
  
    document.getElementById("btn-iniciar").onclick = function () {
      p1Nombre = document.getElementById("jugador1").value.trim() || "Participante 1";
      p2Nombre = document.getElementById("jugador2").value.trim() || "Participante 2";
  
      p1Puntos = 0;
      p2Puntos = 0;
      turnoActual = 1;
      indiceEnTurno = 0;
  
      pantallaRegistro.classList.add("oculto");
      pantallaQuiz.classList.remove("oculto");
  
      cargarPregunta();
    };
  
    function cargarPregunta() {
      bloqueado = false;
      const indexGlobal = (turnoActual === 1 ? 0 : 5) + indiceEnTurno;
      const q = bancoPreguntas[indexGlobal];
  
      nombreTurno.innerText = turnoActual === 1 ? p1Nombre : p2Nombre;
      contadorPregunta.innerText = `${indiceEnTurno + 1} / 5`;
  
      txtPregunta.innerText = q.pregunta;
      contenedorOpciones.innerHTML = "";
  
      q.opciones.forEach((opcion, index) => {
        const btn = document.createElement("button");
        btn.innerText = opcion;
        btn.className = "btn-opcion";
        btn.onclick = function () {
          if (!bloqueado) seleccionarRespuesta(btn, index, q.correcta);
        };
        contenedorOpciones.appendChild(btn);
      });
    }
  
    function seleccionarRespuesta(boton, seleccion, correcta) {
      bloqueado = true;
  
      if (seleccion === correcta) {
        boton.classList.add("correcta");
        if (turnoActual === 1) p1Puntos++;
        else p2Puntos++;
      } else {
        boton.classList.add("incorrecta");
        const opciones = contenedorOpciones.querySelectorAll(".btn-opcion");
        opciones[correcta].classList.add("correcta");
      }
  
      setTimeout(() => {
        indiceEnTurno++;
  
        if (turnoActual === 1 && indiceEnTurno === 5) {
          turnoActual = 2;
          indiceEnTurno = 0;
        } else if (turnoActual === 2 && indiceEnTurno === 5) {
          mostrarClasificacion();
          return;
        }
  
        cargarPregunta();
      }, 600);
    }
  
    function mostrarClasificacion() {
      pantallaQuiz.classList.add("oculto");
      pantallaResultado.classList.remove("oculto");
  
      let tabla = [
        { nombre: p1Nombre, puntos: p1Puntos },
        { nombre: p2Nombre, puntos: p2Puntos }
      ];
  
      tabla.sort((a, b) => b.puntos - a.puntos);
  
      document.getElementById("nombre-p1").innerText = tabla[0].nombre;
      document.getElementById("puntos-p1").innerText = `${tabla[0].puntos} / 5 pts`;
  
      document.getElementById("nombre-p2").innerText = tabla[1].nombre;
      document.getElementById("puntos-p2").innerText = `${tabla[1].puntos} / 5 pts`;
  
      const textoRes = document.getElementById("resultado-global");
      if (tabla[0].puntos === tabla[1].puntos) {
        textoRes.innerText = "Empate";
      } else {
        textoRes.innerText = `Ganador: ${tabla[0].nombre}`;
      }
    }
  
    document.getElementById("btn-reiniciar").onclick = function () {
      pantallaResultado.classList.add("oculto");
      pantallaRegistro.classList.remove("oculto");
    };
  });