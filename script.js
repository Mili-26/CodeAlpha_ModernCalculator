const display = document.getElementById("display");

const buttons = document.querySelectorAll(".buttons button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.innerText;

        if (value === "C") {
            display.value = "";
        }

        else if (value === "⌫") {
            display.value = display.value.slice(0, -1);
        }

        else if (value === "=") {

            try {

                let expression = display.value
                    .replace(/×/g, "*")
                    .replace(/÷/g, "/");

                display.value = eval(expression);

            }

            catch {

                display.value = "Error";

            }

        }

        else {

            display.value += value;

        }

    });

});

document.addEventListener("keydown", function(event){

    let key = event.key;

    if(key >= "0" && key <= "9"){
        display.value += key;
    }

    else if(key === "+" || key === "-" || key === "*" || key === "/"){
        display.value += key;
    }

    else if(key === "."){
        display.value += ".";
    }

    else if(key === "Backspace"){
        display.value = display.value.slice(0,-1);
    }

    else if(key === "Escape"){
        display.value = "";
    }

    else if(key === "Enter"){

        try{

            let expression = display.value
                .replace(/×/g,"*")
                .replace(/÷/g,"/");

            display.value = eval(expression);

        }

        catch{

            display.value = "Error";

        }

    }

});