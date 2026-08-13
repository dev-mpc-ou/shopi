function initEvent() {
    const selectGroups = document.querySelectorAll(".select-group")

    selectGroups.forEach((element, index) => {
        const selectBtns = element.querySelectorAll(".select-btn")
        selectBtns.forEach((e, i) => {
            e.onclick = () => {
                if (e.classList.contains("checked")) {
                    e.classList.remove("checked")
                } else {
                    selectBtns.forEach((ee, ii) => {
                        ee.classList.remove("checked")
                    })
                    e.classList.add("checked")
                }
            }
        })
    })
}

const previewImage = document.querySelector(".preview-image img");
const thumbnails = document.querySelectorAll(".image-list-item img");

function updatePreviewImage() {
    thumbnails.forEach((thumbnail) => { 
        thumbnail.addEventListener("mouseover",  () => {
            previewImage.src = thumbnail.src
        });
    });
}

function main() {
    initEvent();
    updatePreviewImage();
}

document.addEventListener("DOMContentLoaded", main) 