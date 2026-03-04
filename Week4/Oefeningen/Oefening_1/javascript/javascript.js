let plaatje1 = document.getElementById("cartoon1");
plaatje1.onclick = function(){alert("Dit is Rick!");}

let tekstdivs = document.getElementsByClassName("info");
tekstdivs[0].onmouseover = function(){console.log("Muis over de tekst!");}