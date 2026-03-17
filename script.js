const hoursInput = document.querySelector("#hours");
const rateInput = document.querySelector("#rate");
const materialsInput = document.querySelector("#materials");
const button = document.querySelector("#calc-btn");
const result = document.querySelector("#result");

button.addEventListener("click", () => {
const hours = Number(hoursInput.value);
const rate = Number(rateInput.value);
const materials = Number(materialsInput.value);
const total = hours * rate + materials;
result.innerText = "Total Price: $" + total;
});
