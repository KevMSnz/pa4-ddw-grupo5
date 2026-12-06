
/* FILTRAR PROYECTOS */

document.querySelectorAll(".filtro").forEach(function(boton) {

    boton.addEventListener("click", function() {

        let categoria = boton.getAttribute("data-filtro");

        document.querySelectorAll(".filtro").forEach(function(item) {
            item.classList.remove("activo");
        });

        boton.classList.add("activo");

        document.querySelectorAll(".tarjeta-proyecto").forEach(function(tarjeta) {

            let tipo = tarjeta.getAttribute("data-categoria");

            if (categoria === "todos" || categoria === tipo) {
                tarjeta.hidden = false;
            } else {
                tarjeta.hidden = true;
            }

        });

    });

});


/* MOSTRAR Y OCULTAR DETALLES */

document.querySelectorAll(".boton-detalle").forEach(function(boton) {

    boton.addEventListener("click", function() {

        let detalle = boton.nextElementSibling;

        if (detalle.hidden) {
            detalle.hidden = false;
            boton.textContent = "Ver menos";
        } else {
            detalle.hidden = true;
            boton.textContent = "Ver más";
        }

    });

});


document.querySelectorAll(".faq-pregunta").forEach(function(boton) {

    boton.addEventListener("click", function() {

        let respuesta = boton.nextElementSibling;
        let estabaCerrada = respuesta.hidden;

        document.querySelectorAll(".faq-respuesta").forEach(function(item) {
            item.hidden = true;
        });

        document.querySelectorAll(".faq-pregunta").forEach(function(item) {
            item.querySelector("span").textContent = "+";
            item.setAttribute("aria-expanded", "false");
        });

        if (estabaCerrada) {
            respuesta.hidden = false;
            boton.querySelector("span").textContent = "−";
            boton.setAttribute("aria-expanded", "true");
        }

    });

});
