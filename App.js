  let btn = document.querySelector("button")
    let colorText = document.querySelector(".color-code")

    btn.addEventListener("click", () => {
        let red = Math.ceil(Math.random() * 255)
        let green = Math.ceil(Math.random() * 255)
        let blue = Math.ceil(Math.random() * 255)

        let color = `rgb(${red}, ${green}, ${blue})`

        document.body.style.backgroundColor = color
        colorText.textContent = color
    })