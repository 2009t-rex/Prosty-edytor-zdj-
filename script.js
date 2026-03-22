const wczytajFile = document.getElementById("wczytaj");
const zapiszFile = document.getElementById("zapisz");
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const img = document.querySelector("img")
let fileHandler;
let nazwaFile = null;

wczytajFile.addEventListener("click", async () => {
    [fileHandler] = await window.showOpenFilePicker({
        types: [
            {
                description: "Tylko formaty graficzne",
                accept: {
                    "images/*": [".jpg", ".jpeg", ".jfif", ".png", ".webp", ".svg"]
                }
            },
        ],
        excludeAcceptAllOption: true,
        multiple: false
    });
    const file = await fileHandler.getFile();
    const url = URL.createObjectURL(file);
    img.src = url;
    nazwaFile = fileHandler.name;
    URL.revokeObjectURL(file)
})
img.onload = function () {
    console.log(this.height)
    console.log(this.width)
    if(this.height>this.width){
        canvas.height = 4096;
        canvas.width = 2048;
    } else{
        canvas.height = 2048;
        canvas.width = 4096;
    }
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
}

zapiszFile.addEventListener("click", () => {
    let dataURL = canvas.toDataURL("image/*")
    let save = document.createElement("a");
    if(nazwaFile != null){
        save.href = dataURL
        save.target = '_blank';
        save.download = nazwaFile;
        save.click()
        URL.revokeObjectURL(save.href)
    }
})

const podpisy = document.querySelectorAll("label")

