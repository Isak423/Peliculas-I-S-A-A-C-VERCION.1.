var swiper = new Swiper(".swiper-mySwiper", {
    effect:"coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView:"auto",
    coverflowEffect: {
        rotate:15,
        strech:0,
        depth:300,
        modifier:1,
        slideShadows: true,
    },
    loop:true,

});

 const overlay = document.getElementById("overlay");
    const video = document.getElementById("video");
    const cerrar = document.getElementById("cerrar");

    function abrirVideo(src) {
      video.src = src;
      overlay.style.display = "flex";
      video.play().catch(err => console.error("Error al reproducir:", err));
      // Pantalla completa
      if (overlay.requestFullscreen) {
        overlay.requestFullscreen();
      } else if (overlay.webkitRequestFullscreen) {
        overlay.webkitRequestFullscreen();
      } else if (overlay.msRequestFullscreen) {
        overlay.msRequestFullscreen();
      }
    }

    cerrar.addEventListener("click", () => {
      video.pause();
      video.currentTime = 0;
      overlay.style.display = "none";
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    });

    video.addEventListener("ended", () => cerrar.click());
     // Activar/desactivar modo noche
    modoNocheBtn.addEventListener("click", () => {
      document.body.classList.toggle("noche");
      if (document.body.classList.contains("noche")) {
        modoNocheBtn.textContent = "☀️ Desactivar modo noche";
      } else {
        modoNocheBtn.textContent = "🌙 Activar modo noche";
      }
    });

     const imagen = document.getElementById("imagen");
    const modal = document.getElementById("modal");
    const cerrarBtn = document.getElementById("cerrar");
    const capitulos = document.getElementById("capitulos");

    // Enlaces de capítulos (personaliza cada uno)
    const enlaces = [
      "https://gofile.io/d/EQ3BK4",
      "https://gofile.io/d/Tm5Qh5",
      "https://gofile.io/d/FjSfkS",
      "https://gofile.io/d/cENf1K",
      "https://gofile.io/d/8qb0k8",
      "https://gofile.io/d/kw8ypR",
      "https://gofile.io/d/xI0g71",
      "https://gofile.io/d/vF0rpI",
      "https://gofile.io/d/tugTUq",
      "https://gofile.io/d/anDcvW",
      "https://gofile.io/d/Qe2sYs",
      "https://gofile.io/d/X1pgZh",
      "https://gofile.io/d/4gjk6s",
      "https://gofile.io/d/w3Eg6b",
      "https://gofile.io/d/4eKTts",
      "https://gofile.io/d/UhInds",
      "https://gofile.io/d/ttbZvm",
      "https://gofile.io/d/T1N4yF",
      "https://gofile.io/d/nZHVqS",
      "https://gofile.io/d/H0VAjI",
      "https://gofile.io/d/HGMGXP",
      "https://gofile.io/d/Q9CVWC",
      "https://gofile.io/d/aP3ZAI",
      "https://gofile.io/d/THr21r"
    ];

    // Generar lista de capítulos
    enlaces.forEach((url, index) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = url;
      a.textContent = `Capítulo ${index + 1}`;
      a.target = "_blank"; // abre en nueva pestaña

      // Evento para marcar capítulo seleccionado
      a.addEventListener("click", (e) => {
        document.querySelectorAll("#capitulos a").forEach(link => {
          link.classList.remove("seleccionado");
        });
        e.target.classList.add("seleccionado");
      });

      li.appendChild(a);
      capitulos.appendChild(li);
    });

    // Mostrar modal al hacer clic en la imagen
    imagen.addEventListener("click", () => {
      modal.style.display = "flex";
    });

    // Cerrar modal al hacer clic en el botón
    cerrarBtn.addEventListener("click", () => {
      modal.style.display = "none";
    });

    // Cerrar modal si se hace clic fuera del contenido
    window.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.style.display = "none";
      }
    });

    // Restaurar capítulo seleccionado al volver const seleccionado = localStorage.getItem("capituloSeleccionado"); if (seleccionado !== null) { const links = document.querySelectorAll("#capitulos a"); links[seleccionado].classList.add("seleccionado"); }
    // Restaurar estado al cargar window.addEventListener("load", () => { const seleccionado = localStorage.getItem("capituloSeleccionado"); if (seleccionado !== null) { document.querySelectorAll("#capitulos a")[seleccionado].classList.add("seleccionado"); } if (localStorage.getItem("modalAbierto") === "true") { modal.style.display = "flex"; } const scrollPos = localStorage.getItem("scrollPos"); if (scrollPos) { capitulos.parentElement.scrollTop = scrollPos; } });