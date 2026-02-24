export function doughnutChart(finalCapital, totalYelds, taxes) {
  const data = {
    labels: ["Capital Final", "Rendimentos Totais", "Impostos"],
    datasets: [
      {
        label: "My First Dataset",
        data: [finalCapital, totalYelds, taxes],
        backgroundColor: [
          "rgb(255, 99, 132)",
          "rgb(54, 162, 235)",
          "rgb(255, 205, 86)",
        ],
        hoverOffset: 4,
      },
    ],
  };

  return data;
}

export function barChart(yelds, investedAmount, numberOfPeriods) {
  const dataYelds = {
    labels: numberOfPeriods,
    datasets: [
      {
        label: "Total Investido",
        data: investedAmount,
        backgroundColor: "rgba(255, 99, 132)",
      },
      {
        label: "Rendimentos",
        data: yelds,
        backgroundColor: "rgba(54, 162, 235)",
      },
    ],
  };

  return dataYelds;
}
