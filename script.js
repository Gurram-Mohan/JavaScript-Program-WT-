function addItem() {
    const input = document.getElementById("itemInput");
    const text = input.value.trim();
  
    if (text === "") {
      alert("Please enter some text");
      return;
    }
  
    // Create new li
    const li = document.createElement("li");
    li.textContent = text;
  
    // Create delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete-btn";
    delBtn.onclick = function () {
      li.remove();
    };
  
    // Append delete button to li
    li.appendChild(delBtn);
  
    // Add li to ul
    document.getElementById("itemList").appendChild(li);
  
    // Clear input
    input.value = "";
  }
  document.getElementById("itemInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
      addItem();
    }
  });
    