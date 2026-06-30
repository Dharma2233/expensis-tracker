let totalSpent = 0;
function showName() {
  let amount = document.getElementById("amount").value;
  let date = document.getElementById("date").value;
  let category = document.getElementById("category").value;

  document.getElementById("output2").innerText =
    "₹" + amount + " was spent on " + category + " on " + date + ".";
}
