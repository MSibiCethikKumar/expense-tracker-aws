const API = "http://localhost:3000";

function addExpense() {
  const title = document.getElementById("title").value;
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;

  fetch(`${API}/add`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ title, amount, category })
  }).then(() => {
    loadExpenses();
  });
}

function loadExpenses() {
  fetch(`${API}/expenses`)
    .then(res => res.json())
    .then(data => {
      let total = 0;
      let categoryMap = {};

      const list = document.getElementById("list");
      list.innerHTML = "";

      data.forEach(e => {
        total += e.amount;

        categoryMap[e.category] =
          (categoryMap[e.category] || 0) + e.amount;

        const li = document.createElement("li");
        li.innerHTML = `
          ${e.title} - ₹${e.amount} (${e.category})
          <button onclick="deleteExpense(${e.id})">X</button>
        `;
        list.appendChild(li);
      });

      document.getElementById("total").innerText = total;
      document.getElementById("count").innerText = data.length;

      // category summary
      let summaryHTML = "";
      let topCat = "";
      let max = 0;

      for (let cat in categoryMap) {
        summaryHTML += `<p>${cat}: ₹${categoryMap[cat]}</p>`;

        if (categoryMap[cat] > max) {
          max = categoryMap[cat];
          topCat = cat;
        }
      }

      document.getElementById("summary").innerHTML = summaryHTML;
      document.getElementById("topCategory").innerText = topCat || "-";
    });
}

function deleteExpense(id) {
  fetch(`${API}/delete/${id}`, { method: "DELETE" })
    .then(() => loadExpenses());
}

loadExpenses();