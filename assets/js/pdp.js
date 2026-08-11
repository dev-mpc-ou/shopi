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

function main() {
    initEvent()
}

document.addEventListener("DOMContentLoaded", main) 