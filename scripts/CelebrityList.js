import { getCelebrities } from "./database.js"

const celebrities = getCelebrities()

export const Celebrities = () => {
    let html = "<ol>"

    for (const celebrity of celebrities) {
        html += `<li 
                    data-id="${celebrity.id}" 
                    data-type="celebrity"
                    data-name="${celebrity.name}"
                    data-sport="${celebrity.sport}"
                    id="star--${celebrity.id}">
                    ${celebrity.name}
                </li>`
    }

    html += "</ol>"
    return html
}

// When name is clicked, it should display their sport
document.addEventListener(
    "click",
    (clickEvent) => {
        const celebrityClicked = clickEvent.target
            if (celebrityClicked.dataset.type === "celebrity") {
                window.alert(`${celebrityClicked.dataset.name} is a ${celebrityClicked.dataset.sport} star`)
        }
    }
)


