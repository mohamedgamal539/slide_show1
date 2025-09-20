let allSliderImages = document.querySelectorAll(".image");
let nextBtn = document.querySelector("#next");
let previousBtn = document.querySelector("#prev");
let generateBtn = document.getElementById("generate");

let counter = 0;

generateBtn.addEventListener('click', function () {
    window.location.reload();
});

nextBtn.addEventListener('click', function () {
    ++counter;
    if (counter < 4) {
        movingImages();

    } else {
        counter = 0;
        movingImages();
    }
});

previousBtn.addEventListener('click', function () {
    --counter;
    if (counter >= 0) {
        movingImages();
    } else {
        counter = allSliderImages.length - 1;
        movingImages();
    }
});

function movingImages () {
    allSliderImages.forEach(function (image, index) {
        image.style.left = `${(index - counter) * 100}%`;
    });
}