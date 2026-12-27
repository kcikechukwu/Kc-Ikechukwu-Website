import { ImgZoom } from "../imageZoom/ImageZoom.js";
import { Button } from "../Button/Button.js";

export function ContentDescriptionCard({ imageUrl, imageAlt, h1Text, pText, button }={}) {
    return `
    <article class="contentDescriptionCard reveal">
        ${ImgZoom({ imageUrl, imageAlt })}

        <div class="texts">
            <h3>${h1Text}</h3>
            <p>${pText}</p>
            ${Button(button || {})}
        </div>
    </article>
    `;
}