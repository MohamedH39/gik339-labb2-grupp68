//================
// Uppgift 4 - Variabler
//================
const checkboxDivstyle = document.getElementById("divStyle");
const textfield = document.getElementsByClassName("textfield");
const mainButton = document.getElementById("mainButton");
const outputDiv = document.getElementById("outputDiv");




//================
// Uppgift 5 - fördefinierade funktioner
//================

function handletextinput(e) {
    console.log("event target:", e.target);
        
        
        const fieldID = e.target.id;
        console.log("ID-attribut:", fieldID);
        
        
        if (fieldID === "content") {
            outputDiv.innerHTML = e.target.value;
        }

    }

    //================
    // Uppgift 6 - Eventlyssnare
    //================

    // TEXTFÄLTEN
    for (let i = 0; i < textfield.length; i++) {
        textfield[i].addEventListener("input", handletextinput);
    }

    // checkboxen - ändrar färg på rutan
    checkboxDivstyle.addEventListener("change", function () {

        let colorinput = null;

        for (let i = 0; i < textfield.length; i++) {

            if (textfield[i].name === "color") {
                colorinput = textfield[i];break;
            }

        }


        if (colorinput) {
            outputDiv.style.backgroundColor = colorinput.value;
        }   


    });


    // knappen - återställer rutan (inte remove)

    mainButton.addEventListener("click", function () {
        outputDiv.remove();

    });


