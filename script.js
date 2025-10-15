function uploadFile() {
    const input = document.getElementById("fileInput");
    const file = input.files[0];
    if (!file) {
      alert("Please pick an image first!");
      return;
    }
  
    const formData = new FormData();
    formData.append("file", file);
  
    fetch("http://127.0.0.1:8000/image/", {
      method: "POST",
      body: formData
    })
      .then(res => {
        if (!res.ok) throw new Error(`Server returned ${res.status}`);
        return res.json();
      })
      .then(data => {
        displayIngredients(data.ingredients);
        displayRecipes(data.recipes);
      })
      .catch(err => console.error("Error:", err));
  }
  
  function displayIngredients(list) {
    const c = document.getElementById("ingredientsContainer");
    c.innerHTML = `
      <h2>Ingredients Detected</h2>
      <ul>
        ${list.map(i => `<li>${i}</li>`).join("")}
      </ul>
    `;
  }
  
  function displayRecipes(recipes) {
    const c = document.getElementById("recipesContainer");
    c.innerHTML = recipes
      .map(r => `
        <div class="recipe">
          <h3><a href="${r.url}" target="_blank">${r.title}</a></h3>
          <img src="${r.image}" alt="${r.title}" />
        </div>
      `)
      .join("");
  }
  