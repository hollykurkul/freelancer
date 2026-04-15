/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

function generateRandomFreelancer() {
  const name = NAMES[Math.floor(Math.random() * NAMES.length)];
  const occupation =
    OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];

  const rate =
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
    PRICE_RANGE.min;

  return { name, occupation, rate };
}

const freelancers = Array.from(
  { length: NUM_FREELANCERS },
  generateRandomFreelancer,
);

function calculateAverageRate(freelancerArray) {
  const total = freelancerArray.reduce((sum, f) => sum + f.rate, 0);
  return (total / freelancerArray.length).toFixed(2);
}

let averageRate = calculateAverageRate(freelancers);
function FreelancerRow(freelancer) {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${freelancer.name}</td>
    <td>${freelancer.occupation}</td>
    <td>$${freelancer.rate}</td>
  `;
  return tr;
}

function FreelancerList(freelancerArray) {
  const table = document.createElement("table");
  const thead = document.createElement("thead");
  thead.innerHTML = `<tr><th>Name</th><th>Occupation</th><th>Hourly Rate</th></tr>`;
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  freelancerArray.forEach((f) => {
    tbody.appendChild(FreelancerRow(f));
  });

  table.appendChild(tbody);
  return table;
}

function AverageRateMessage(avg) {
  const p = document.createElement("p");
  p.innerHTML = `The average hourly rate is <strong>$${avg}</strong>.`;
  return p;
}

function render() {
  const app = document.querySelector("#app");
  app.innerHTML = "<h1>Freelancer Forum</h1>";
  app.appendChild(AverageRateMessage(averageRate));
  app.appendChild(FreelancerList(freelancers));
}

render();
