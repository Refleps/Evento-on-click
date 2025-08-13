let botonIniciarYCerrarSesion = document.querySelector(".login");

botonIniciarYCerrarSesion.addEventListener("click", function(){
    if (botonIniciarYCerrarSesion.textContent === "Iniciar Sesión"){
        botonIniciarYCerrarSesion.textContent = "Cerrar Sesión";
    }else {
        botonIniciarYCerrarSesion.textContent = "Iniciar Sesión";
    }
});

let definition = document.querySelector(".add-definition");

definition.addEventListener("click", function(){
    this.remove();
})

let like = document.querySelector(".like");
let contador = document.querySelector(".number");

like.addEventListener("click", function(){
    alert("Gato Atigrado acaba de recibir una muestra de amor❤️❤️!!");
    contador.textContent++;
});

let like2 = document.querySelector(".like2");
let contador2 = document.querySelector(".number2");

like2.addEventListener("click", function(){
    alert("Golden Retriever acaba de recibir una muestra de amor❤️❤️!!");
    contador2.textContent++;
});