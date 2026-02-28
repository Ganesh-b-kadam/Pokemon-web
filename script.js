const introvid=document.getElementById("intro-vid");

const intro=document.getElementById("intro");

const maincontent = document.getElementById("main");

introvid.onended=()=> {
    intro.style.transition= "opacity 1s ease";

    intro.style.opacity=0;

    
    
    setTimeout(() => {
        intro.style.display = "none";
        
        maincontent.style.display =("block")


    }, 1000);
};