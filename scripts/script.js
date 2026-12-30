let click = document.getElementById("click")
let money = Number(localStorage.getItem("Money")) || 0
let moneyLabel = document.getElementById("moneyLabel")
let moneyLabel2 = document.getElementById("LabelMoney")
let shopBtn = document.getElementById("shopBtn")
let wrapper = document.getElementById("wrapper")
let shop = document.getElementById("shop")
let close = document.getElementById("close")
let fart = document.getElementById("fart")
let frog = document.getElementById("frog")
let shopStock = [
    {
        name: "fish",
        owned: localStorage.getItem("fish") === "true",
        price: 1000,
        url: "./styles/fish.png",
        dsr: "Даёт в два раза больше денег"
    },
    {
        name: "wiskas",
        owned: localStorage.getItem("wiskas") === "true",
        infinite: true,
        price: 2500,
        url: "./styles/wiskas.png",
        dsr: "Проигрывает звук лягушки и пердежа"
    },
    {
        name: "milk",
        owned: localStorage.getItem("milk") === "true",
        price: 500,
        url: "./styles/milk.png",
        dsr: "Даёт в пять раз больше денег"
    },
    {
        name: "sausage",
        owned: localStorage.getItem("sausage") === "true",
        price: 500,
        url: "./styles/sausage.png",
        dsr: "Увеличивает все полученные деньги в два раза"
    },
    {
        name: "kitikat",
        owned: localStorage.getItem("kitikat") === "true",
        price: 10000,
        url: "./styles/kitikat.png",
        dsr: "Случайно даёт предмет из магазина"
    }
]

function updateMoneyLabels() {
    moneyLabel.textContent = "$" + money
    moneyLabel2.textContent = "$" + money
    localStorage.setItem("Money", money)
}

function markOwned(item) {
    if (item.infinite) return
    item.owned = true
    localStorage.setItem(item.name, "true")
    if (item.button) {
        item.button.textContent = "SOLD"
        item.button.style.backgroundColor = "red"
        item.button.disabled = true
    }
}

updateMoneyLabels()

function mult() {
    let multiplier = 1
    let fish = shopStock.find(item => item.name === "fish").owned
    let milk = shopStock.find(item => item.name === "milk").owned
    let sausage = shopStock.find(item => item.name === "sausage").owned
    if (fish) multiplier *= 2
    if (milk) multiplier *= 5
    if (sausage) multiplier *= 2
    return multiplier
}

click.addEventListener("click", function() {
    money = money + mult();
    updateMoneyLabels()
})

shopBtn.addEventListener("click", () => {
    wrapper.style.display = "none"
    shop.style.display = "block"
})

close.addEventListener("click", () => {
    wrapper.style.display = "flex"
    shop.style.display = "none"
})

function showNotEnoughMoney(button, item) {
    button.style.backgroundColor = "red"
    button.style.fontSize = "10px"
    button.textContent = "Недостаточно денег"
    setTimeout(() => {
        if (item.owned && !item.infinite) return
        button.style.backgroundColor = "limegreen"
        button.style.fontSize = ""
        button.textContent = "BUY (" + item.price + ")"
    }, 1000)
}

function playWiskasSound() {
    if (frog) {
        frog.currentTime = 0
        frog.play()
    }
    setTimeout(() => {
        if (fart) {
            fart.currentTime = 0
            fart.play()
        }
    }, 1000)
}

for (let i = 0; i < shopStock.length; i++) {
    let itemFrame = document.createElement("div")
    itemFrame.classList.add("shopItem")
    let itemImg = document.createElement("img")
    itemImg.src = shopStock[i].url
    itemImg.classList.add("shopImg")
    itemImg.style.float = "left"
    let buyButton = document.createElement("button")
    buyButton.classList.add("shopButton")
    shopStock[i].button = buyButton
    if (shopStock[i].infinite) {
        buyButton.textContent = "BUY (" + shopStock[i].price + ")"
        buyButton.style.backgroundColor = "limegreen"
    } else if (shopStock[i].owned == false) {
        buyButton.textContent = "BUY (" + shopStock[i].price + ")"
        buyButton.style.backgroundColor = "limegreen"
    } else {
        buyButton.textContent = "SOLD"
        buyButton.style.backgroundColor = "red"
        buyButton.disabled = true
    }

    buyButton.addEventListener("click", () => {
        let item = shopStock[i]
        if (item.owned && !item.infinite) return
        if (money < item.price) {
            showNotEnoughMoney(buyButton, item)
            return
        }

        if (item.name === "kitikat") {
            let availableItems = shopStock.filter(stockItem =>
                stockItem.name !== "kitikat" &&
                (stockItem.infinite || stockItem.owned === false)
            )
            if (availableItems.length === 0) {
                buyButton.textContent = "КОЛЛЕКЦИЯ ПОЛНА"
                buyButton.style.backgroundColor = "gold"
                buyButton.disabled = true
                return
            }

            money -= item.price
            updateMoneyLabels()
            markOwned(item)

            let randomItem = availableItems[Math.floor(Math.random() * availableItems.length)]
            markOwned(randomItem)

            if (randomItem.name === "wiskas") {
                playWiskasSound()
            }
            return
        }

        money -= item.price
        updateMoneyLabels()
        markOwned(item)

        if (item.name === "wiskas") {
            playWiskasSound()
        }
    })

    let itemBio = document.createElement("p")
    itemBio.classList.add("itemP")
    itemBio.textContent = shopStock[i].dsr
    shop.appendChild(itemFrame)
    itemFrame.appendChild(itemImg)
    itemFrame.appendChild(buyButton)
    itemFrame.appendChild(itemBio)
}
//Функция вискаса: пердёж с лягухой
//Функция китикэта: рандомная вещь из магазина, за двойную стоимость в 10000 монет