async function loadPage(page) {
    const response = await fetch(page);
    const html = await response.text();

    document.getElementById("main-content").innerHTML = html;
}

document.addEventListener("DOMContentLoaded", () => {
    loadPage("html/init_content.html");
});


$(document).ready(function () {

    const init = "html/init_content.html"
    const novia = "html/novia.html"
    const about = "html/about.html"
    const contact = "html/contact.html"

    $("#btnInicio").on("click", function (event) {
        event.preventDefault();
        console.log("btn Inicio");
        loadContent(init)
    });

    $("#btnNovia").on("click", function (event) {
        event.preventDefault();
        console.log("btn Busco Novia");
        loadContent(novia)
    });

    $("#btnAbout").on("click", function (event) {
        event.preventDefault();
        console.log("btn about");
        loadContent(about)
    });

    $("#btnContact").on("click", function (event) {
        event.preventDefault();
        console.log("btn contact");
        loadContent(contact)
    });

    $("#btnImageDogs").on("click", function (event) {
        event.preventDefault();
        console.log("btn contact");
        loadContent(novia)
    });

    $(document).on("click", "#btnBuscoNovia2", function (event) {
        event.preventDefault();
        console.log("btn contact");
        loadContent(contact);
    });   

    // Botón WhatsApp
$(document).on("click", "#btnWhatsup", function (event) {
    event.preventDefault();

    const numero = "+526462943430";
    const mensaje = "Hola, me gustaría obtener más información.";

    window.open(
        `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`,
        "_blank"
    );
});

// Botón correo electrónico
$(document).on("click", "#btnEmail", function (event) {
    event.preventDefault();

    const email = "charlito24@protonmail.com";
    const asunto = "Contacto acerca de teemoteito!!";
    const mensaje = "Hola, ";

    window.location.href = 
        `mailto:${email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(mensaje)}`;
});


    let currentWebPage = "html/init_content.html"

    function loadContent(webpage){
        if (webpage != currentWebPage){
            loadPage(webpage);
            currentWebPage = webpage
        }         
    }

});