function toggleInstructions() {
    let instr = document.getElementById("instructions");

    if (instr.style.display === "none") {
        instr.style.display = "block";
    } else {
        instr.style.display = "none";
    }
}

// Heat index checker using NOAA chart ranges
function checkHeatIndex() {
    let temp = Number(document.getElementById("temp").value);
    let humidity = Number(document.getElementById("humidity").value);

    
    let heatIndex = temp + (0.33 * humidity) - 4;

    let status = "";

    

    if (temp >= 20 && temp <= 24 && humidity >= 30 && humidity <= 50) {
        status = "Comfortable / Cool";
    }
    else if (temp >= 25 && temp <= 27 && humidity >= 40 && humidity <= 60) {
        status = "Warm";
    }
    else if (temp >= 28 && temp <= 31 && humidity >= 50 && humidity <= 70) {
        status = "Hot";
    }
    else if (temp >= 32 && temp <= 35 && humidity >= 60 && humidity <= 80) {
        status = "Very Hot / Caution";
    }
    else if (temp >= 36 && humidity >= 70) {
        status = "Extreme Heat / Danger";
    }
    else {
        status = "Out of range (Not in chart)";
    }

   
    document.getElementById("result").innerHTML =
        "Heat Index: " + heatIndex.toFixed(2) + "°C<br>Status: " + status;
}