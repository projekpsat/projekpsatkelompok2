const leavesContainer = document.querySelector(".leaves");

for(let i = 0; i < 25; i++){

    const leaf = document.createElement("div");

    leaf.classList.add("leaf");

    leaf.innerHTML = "☘️";

    leaf.style.left = Math.random() * 100 + "vw";

    leaf.style.animationDuration =
        Math.random() * 10 + 5 + "s";

    leaf.style.opacity = Math.random();

    leaf.style.fontSize =
        Math.random() * 25 + 20 + "px";

    leavesContainer.appendChild(leaf);
}