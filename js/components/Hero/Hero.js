import { Button } from "../Button/Button.js";
import { brandButton } from "../brandButton/BrandButton.js";
import { badge } from "../Badge/Badge.js";
import { Stats } from "../Stats/Stats.js";
import { ImgZoom } from "../imageZoom/ImageZoom.js";

export function Hero({Badge, className, heading, description, info, button, button2, 
  imgZoom, stats1, stats2, stats3}={}) {
    return `
        <section class="hero ${className}">

          <div class="textSec">

            ${badge(Badge)}

            <h1> ${heading} </h1>
            <p class="description">
              ${description}
              <span>${info}</span>
            </p>

            <div class="button-container">
             ${Button(button || {})}
             ${brandButton(button2 || {})}
            </div>

            <div class="stats-container">
              ${Stats(stats1)}
              ${Stats(stats2)}
              ${Stats(stats3)}
            </div>

          </div>

         ${ImgZoom(imgZoom)}

        </section>
    `;
}
