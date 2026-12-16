import Chart from "chart.js/auto";

const ctx = document.querySelector("#graphique-pieces");

if (ctx) {
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Niveau 1", "Niveau 2", "Niveau 3"],
      datasets: [
        {
          label: "Pièces à trouver",
          data: [1, 2, 3],
          backgroundColor: "#ff5a2a",
        },
      ],
    },
    options: {
      plugins: {
        title: { display: true, text: "Une difficulté qui grimpe" },
      },
    },
  });
}
