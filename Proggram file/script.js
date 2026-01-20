/*
 Project: FlexGridX
 Author: A.i.Atik
*/

const layout = document.getElementById("layout");
const button = document.getElementById("toggleBtn");

button.addEventListener("click", () => {
    if (layout.classList.contains("grid-layout")) {
        layout.classList.remove("grid-layout");
        layout.classList.add("flex-layout");
        button.innerText = "Switch to Grid";
    } else {
        layout.classList.remove("flex-layout");
        layout.classList.add("grid-layout");
        button.innerText = "Switch to Flex";
    }
});
