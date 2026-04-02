document.addEventListener("DOMContentLoaded",() => {
    const header = document.querySelector("header h1");
    const hora = new Date().getHours();
    let saludo;

    if (hora < 12){
        saludo = "Buenos dias!"
    } else if (hora <18){
        saludo = "Buenas tardes!"
    } else {
        saludo = "Buenas noches!"
    }
    const mensaje = document.createElement("p");
    mensaje.textContent = saludo + " Bienvenido a mi página.";
    mensaje.style.textAlign = "center";
    mensaje.style.color = "#555";
    header.insertAdjacentElement("afterend", mensaje);
});

const tecnologias = document.querySelectorAll("#Tecnologias li");
tecnologias.forEach((tech) => {
    tech.addEventListener("mouseover", () => {
        tech.style.backgroundColor = "#eee"
        tech.style.cursor = "pointer";
    });
    tech.addEventListener("mouseout", () => {
        tech.style.backgroundColor = "transparent";
    });
});

const contacto = document.querySelector("#Contacto");
const boton = document.createElement("button");
boton.textContent = "Enviar mensaje";
boton.style.marginTop = "10px";
boton.style.padding = "8px 16px";
boton.style.backgroundColor = "#333";
boton.style.color = "white";
boton.style.border = "none";
boton.style.cursor = "pointer";

boton.addEventListener("click", () =>{
    alert("Puedes escribirme a: 24100433@ue.edu.pe");
});

contacto.appendChild(boton);