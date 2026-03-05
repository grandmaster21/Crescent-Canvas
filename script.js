const canvas=document.getElementById("cardCanvas")
const ctx=canvas.getContext("2d")

const templates={
template1:"assets/template1.png",
template2:"assets/template2.png",
template3:"assets/template3.png",
template4:"assets/template4.png"
}

let currentTemplate="template1"

const messageInput=document.getElementById("messageInput")
const senderInput=document.getElementById("senderInput")

const templateElements=document.querySelectorAll(".template")
templateElements.forEach(el=>{
    el.addEventListener("click",()=>{
        templateElements.forEach(t=>t.classList.remove("active"))
        el.classList.add("active")
        currentTemplate=el.dataset.template
        drawCard()
    })
})
const fontSelect = document.getElementById("fontSelect")
let currentFont = fontSelect.value

fontSelect.addEventListener("change", () => {
    currentFont = fontSelect.value
    drawCard()
})

// Predefined Eid messages
const eidMessages=[
"Eid Mubarak! May your life be filled with peace and joy.",
"Wishing you a blessed Eid full of happiness.",
"May Allah accept your prayers and bless your family.",
"Eid Mubarak! Celebrate love, faith and togetherness.",
"Sending warm Eid wishes your way.",
"May this Eid bring endless joy and prosperity."
]

const generateBtn=document.getElementById("generateBtn")
generateBtn.addEventListener("click",()=>{
    const random=eidMessages[Math.floor(Math.random()*eidMessages.length)]
    messageInput.value=random
    drawCard()
})

const downloadBtn=document.getElementById("downloadBtn")
downloadBtn.addEventListener("click",()=>{
    const link=document.createElement("a")
    link.download="eidcard.png"
    link.href=canvas.toDataURL()
    link.click()
})

messageInput.addEventListener("input",drawCard)
senderInput.addEventListener("input",drawCard)

function getFontSize(message, maxWidth, baseSize = 60) {
    const approxCharPerLine = maxWidth / (baseSize * 0.6) // rough estimate
    const lines = Math.ceil(message.length / approxCharPerLine)
    let newSize = baseSize - (lines - 1) * 5
    if(newSize < 24) newSize = 24 // minimum readable size
    return newSize
}

// Draw card with wrapped text
function drawCard(){
    const img = new Image()
    img.src = templates[currentTemplate]
    img.onload = () => {
        // Clear previous card
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        // Draw background template
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

        ctx.fillStyle = "white"
        ctx.textAlign = "center"

       // Calculate font size dynamically
const messageFontSize = getFontSize(messageInput.value, 800, 75)
ctx.font = `${messageFontSize}px ${currentFont}`
wrapText(ctx, messageInput.value, canvas.width / 2, canvas.height * 0.42, 800, messageFontSize + 10)

// Sender name (fixed smaller size)
ctx.font = `38px Courier New`
ctx.fillText(senderInput.value, canvas.width / 2, canvas.height * 0.8)
    }
}

// Text wrapping function
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ")
    let line = ""
    for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + " "
        const metrics = ctx.measureText(testLine)
        const testWidth = metrics.width
        if (testWidth > maxWidth && n > 0) {
            ctx.fillText(line, x, y)
            line = words[n] + " "
            y += lineHeight
        } else {
            line = testLine
        }
    }
    ctx.fillText(line, x, y)
}
drawCard()