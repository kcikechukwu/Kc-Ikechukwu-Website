export function ImgZoom({imageUrl, imageAlt}={}) {
    return`
   <div class="image-box">
     <img src="${imageUrl}" alt="${imageAlt}">
   </div>
    `;
}