let transactions = [];
let originalTransactions = [];

function generateTransactions() {
  const customers = [
    "Alice Johnson",
    "Bob Smith",
    "Carol Williams",
    "David Brown",
    "Emma Davis",
    "Frank Miller",
    "Grace Wilson",
    "Henry Taylor",
    "Ivy Anderson",
    "Jack Thomas",
    "Kate Martinez",
    "Leo Garcia",
    "Mia Robinson",
    "Noah Clark",
    "Olivia Rodriguez",
    "Paul Lee",
    "Quinn Walker",
    "Rachel Hall",
    "Sam Allen",
    "Tina Young",
    "Uma King",
    "Victor Wright",
    "Wendy Scott",
    "Xander Green",
    "Yara Adams",
  ];

  const transactions_list = [];
  for (let i = 0; i < 25; i++) {
    const id = `TXN${String(10000 + i).padStart(5, "0")}`;
    const customer = customers[i];
    const amount = parseFloat((Math.random() * 5000 + 100).toFixed(2));
    const date = new Date(
      2025,
      Math.floor(Math.random() * 4),
      Math.floor(Math.random() * 28) + 1,
    );
    const type = Math.random() > 0.5 ? "credit" : "debit";

    transactions_list.push({
      id: id,
      customer: customer,
      amount: amount,
      date: date.toISOString().split("T")[0],
      type: type,
    });
  }
  return transactions_list;
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

function updateStats(data) {
  const totalCredits = data
    .filter((t) => t.type === "credit")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalDebits = data
    .filter((t) => t.type === "debit")
    .reduce((sum, t) => sum + t.amount, 0);

  document.getElementById("totalCount").textContent = data.length;
  document.getElementById("totalCredits").textContent = formatCurrency(totalCredits);
  document.getElementById("totalDebits").textContent = formatCurrency(totalDebits);
  document.getElementById("netBalance").textContent = formatCurrency(
    totalCredits - totalDebits,
  );
}

function renderTable(data) {
  const tbody = document.getElementById("transactionTable");
  tbody.innerHTML = "";

  data.forEach((transaction) => {
    const row = document.createElement("tr");
    row.innerHTML = `
                    <td>${transaction.id}</td>
                    <td>${transaction.customer}</td>
                    <td class="amount ${transaction.type}">${formatCurrency(transaction.amount)}</td>
                    <td>${transaction.date}</td>
                    <td><span class="type-badge ${transaction.type}">${transaction.type}</span></td>
                `;
    tbody.appendChild(row);
  });

  updateStats(data);
}

function showMessage(text, type) {
  const messageArea = document.getElementById("messageArea");
  messageArea.innerHTML = `<div class="message ${type}">${text}</div>`;
}

function clearMessage() {
  document.getElementById("messageArea").innerHTML = "";
}

// Bubble Sort
function bubbleSort(arr, field) {
  const sorted = [...arr];
  for (let i = 0; i < sorted.length - 1; i++) {
    for (let j = 0; j < sorted.length - i - 1; j++) {
      let val1 = sorted[j][field];
      let val2 = sorted[j + 1][field];

      if (field === "amount" || field === "date") {
        val1 = parseFloat(val1);
        val2 = parseFloat(val2);
      } else {
        val1 = String(val1).toLowerCase();
        val2 = String(val2).toLowerCase();
      }

      if (val1 > val2) {
        [sorted[j], sorted[j + 1]] = [sorted[j + 1], sorted[j]];
      }
    }
  }
  return sorted;
}

// Merge Sort
function mergeSort(arr, field) {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid), field);
  const right = mergeSort(arr.slice(mid), field);

  return merge(left, right, field);
}

function merge(left, right, field) {
  const result = [];
  let i = 0,
    j = 0;

  while (i < left.length && j < right.length) {
    let val1 = left[i][field];
    let val2 = right[j][field];

    if (field === "amount" || field === "date") {
      val1 = parseFloat(val1);
      val2 = parseFloat(val2);
    } else {
      val1 = String(val1).toLowerCase();
      val2 = String(val2).toLowerCase();
    }

    if (val1 <= val2) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }

  return result.concat(left.slice(i)).concat(right.slice(j));
}

// Quick Sort
function quickSort(arr, field) {
  if (arr.length <= 1) return arr;

  const pivotVal = arr[Math.floor(arr.length / 2)][field];
  const pivot =
    field === "amount" || field === "date"
      ? parseFloat(pivotVal)
      : String(pivotVal).toLowerCase();
  const left = [];
  const middle = [];
  const right = [];

  for (const item of arr) {
    let val = item[field];
    if (field === "amount" || field === "date") {
      val = parseFloat(val);
    } else {
      val = String(val).toLowerCase();
    }

    if (val < pivot) {
      left.push(item);
    } else if (val > pivot) {
      right.push(item);
    } else {
      middle.push(item);
    }
  }

  return [
    ...quickSort(left, field),
    ...middle,
    ...quickSort(right, field),
  ];
}

function handleSort() {
  clearMessage();
  const algorithm = document.getElementById("sortAlgorithm").value;
  const field = document.getElementById("sortField").value;

  let startTime = performance.now();
  let sorted;

  switch (algorithm) {
    case "bubble":
      sorted = bubbleSort(transactions, field);
      break;
    case "merge":
      sorted = mergeSort(transactions, field);
      break;
    case "quick":
      sorted = quickSort(transactions, field);
      break;
  }

  let endTime = performance.now();
  const duration = (endTime - startTime).toFixed(2);

  transactions = sorted;
  renderTable(transactions);
  showMessage(
    `Sorted by ${field} using ${algorithm} sort in ${duration}ms. Found ${transactions.length} transactions.`,
    "success",
  );
}

// Linear Search
function linearSearch(arr, query) {
  const results = [];
  const lowerQuery = query.toLowerCase();

  for (const item of arr) {
    if (item.customer.toLowerCase().includes(lowerQuery)) {
      results.push(item);
    }
  }

  return results;
}

// Binary Search (sorted array by ID)
function binarySearch(arr, query) {
  const results = [];
  const sorted = [...arr].sort((a, b) =>
    String(a.id).localeCompare(String(b.id)),
  );

  let left = 0;
  let right = sorted.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const midId = sorted[mid].id.toLowerCase();
    const queryLower = query.toLowerCase();

    if (midId === queryLower) {
      results.push(sorted[mid]);
      break;
    } else if (midId < queryLower) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return results;
}

function handleSearch() {
  clearMessage();
  const searchType = document.getElementById("searchType").value;
  const query = document.getElementById("searchQuery").value.trim();

  if (!query) {
    showMessage("Please enter a search query.", "error");
    return;
  }

  let startTime = performance.now();
  let results;

  if (searchType === "linear") {
    results = linearSearch(transactions, query);
  } else {
    results = binarySearch(transactions, query);
  }

  let endTime = performance.now();
  const duration = (endTime - startTime).toFixed(2);

  if (results.length > 0) {
    transactions = results;
    renderTable(transactions);
    showMessage(
      `Found ${results.length} result(s) using ${searchType} search in ${duration}ms.`,
      "success",
    );
  } else {
    showMessage(
      `No transactions found matching "${query}". Search completed in ${duration}ms.`,
      "error",
    );
  }
}

function resetData() {
  clearMessage();
  transactions = [...originalTransactions];
  renderTable(transactions);
  showMessage("Data reset to original state.", "info");
}

// Init
transactions = generateTransactions();
originalTransactions = [...transactions];
renderTable(transactions);
