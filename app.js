const notas = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const mapaBemoles = { "Db": "C#", "Eb": "D#", "Gb": "F#", "Ab": "G#", "Bb": "A#" };

const cancionesIniciales = [
  {
    "titulo": "[Rápida] 1. A dios dale gloria",
    "tonoBase": "D",
    "texto": "Intro:\nG                A      ( Em-F#m-Em-D-Bm-A )\nOh oh oh oh oh oh oh oh\n\nB       D              (Em-F#m-Em-D-Bm-A )\nOh oh oh oh oh oh oh oh\n\n Bm                              D\nLos reinos de este mundo se rendirán a ti mi Cristo\n  Bm                          D\ncuan irresistible es tu poder.\n Bm                      D\nEl día se acerca y todo ojo te va a ver\n           Bm           D\nRey de justicia regresarás\n\n        G                      D\nY tu belleza llenará toda la tierra\n         G                       D\nComo las aguas cubren todo el mar\n         G              A      Bm\nY tu belleza hoy transforma mi vida\n\nInstrumental: G           Em     Am      ( Em-F#m-Em-D-Bm-A )\n              B       D              (Em-F#m-Em-D-Bm-A )\n\n         Em           F#m            G\nY a medianoche se escucha un clamor\n               Em      F#m            G\nAhí viene el novio, ahí viene el novio"
  },
  {
    "titulo": "[Rápida] 2. Abrenos los cielos",
    "tonoBase": "G#",
    "texto": "Tono: G#\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 3. Avivamiento",
    "tonoBase": "E",
    "texto": "Tono: E\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 4. Alaba a Dios",
    "tonoBase": "A",
    "texto": "Tono: A\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 5. Celebrare",
    "tonoBase": "B",
    "texto": "Tono: B\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 6. Cristo eres hermoso",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 7. Danzando",
    "tonoBase": "Am",
    "texto": "Tono: Am\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 8. Danzare",
    "tonoBase": "E",
    "texto": "Tono: E\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 9. Está es la razón",
    "tonoBase": "C#",
    "texto": "Tono: C#\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 10. En el nombre de jesus",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 11. Entrelazados",
    "tonoBase": "G",
    "texto": "Tono: G\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 12. Fe",
    "tonoBase": "Em",
    "texto": "Tono: Em\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 13. Gozo",
    "tonoBase": "A",
    "texto": "Tono: A\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 14. Glorioso",
    "tonoBase": "B",
    "texto": "Tono: B\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 15. Glorioso dia",
    "tonoBase": "G",
    "texto": "Tono: G\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 16. Gracia Sublime",
    "tonoBase": "G",
    "texto": "Tono: G\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 17. Hay Jubilo",
    "tonoBase": "G",
    "texto": "Tono: G\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 18. Hay libertad",
    "tonoBase": "F#m",
    "texto": "Tono: F#m\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 19. Libre soy",
    "tonoBase": "Bm",
    "texto": "Tono: Bm\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 20. Los muros caerán",
    "tonoBase": "Cm",
    "texto": "Tono: Cm\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 21. Mi testimonio",
    "tonoBase": "B",
    "texto": "Tono: B\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 22. No puedo callar",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 23. No hay nadie",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 24. Padre de Luz",
    "tonoBase": "E",
    "texto": "Tono: E\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 25. Popurri coritos",
    "tonoBase": "Em",
    "texto": "Tono: Em\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 26. Por siempre cantaré",
    "tonoBase": "E",
    "texto": "Tono: E\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 27. Por siempre te alabaré",
    "tonoBase": "E",
    "texto": "Tono: E\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 28. Santo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 29. Sea la luz",
    "tonoBase": "G",
    "texto": "Tono: G\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 30. Soy perdonado",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 31. Todo lo haces bien",
    "tonoBase": "A",
    "texto": "Tono: A\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 32. Vive",
    "tonoBase": "E",
    "texto": "Tono: E\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 33. Vida tu me das",
    "tonoBase": "F",
    "texto": "Tono: F\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 34. Yo danzo en el rio",
    "tonoBase": "G",
    "texto": "Tono: G\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 35. El fuego no se apagara",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] 36. Toda la noche sin parar / El señor es mi rey / Cristo no está muerto",
    "tonoBase": "Dm",
    "texto": "Tono: Dm\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 1. Aleluya",
    "tonoBase": "E",
    "texto": "Tono: E\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 2. Amor sin condicion",
    "tonoBase": "Em",
    "texto": "Tono: Em\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 3. Dame a Cristo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 4. Deseo eterno / Eres mi plenitud",
    "tonoBase": "E",
    "texto": "Tono: E\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 5. Digno",
    "tonoBase": "D#",
    "texto": "Tono: D# (Eb)\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 6. El fuego de tus ojos",
    "tonoBase": "Gm",
    "texto": "Tono: Gm\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 7. En Tu Presencia",
    "tonoBase": "F#m",
    "texto": "Tono: F#m\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 8. Hay un rey",
    "tonoBase": "C#m",
    "texto": "Tono: C#m\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 9. Hermoso momento",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 10. La bondad de Dios",
    "tonoBase": "A",
    "texto": "Tono: A\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 11. La sunamita",
    "tonoBase": "G#",
    "texto": "Tono: G#\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 12. Llévame a la cruz",
    "tonoBase": "A",
    "texto": "Tono: A\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 13. Mover tu corazón",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 14. Otra vez",
    "tonoBase": "B",
    "texto": "Tono: B\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 15. Promesas",
    "tonoBase": "A",
    "texto": "Tono: A\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 16. Quien podrá",
    "tonoBase": "G",
    "texto": "Tono: G\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 17. Santo por siempre",
    "tonoBase": "E",
    "texto": "Tono: E\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 18. Santo, una cosa",
    "tonoBase": "D",
    "texto": "Tono: D\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 19. Si amen",
    "tonoBase": "A#",
    "texto": "Tono: A# (Bb)\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 20. Solo hay uno",
    "tonoBase": "Gm",
    "texto": "Tono: Gm\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 21. Vasijas rotas",
    "tonoBase": "E",
    "texto": "Tono: E\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 22. Yawhe",
    "tonoBase": "Dm",
    "texto": "Tono: Dm\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 23. Yeshua",
    "tonoBase": "C#m",
    "texto": "Tono: C#m\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 24. Gracias Dios",
    "tonoBase": "D",
    "texto": "Tono: D\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 25. Toda lengua",
    "tonoBase": "A",
    "texto": "Tono: A\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 26. Nuestra prioridad",
    "tonoBase": "A",
    "texto": "Tono: A\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 27. Declaro el nombre",
    "tonoBase": "D",
    "texto": "Tono: D\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 28. Es el",
    "tonoBase": "A#",
    "texto": "Tono: A#\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] 29. La atmósfera",
    "tonoBase": "F#",
    "texto": "Tono: F#\n\n(Escribí acá los acordes y letra)"
  }
];
let canciones = JSON.parse(localStorage.getItem("misCanciones")) || cancionesIniciales;
let indiceActual = 0;
let semitonos = 0;

