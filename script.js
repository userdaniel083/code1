document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("root");

  const currentTimeElement = document.createElement("div");
  currentTimeElement.className = "main";
  currentTimeElement.innerHTML = `
    <p class="text-2xl font-bold mb-4">De tijd nu:</p>
    <p class="text-xl" id="current-time"></p>
  `;

  const searchElement = document.createElement("div");
  searchElement.className = "main";
  searchElement.innerHTML = `
    <input type="text" id="query" placeholder="Search..." class="p-2 border rounded mb-4">
    <button id="search-button" class="p-2 bg-blue-500 text-white rounded">Search</button>
  `;

  root.appendChild(currentTimeElement);
  root.appendChild(searchElement);

  const updateTime = () => {
    document.getElementById("current-time").textContent = new Date().toLocaleString();
  };

  setInterval(updateTime, 1000);
  updateTime();

  document.getElementById("search-button").addEventListener("click", () => {
    const query = document.getElementById("query").value.trim();
    if (query === "") return;

    const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    window.open(googleSearchUrl, "_blank");
  });
});