const rBlur = document.getElementById("rBlur")
rBlur.addEventListener("input", () => {
    img.style.filter = `blur(${rBlur.value}px) brightness(${rBrightness.value}%) contrast(${rContrast.value}%) grayscale(${rGrayscale.value}%) hue-rotate(${rHueRotate.value}deg) invert(${rInvert.value}%) opacity(${rOpacity.value}%) saturate(${rSaturate.value}%) sepia(${rSepia.value}%)`;
    ctx.filter = `blur(${rBlur.value}px) brightness(${rBrightness.value}%) contrast(${rContrast.value}%) grayscale(${rGrayscale.value}%) hue-rotate(${rHueRotate.value}deg) invert(${rInvert.value}%) opacity(${rOpacity.value}%) saturate(${rSaturate.value}%) sepia(${rSepia.value}%)`;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    podpisy[0].textContent = `Ilość zablurowania (px): ${rBlur.value}`;
})
const rBrightness = document.getElementById("rBrightness")
rBrightness.addEventListener("input", () => {
    img.style.filter = `blur(${rBlur.value}px) brightness(${rBrightness.value}%) contrast(${rContrast.value}%) grayscale(${rGrayscale.value}%) hue-rotate(${rHueRotate.value}deg) invert(${rInvert.value}%) opacity(${rOpacity.value}%) saturate(${rSaturate.value}%) sepia(${rSepia.value}%)`;
    ctx.filter = `blur(${rBlur.value}px) brightness(${rBrightness.value}%) contrast(${rContrast.value}%) grayscale(${rGrayscale.value}%) hue-rotate(${rHueRotate.value}deg) invert(${rInvert.value}%) opacity(${rOpacity.value}%) saturate(${rSaturate.value}%) sepia(${rSepia.value}%)`;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    podpisy[1].textContent = `Poziom jasności (%): ${rBrightness.value}`;
})
const rContrast = document.getElementById("rContrast")
rContrast.addEventListener("input", () => {
    img.style.filter = `blur(${rBlur.value}px) brightness(${rBrightness.value}%) contrast(${rContrast.value}%) grayscale(${rGrayscale.value}%) hue-rotate(${rHueRotate.value}deg) invert(${rInvert.value}%) opacity(${rOpacity.value}%) saturate(${rSaturate.value}%) sepia(${rSepia.value}%)`;
    ctx.filter = `blur(${rBlur.value}px) brightness(${rBrightness.value}%) contrast(${rContrast.value}%) grayscale(${rGrayscale.value}%) hue-rotate(${rHueRotate.value}deg) invert(${rInvert.value}%) opacity(${rOpacity.value}%) saturate(${rSaturate.value}%) sepia(${rSepia.value}%)`;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    podpisy[2].textContent = `Kontrast (%): ${rContrast.value}%`;
})
const rGrayscale = document.getElementById("rGrayscale")
rGrayscale.addEventListener("input", () => {
    img.style.filter = `blur(${rBlur.value}px) brightness(${rBrightness.value}%) contrast(${rContrast.value}%) grayscale(${rGrayscale.value}%) hue-rotate(${rHueRotate.value}deg) invert(${rInvert.value}%) opacity(${rOpacity.value}%) saturate(${rSaturate.value}%) sepia(${rSepia.value}%)`;
    ctx.filter = `blur(${rBlur.value}px) brightness(${rBrightness.value}%) contrast(${rContrast.value}%) grayscale(${rGrayscale.value}%) hue-rotate(${rHueRotate.value}deg) invert(${rInvert.value}%) opacity(${rOpacity.value}%) saturate(${rSaturate.value}%) sepia(${rSepia.value}%)`;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    podpisy[3].textContent = `Poziom szarości (%): ${rGrayscale.value}%`;
})
const rHueRotate = document.getElementById("rHueRotate")
rHueRotate.addEventListener("input", () => {
    img.style.filter = `blur(${rBlur.value}px) brightness(${rBrightness.value}%) contrast(${rContrast.value}%) grayscale(${rGrayscale.value}%) hue-rotate(${rHueRotate.value}deg) invert(${rInvert.value}%) opacity(${rOpacity.value}%) saturate(${rSaturate.value}%) sepia(${rSepia.value}%)`;
    ctx.filter = `blur(${rBlur.value}px) brightness(${rBrightness.value}%) contrast(${rContrast.value}%) grayscale(${rGrayscale.value}%) hue-rotate(${rHueRotate.value}deg) invert(${rInvert.value}%) opacity(${rOpacity.value}%) saturate(${rSaturate.value}%) sepia(${rSepia.value}%)`;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    podpisy[4].textContent = `Obrót odcieniu (°): ${rHueRotate.value}%`;
})
const rInvert = document.getElementById("rInvert")
rInvert.addEventListener("input", () => {
    img.style.filter = `blur(${rBlur.value}px) brightness(${rBrightness.value}%) contrast(${rContrast.value}%) grayscale(${rGrayscale.value}%) hue-rotate(${rHueRotate.value}deg) invert(${rInvert.value}%) opacity(${rOpacity.value}%) saturate(${rSaturate.value}%) sepia(${rSepia.value}%)`;
    ctx.filter = `blur(${rBlur.value}px) brightness(${rBrightness.value}%) contrast(${rContrast.value}%) grayscale(${rGrayscale.value}%) hue-rotate(${rHueRotate.value}deg) invert(${rInvert.value}%) opacity(${rOpacity.value}%) saturate(${rSaturate.value}%) sepia(${rSepia.value}%)`;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    podpisy[5].textContent = `Obrócenie koloru (%): ${rInvert.value}%`;
})
const rOpacity = document.getElementById("rOpacity")
rOpacity.addEventListener("input", () => {
    img.style.filter = `blur(${rBlur.value}px) brightness(${rBrightness.value}%) contrast(${rContrast.value}%) grayscale(${rGrayscale.value}%) hue-rotate(${rHueRotate.value}deg) invert(${rInvert.value}%) opacity(${rOpacity.value}%) saturate(${rSaturate.value}%) sepia(${rSepia.value}%)`;
    ctx.filter = `blur(${rBlur.value}px) brightness(${rBrightness.value}%) contrast(${rContrast.value}%) grayscale(${rGrayscale.value}%) hue-rotate(${rHueRotate.value}deg) invert(${rInvert.value}%) opacity(${rOpacity.value}%) saturate(${rSaturate.value}%) sepia(${rSepia.value}%)`;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    podpisy[6].textContent = `Widoczność (%): ${rOpacity.value}%`;
})
const rSaturate = document.getElementById("rSaturate")
rSaturate.addEventListener("input", () => {
    img.style.filter = `blur(${rBlur.value}px) brightness(${rBrightness.value}%) contrast(${rContrast.value}%) grayscale(${rGrayscale.value}%) hue-rotate(${rHueRotate.value}deg) invert(${rInvert.value}%) opacity(${rOpacity.value}%) saturate(${rSaturate.value}%) sepia(${rSepia.value}%)`;
    ctx.filter = `blur(${rBlur.value}px) brightness(${rBrightness.value}%) contrast(${rContrast.value}%) grayscale(${rGrayscale.value}%) hue-rotate(${rHueRotate.value}deg) invert(${rInvert.value}%) opacity(${rOpacity.value}%) saturate(${rSaturate.value}%) sepia(${rSepia.value}%)`;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    podpisy[7].textContent = `Saturacja (%): ${rSaturate.value}%`;
})
const rSepia = document.getElementById("rSepia")
rSepia.addEventListener("input", () => {
    img.style.filter = `blur(${rBlur.value}px) brightness(${rBrightness.value}%) contrast(${rContrast.value}%) grayscale(${rGrayscale.value}%) hue-rotate(${rHueRotate.value}deg) invert(${rInvert.value}%) opacity(${rOpacity.value}%) saturate(${rSaturate.value}%) sepia(${rSepia.value}%)`;
    ctx.filter = `blur(${rBlur.value}px) brightness(${rBrightness.value}%) contrast(${rContrast.value}%) grayscale(${rGrayscale.value}%) hue-rotate(${rHueRotate.value}deg) invert(${rInvert.value}%) opacity(${rOpacity.value}%) saturate(${rSaturate.value}%) sepia(${rSepia.value}%)`;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    podpisy[8].textContent = `Sepia (%): ${rSepia.value}%`;
})