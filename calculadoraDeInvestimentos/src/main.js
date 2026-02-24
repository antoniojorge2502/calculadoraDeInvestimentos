import "./style.css";
import { validateForm } from "./form.js";
import { InvestmentYelds } from "./investmentYelds.js";
import Chart from "chart.js/auto";
import { doughnutChart } from "./charts.js";
import { barChart } from "./charts.js";

const btnCalculate = document.getElementById("btn-calc");
const btnClean = document.getElementById("btn-clean");

const form = document.getElementById("form");
const formElements = form.querySelectorAll(".required");

formElements.forEach((element) => {
  element.addEventListener("blur", () => validateForm(element));
});

btnClean.addEventListener("click", () =>
  formElements.forEach((element) => (element.value = "")),
);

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

let resultChart = {};
let progressionChart = {};

function calculate() {
  const initialCapital = Number(
    document.getElementById("initial-capital").value.replace(",", "."),
  );
  const additionalCapital = Number(
    document.getElementById("additional-capital").value.replace(",", "."),
  );
  let timeLapse = document.getElementById("time-lapse").value.replace(",", ".");
  const selectTime = document.getElementById("time-unit").value;
  let yelds = document.getElementById("yelds").value.replace(",", ".");
  const selectYelds = document.getElementById("time-by-yeld").value;
  const taxes = document.getElementById("taxes").value.replace(",", ".") / 100;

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
        array[i - 1].finalCapital,
        additionalCapital,
        i + 1,
        selectYeldsFormat(selectYelds, yelds) * array[i - 1].finalCapital,

        array[i - 1].totalYelds +
          selectYeldsFormat(selectYelds, yelds) * array[i - 1].finalCapital,

        selectYeldsFormat(selectYelds, yelds) *
          array[i - 1].finalCapital *
          taxes +
          array[i - 1].taxes,
      ),
    );
  }

  const ctx = document.getElementById("myChart");
  const ctx2 = document.getElementById("myChart2");

  resultChart = new Chart(ctx, {
    type: "doughnut",
    data: doughnutChart(
      (array.at(0).initialCapital + additionalCapital * array.length).toFixed(
        2,
      ),
      (array.at(-1).totalYelds - array.at(-1).taxes).toFixed(2),
      array.at(-1).taxes.toFixed(2),
    ),
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
        },
      },
    },
  });

  progressionChart = new Chart(ctx2, {
    type: "bar",
    data: barChart(
      array.map((element) => element.yelds.toFixed(2)),
      array.map((element) =>
        (element.finalCapital - element.totalYelds).toFixed(2),
      ),
      array.map((element) => array.indexOf(element) + 1),
    ),
    options: {
      responsive: true,
      maintainAspectRatio: false,

      scales: {
        x: {
          stacked: true,
        },
        y: {
          stacked: true,
          beginAtZero: true,
        },
      },
    },
  });
}

function cleanCharts() {
  if (
    Object.keys(resultChart).length !== 0 &&
    Object.keys(progressionChart).length !== 0
  ) {
    resultChart.destroy();
    progressionChart.destroy();
  }
}

btnClean.addEventListener("click", cleanCharts);
btnCalculate.addEventListener("click", cleanCharts);

form.addEventListener("submit", function (event) {
  event.preventDefault();
});

btnCalculate.addEventListener("click", () => {
  cleanCharts();
  formElements.forEach((element) => {
    validateForm(element);
  });

  if (form.getElementsByTagName("p").length === 0) {
    calculate();
  }
});
