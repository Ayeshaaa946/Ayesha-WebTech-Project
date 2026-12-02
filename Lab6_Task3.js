
let heading = document.querySelector("h1");
console.log(heading.tagName);

let desc = document.getElementById("desc");
let text = desc.innerText;
desc.innerText = text + " Updated using innerText";

let skills = document.getElementById("skills");
skills.innerHTML = `
<ul>
    <li>JavaScript</li>
    <li>Python</li>
</ul>
`;

let para = document.createElement("p");
para.textContent = "This is <b>bold</b> text.";
document.body.appendChild(para);
