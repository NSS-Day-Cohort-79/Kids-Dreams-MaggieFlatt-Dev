import { getChildren } from "./database.js"

const children = getChildren()

export const Kids = () => {
    let html = "<ol>"

    for (const child of children) {
        html += `<li 
        data-id="${child.id}" 
        data-type="child" 
        data-name="${child.name}"
        data-wish="${child.wish}"
        >${child.name}
        </li>`
    }

    html += "</ol>"
    return html
}

// When clicked, it should display their wish
document.addEventListener(
    "click",
    (clickEvent) => {
        const kidClicked = clickEvent.target
        if (kidClicked.dataset.type === "child"){
            window.alert(`${kidClicked.dataset.name}'s wish is ${kidClicked.dataset.wish}`)
        }
    }
)