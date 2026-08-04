const encabezado = document.getElementById("encabezado");
const botonMenu = document.getElementById("boton-menu");
const menu = document.getElementById("menu");
const enlacesMenu = document.querySelectorAll(".menu a");
const elementosRevelar = document.querySelectorAll(".revelar");
const contadores = document.querySelectorAll("[data-contador]");
const anio = document.getElementById("anio");

function cambiarEncabezado() {
  if (window.scrollY > 30) {
    encabezado.classList.add("scrolled");
  } else {
    encabezado.classList.remove("scrolled");
  }
}

function alternarMenu() {
  const estaAbierto = menu.classList.toggle("activo");

  botonMenu.classList.toggle("activo", estaAbierto);
  botonMenu.setAttribute("aria-expanded", estaAbierto);
  document.body.classList.toggle("menu-abierto", estaAbierto);
}

function cerrarMenu() {
  menu.classList.remove("activo");
  botonMenu.classList.remove("activo");
  botonMenu.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-abierto");
}

const observadorElementos = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observadorElementos.unobserve(entrada.target);
      }
    });
  },
  {
    threshold: 0.15
  }
);

elementosRevelar.forEach((elemento) => {
  observadorElementos.observe(elemento);
});

function animarContador(elemento) {
  const valorFinal = Number(elemento.dataset.contador);
  const duracion = 1200;
  const inicio = performance.now();

  function actualizar(tiempoActual) {
    const progreso = Math.min((tiempoActual - inicio) / duracion, 1);
    const valorActual = Math.floor(progreso * valorFinal);

    elemento.textContent = valorActual;

    if (progreso < 1) {
      requestAnimationFrame(actualizar);
    } else {
      elemento.textContent = valorFinal;
    }
  }

  requestAnimationFrame(actualizar);
}

const observadorContadores = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        animarContador(entrada.target);
        observadorContadores.unobserve(entrada.target);
      }
    });
  },
  {
    threshold: 0.7
  }
);

contadores.forEach((contador) => {
  observadorContadores.observe(contador);
});

botonMenu.addEventListener("click", alternarMenu);

enlacesMenu.forEach((enlace) => {
  enlace.addEventListener("click", cerrarMenu);
});

window.addEventListener("scroll", cambiarEncabezado);

window.addEventListener("resize", () => {
  if (window.innerWidth > 780) {
    cerrarMenu();
  }
});

anio.textContent = new Date().getFullYear();

cambiarEncabezado();