const selector = document.getElementById("selector-cancion");
const buscador = document.getElementById("buscador");
const tituloEl = document.getElementById("titulo-cancion");
const tonoEl = document.getElementById("tono-actual");
const contenidoEl = document.getElementById("contenido-cancion");
const formSection = document.getElementById("formulario-nueva");
const btnEditar = document.getElementById("btn-editar");
const cajaEdicion = document.getElementById("caja-edicion");
const editorTexto = document.getElementById("editor-texto");

function transponerNota(texto, paso) {
  return texto.replace(/\b([A-G](?:#|b)?)(?=[mM7susadddimaug24569\-\/\)\s]|$)/g, (match) => {
    let notaNormalizada = mapaBemoles[match] || match;
    let idx = notas.indexOf(notaNormalizada);
    if (idx === -1) return match;
    let nuevoIdx = (idx + paso) % 12;
    if (nuevoIdx < 0) nuevoIdx += 12;
    return notas[nuevoIdx];
  });
}

function cargarSelector(filtro = "") {
  selector.innerHTML = "";
  canciones.forEach((cancion, i) => {
    if (cancion.titulo.toLowerCase().includes(filtro.toLowerCase())) {
      const opcion = document.createElement("option");
      opcion.value = i;
      opcion.textContent = cancion.titulo;
      selector.appendChild(opcion);
    }
  });
  if (selector.options.length > 0) {
    indiceActual = Number(selector.value);
    mostrarCancion();
  }
}

function mostrarCancion() {
  const cancion = canciones[indiceActual];
  if (!cancion) return;
  tituloEl.textContent = cancion.titulo;
  tonoEl.textContent = transponerNota(cancion.tonoBase, semitonos);
  contenidoEl.textContent = transponerNota(cancion.texto, semitonos);
}

selector.addEventListener("change", (e) => {
  indiceActual = Number(e.target.value);
  semitonos = 0;
  cajaEdicion.classList.add("oculto");
  contenidoEl.classList.remove("oculto");
  mostrarCancion();
});

buscador.addEventListener("input", (e) => {
  cargarSelector(e.target.value);
});

document.getElementById("subir-tono").addEventListener("click", () => {
  semitonos++;
  mostrarCancion();
});

document.getElementById("bajar-tono").addEventListener("click", () => {
  semitonos--;
  mostrarCancion();
});

document.getElementById("btn-abrir-form").addEventListener("click", () => {
  formSection.classList.toggle("oculto");
});

document.getElementById("btn-cancelar").addEventListener("click", () => {
  formSection.classList.add("oculto");
});

document.getElementById("btn-guardar").addEventListener("click", () => {
  const titulo = document.getElementById("nuevo-titulo").value.trim();
  const tonoBase = document.getElementById("nuevo-tono").value.trim().toUpperCase() || "C";
  const texto = document.getElementById("nuevo-contenido").value;

  if (!titulo || !texto) {
    alert("Completá al menos el título y la letra con acordes.");
    return;
  }

  canciones.push({ titulo, tonoBase, texto });
  localStorage.setItem("misCanciones", JSON.stringify(canciones));

  document.getElementById("nuevo-titulo").value = "";
  document.getElementById("nuevo-tono").value = "";
  document.getElementById("nuevo-contenido").value = "";
  formSection.classList.add("oculto");

  cargarSelector();
  selector.value = canciones.length - 1;
  indiceActual = canciones.length - 1;
  semitonos = 0;
  mostrarCancion();
});

btnEditar.addEventListener("click", () => {
  editorTexto.value = canciones[indiceActual].texto;
  contenidoEl.classList.add("oculto");
  cajaEdicion.classList.remove("oculto");
});

document.getElementById("btn-cancelar-edicion").addEventListener("click", () => {
  cajaEdicion.classList.add("oculto");
  contenidoEl.classList.remove("oculto");
});

document.getElementById("btn-guardar-edicion").addEventListener("click", () => {
  canciones[indiceActual].texto = editorTexto.value;
  localStorage.setItem("misCanciones", JSON.stringify(canciones));
  cajaEdicion.classList.add("oculto");
  contenidoEl.classList.remove("oculto");
  semitonos = 0;
  mostrarCancion();
});

cargarSelector();
document.getElementById("btn-exportar").addEventListener("click", () => {
  const codigoListo = "const cancionesIniciales = " + JSON.stringify(canciones, null, 2) + ";";
  navigator.clipboard.writeText(codigoListo);
  alert("¡Listo! Ya se copió todo tu cancionero. Ahora andá a app.js en VS Code y reemplazá la lista cancionesIniciales.");
});
