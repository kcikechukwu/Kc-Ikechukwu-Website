export function Stats({className, Heading, subHeading}={}) {
    return`
    <div class="stats ${className}">
      <h2>${Heading}</h2>
      <p>${subHeading}</p>
    </div>
    `;
}