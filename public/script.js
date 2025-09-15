async function loadData() {
    let res = await fetch("/expenses");
    let data = await res.json();
    document.getElementById("list").innerHTML =
      data.map(e => `
        <div>
          <b>${e.title}</b> - ₹${e.amount} (${e.category || "Other"}) on ${e.date}
          <a href="/expenses/delete/${e.id}">Delete</a>
        </div>
      `).join("");
  
    let sum = await fetch("/expenses/summary");
    let summary = await sum.json();
    document.getElementById("total").innerText = "Total Spent: ₹" + summary.total;
    document.getElementById("categories").innerHTML =
      summary.categories.map(c => `<p>${c.category}: ₹${c.total}</p>`).join("");
  }
  loadData();
  