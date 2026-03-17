gsap.registerPlugin(ScrollTrigger);//Registrar plugin

//Hacer una variable

let figura = document.getElementsByClassName("shape-fixed")

//Setear el estado inicial de esa figura

gsap.set(figura, {
    rotation: 0,
    backgroundColor: "hsl(0, 100%, 50%)", //hue-matix || Saturación o pureza del color, light (presencia de luz=)
    opacity: 1,
    borderRadius: "5%"
});

//Animacion a partir del scroll

gsap.to(figura,{
    rotation:360,
    borderRadius: "50%",
    opacity: 0.2,
    backgroundColor: "hsl(360, 100%, 50%)",
    ease: "none",
    scrollTrigger: {
        trigger: "body", //indica que parte del html detona la animacion
        start: "top top",
        end: "bottom bottom",
        scrub: true //Enlaza el timeline en el scroll
    }
});

