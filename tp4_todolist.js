const readline = require('readline-sync');

const crearTarea = (titulo, descripcion, dificultad, vencimiento) => 
  Object.freeze({
    titulo,
    descripcion,
    estado: "Pendiente",
    dificultad: dificultad || "Fácil",
    fechaCreacion: new Date().toLocaleString(),
    ultimaEdicion: new Date().toLocaleString(),
    vencimiento: vencimiento || ""
  });

const agregarTarea = (lista, tarea) => [...lista, tarea];

const filtrarTareas = (lista, criterio, valor) =>
  lista.filter(t => t[criterio].toLowerCase() === valor.toLowerCase());

const buscarTarea = (lista, clave) =>
  lista.filter(t => t.titulo.toLowerCase().includes(clave.toLowerCase()));

const actualizarTarea = (lista, titulo, nuevosDatos) =>
  lista.map(t => 
    t.titulo === titulo
      ? Object.freeze({ ...t, ...nuevosDatos, ultimaEdicion: new Date().toLocaleString() })
      : t
  );

const ordenarTareas = (lista, campo) =>
  [...lista].sort((a, b) => a[campo].localeCompare(b[campo]));

const mostrarTareas = lista => {
  if (lista.length === 0) console.log("No hay tareas.\n");
  else lista.forEach((t, i) => console.log(`${i + 1}. ${t.titulo} - ${t.estado} - ${t.dificultad}`));
  console.log();
};

const menu = () => {
  let tareas = [];
  let opcion = "";
  while (opcion !== "0") {
    console.log("=== MENU FUNCIONAL ===");
    console.log("1. Ver tareas");
    console.log("2. Agregar tarea");
    console.log("3. Buscar tarea");
    console.log("4. Filtrar por estado");
    console.log("5. Actualizar tarea");
    console.log("6. Ordenar por titulo");
    console.log("0. Salir");
    opcion = readline.question("Opcion: ");

    if (opcion === "1") mostrarTareas(tareas);
    else if (opcion === "2") {
      const titulo = readline.question("Titulo: ");
      const desc = readline.question("Descripcion: ");
      const dif = readline.question("Dificultad (Fácil/Medio/Dificil): ");
      const venc = readline.question("Vencimiento (opcional): ");
      const tarea = crearTarea(titulo, desc, dif, venc);
      tareas = agregarTarea(tareas, tarea);
      console.log("Tarea agregada.\n");
    }
    else if (opcion === "3") {
      const clave = readline.question("Buscar por titulo: ");
      mostrarTareas(buscarTarea(tareas, clave));
    }
    else if (opcion === "4") {
      const estado = readline.question("Estado (Pendiente/En curso/Terminada/Cancelada): ");
      mostrarTareas(filtrarTareas(tareas, "estado", estado));
    }
    else if (opcion === "5") {
      const titulo = readline.question("Titulo de la tarea a actualizar: ");
      const nuevoEstado = readline.question("Nuevo estado: ");
      tareas = actualizarTarea(tareas, titulo, { estado: nuevoEstado });
      console.log("Tarea actualizada.\n");
    }
    else if (opcion === "6") {
      tareas = ordenarTareas(tareas, "titulo");
      console.log("Tareas ordenadas por título.\n");
    }
    else if (opcion === "0") console.log("Saliendo...");
    else console.log("Opcion invalida.\n");
  }
};

menu();
