import { brandButton } from "../brandButton/BrandButton.js" 

export function contactSection({ heading, description, button }={}) {
    return `
<section class="contactSection" id="contact">
    <div class="contactTexts">
        <h1>${heading}</h1>
        <p>${description}</p>
        ${brandButton(button)}
    </div>
</section>
`;
}