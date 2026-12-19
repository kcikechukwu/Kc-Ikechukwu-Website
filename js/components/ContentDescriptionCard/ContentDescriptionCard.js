import { ImgZoom } from "../imageZoom/ImageZoom.js";
import { Button } from "../Button/Button.js";

export function ContentDescriptionCard({ imageUrl, h1Text, pText, button }={}) {
    return `
    <article class="contentDescriptionCard reveal">
        ${ImgZoom({ imageUrl })}

        <div class="texts">
            <h3>${h1Text}</h1>
            <p>${pText}</p>
            ${Button(button || {})}
        </div>
    </article>
    `;
}