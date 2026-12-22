// student.json se skills load karta hai (Live Server ya GitHub Pages par chalta hai)
fetch("student.json")
  .then(response => response.json())
  .then(data => {
    const list = document.getElementById("skill-list");
    list.innerHTML = "";
    data.skills.forEach(skill => {
      const item = document.createElement("li");
      item.textContent = skill;
      list.appendChild(item);
    });
  })
  .catch(error => console.log("JSON load nahi hua:", error));
