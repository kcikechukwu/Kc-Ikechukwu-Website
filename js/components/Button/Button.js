export function Button({url, className, content}={}){
 return `
    <a href="${url}" class="btn ${className}">${content}</a>
 `;
}

