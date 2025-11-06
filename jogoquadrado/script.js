const player = document.getElementById("player");
const player2 = document.getElementById("playerdois");
const obstacle = document.getElementById("obstacle");

document.addEventListener("keydown", (event) => {
    if (event.code === "ArrowUp" && !player.classList.contains("jump")) {
        player.classList.add("jump");
        setTimeout(() => player.classList.remove("jump"), 500)
    }
    if (event.code === "KeyW" && !player2.classList.contains("jump2")) {
        player2.classList.add("jump2");
        setTimeout(() => player2.classList.remove("jump2"), 500)
    }
});



let checkCollision = setInterval(() => {
    let playerBotton = parseInt(window.getComputedStyle(player).getPropertyValue("bottom"));
   

    let obstacleLeft = parseInt(window.getComputedStyle(obstacle).getPropertyValue("right"));




    if (obstacleLeft > 520 && obstacleLeft < 580 && playerBotton < 30) {
        alert("😎Game Over player 1!😎");
        obstacle.style.animation = "none";
        obstacle.style.display = "none";
        clearInterval(checkCollision);
    }
}, 10);



let checkCollision2 = setInterval(() => {
    let playerBotton = parseInt(window.getComputedStyle(playerdois).getPropertyValue("bottom"));
   

    let obstacleLeft = parseInt(window.getComputedStyle(obstacle).getPropertyValue("right"));




    if (obstacleLeft > 470 && obstacleLeft < 580 && playerBotton < 30) {
        alert("😎Game Over player 2!😎");
        obstacle.style.animation = "none";
        obstacle.style.display = "none";
        clearInterval(checkCollision);
    }
}, 10);




