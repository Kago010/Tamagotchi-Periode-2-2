console.log("Geladen");
// let hungerdecay = document.getElementById("hungerdecay");
let hungerWidth = 300;

function basic_cat_food(){
    hungerdecay.style.width = "300px";
    alert("Cat recieved food")
}

setInterval(hungerdecaytimer, 3000);
function hungerdecaytimer(){
        SetHungerWidth(hungerWidth - 50);

}


function SetHungerWidth(newWidth) {
    if(newWidth > 300) 
        newWidth = 300;
    if(newWidth < 0) 
        newWidth = 0;

    hungerWidth = newWidth;

    hungerdecay.style.width = hungerWidth + "px";

}