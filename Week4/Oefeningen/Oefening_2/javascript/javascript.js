let plaatje1 = document.getElementById("cartoon1");
plaatje1.onclick = function(){alert("Dit is Rick!");}

let plaatje2 = document.getElementById("deskman");
plaatje2.onclick = function(){alert("Dit is deskman!");}

let plaatje3 = document.getElementById("harold");
plaatje3.onclick = function(){alert("Dit is Harold!");}

let tekstdivs = document.getElementsByClassName("info");
tekstdivs[0].onmouseover = function(){console.log("Muis over de tekst!");}
tekstdivs[1].onmouseover = function(){console.log("Muis over deskman!");}
tekstdivs[2].onmouseover = function(){console.log("Muis over Harold!");}