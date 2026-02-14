const box = document.querySelector("#box-conversion")
const convertBtn = document.querySelector("#convertBtn")
const mfDetalis = document.querySelector("#meter-feet")
const lgDetails = document.querySelector("#liters-gallons")
const kpDetails = document.querySelector("#kilograms-pounds")

convertBtn.addEventListener("click", function() {
    mfDetalis.textContent = `${box.value} meters = ${(box.value * 3.2808399).toFixed(3)} feet |
    ${box.value} feet = ${(box.value * 0.3048).toFixed(3)} meters`
    
    lgDetails.textContent = `${box.value} liters = ${(box.value * 0.264).toFixed(3)} gallons |
    ${box.value} gallons = ${(box.value * 3.78541178).toFixed(3)}`

    kpDetails.textContent = `${box.value} kilos = ${(box.value * 2.20462262).toFixed(3)} pounds |
    ${box.value} pounds = ${(box.value * 0.45359237).toFixed(3)} kilos`
})