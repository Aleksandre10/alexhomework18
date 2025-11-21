let age = Number(prompt("Enter your age:"));
let movieType = prompt("Enter movie type (regular or 3D):");
let timeOfDay = prompt("Enter time of day (matinee or evening):");
let hasDiscount = prompt("Do you have a discount ticket? (yes or no)");
let basePrice = 0;



switch (true) {
    case age < 10:
        basePrice = 5;
        break;
        
    case age >= 10 && age < 65:
        basePrice = 15;
        break;
    
    case age >= 65:
        basePrice = 10;
        break;
    default:
        basePrice = 15;
    
}


if (movieType === "3D") {
    basePrice = basePrice + 5;
}

if (timeOfDay === "evening") {
    basePrice = basePrice + 5;
}


if (hasDiscount === "yes") {
    let discountCode= prompt("Enter your discount code:");
    if (discountCode === "Bevri-Vitsvale-Niki"){
        basePrice = basePrice - 5;
    } else {
        alert("Invalid discount code. No discount applied.")
    }
    
}

alert(`ბილეთის ფასი თქვენთვის არის: ${basePrice} ლარი.`);
