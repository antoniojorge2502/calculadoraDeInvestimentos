import "./style.css";
import { validateForm } from "./form.js";
import { InvestmentYelds } from "./investmentYelds.js";

const btnCalculate = document.getElementById("btn-calc");

const form = document.getElementById("form");
const formElements = form.querySelectorAll(".required");

formElements.forEach((element) => {
  element.addEventListener("blur", () => validateForm(element));
});

function selectTimeFormat(select, value) {
  if (select === "yearly") {
    return value * 12;
  } else {
    return value;
  }
}

function selectYeldsFormat(select, value) {
  if (select === "yearly") {
    return (1 + value / 100) ** (1 / 12) - 1;
  } else {
    return value / 100;
  }
}

function calculate() {
  const initialCapital = document.getElementById("initial-capital").value;
  const additionalCapital = Number(
    document.getElementById("additional-capital").value,
  );
  let timeLapse = document.getElementById("time-lapse").value;
  const selectTime = document.getElementById("time-unit").value;
  let yelds = document.getElementById("yelds").value;
  const selectYelds = document.getElementById("time-by-yeld").value;
  const taxes = document.getElementById("taxes").value / 100;

  let array = [
    new InvestmentYelds(
      initialCapital,
      additionalCapital,
      1,
      selectYeldsFormat(selectYelds, yelds) * initialCapital,
      selectYeldsFormat(selectYelds, yelds) * initialCapital,
      selectYeldsFormat(selectYelds, yelds) * initialCapital * taxes,
    ),
  ];

  for (let i = 1; selectTimeFormat(selectTime, timeLapse) > i; i++) {
    array.push(
      new InvestmentYelds(
        array[i - 1].finalCapital + additionalCapital,
        additionalCapital,
        i + 1,
        selectYeldsFormat(selectYelds, yelds) *
          (array[i - 1].finalCapital + additionalCapital),

        array[i - 1].totalYelds +
          selectYeldsFormat(selectYelds, yelds) *
            (array[i - 1].finalCapital + additionalCapital),

        selectYeldsFormat(selectYelds, yelds) *
          (array[i - 1].finalCapital + additionalCapital) *
          taxes,
      ),
    );
  }

  console.log(array);
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
});

btnCalculate.addEventListener("click", () => {
  formElements.forEach((element) => {
    validateForm(element);
  });

  if (form.getElementsByTagName("p").length === 0) {
    calculate();
  }
});
