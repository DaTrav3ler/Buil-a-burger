//=============================
//Step 1 Create Our lists
//============================

let burgerNames = ["Classic Burger", " Cheeseburger", "Bacon Burger", "Veggie Burger"];
let burgerPrices = [7,8,9,7];
let toppingNames = ["Cheese", "Bacon", "Lettuce", "Tomato", "Pickles", "Jalapenos"];
let toppingPrices = [1, 2, 0.50, 0.50, 0.50, 0.50];
let selectedToppings = [];

//=============================
//Step 2 Get The Burger
//List Indexes
//============================
function buildOrder() {
    let burgerName = document.getElementById("burger").value;
    let index = burgerNames.indexOf(burgerName);
    let burgerPrice = burgerPrices[index];
    let toppingTotal = 0;
    selectedToppings = [];

        //=============================
        //Step 3  Get The Toppings
        //Loops
        //=============================
        let box = document.querySelectorAll(".topping");
        for (let i = 0; i < box.length; i++) {
            if (box[i].checked) {
                let topping = box[i].value;
                let position = toppingNames.indexOf(topping);
                selectedToppings.push(topping);
                toppingTotal += toppingPrices[position];
            }
        }

        //=============================
        //Step 4 calculate total
        //total price
        //============================
        let total = calculateTotal(burgerPrice, toppingTotal);
        document.getElementById("total").textContent = "Total: $" + total.toFixed(2);

        //==================================
        //Step 5 display order
        //Full order appears
        //=================================
        let output = "<h3>" + burgerName + "</h3>";
        for (let i = 0; i < selectedToppings.length; i++) {
            output += "<p>" + selectedToppings[i] + "</p>"
        }

        //=================================
        //Step 6 display the message
        //=================================
        let message = getMessage(total);
        output += "<p>" + message + "</p>";
        document.getElementById("orderOutput").innerHTML = output;
}

//==============================
//Calculate Price
//=============================
function calculateTotal(burgerPrice, toppingTotal) {
    return burgerPrice + toppingTotal;
}

//==============================
//Custom Message
//=============================
function getMessage(total) {
    if (total >= 12) {
        return "WOW UR RICH";
    }else{
        return "poor-I mean- great choice :)"
    }
}

