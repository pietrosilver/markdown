const input = document.getElementById("editor");
const vizualizer = document.getElementById("preview");
const editorBtn = document.getElementById("editor-btn");
const previewBtn = document.getElementById("preview-btn");
const editorWrapper = document.getElementById("editor-wrapper");
const previewWrapper = document.getElementById("preview-wrapper");
const editorContainer = document.getElementById("editor-area");
const previewContainer = document.getElementById("preview-container");
const firstIcon = document.getElementById("first-icon");
const secondIcon = document.getElementById("second-icon");


//Observa alterações e remove a resize do textarea//
const observer = new MutationObserver(() => {

   if(input.classList.contains("full-view")) {
    input.style.resize = "none";
   }else {
    input.style.resize = "vertical";
   }

});

observer.observe(editorContainer, {
  attributes:true,
  attributeFilter: ["class"]
});

// Regex para detectar possível javascript//
const regexJs = /\b(function|const|let|var|if|else|for|forEach|while|switch|break|return|try|catch|true|false|null|undefined|document)\b/gi;

// Regex para possível css//
const regexCss = /\b(main|h[1-6]|font-size|padding|margin|position|display|flex|grid|background|color|width|height|border|px|box-shadow)\b/g;
const regexCssKeyword = /\b([a-z]+)\b/;

document.addEventListener("DOMContentLoaded", () => {

 input.value = "# Welcome to my markdown! I am Miquéias, front-end developer \n ## I am 20 years old \n *** \n ### What this editor can do? \n *** \n he can make the text **bold**...\n  \nAlso he can make\n >Block quotes \n  \nHe can render [links](https://www.linkedin.com/in/miqueias-malavazi-lima-8067502b1/) \n \nHe can render code: \n  \n``` \nfunction example() {\n if(!defaultMessage) {\n return message; \n } \n} \n``` \n in a code block he can render html \n```\n<div class='my-div'></div> \n``` \n and css too \n ``` \n p { \n font-size:10px; \n } \n ``` \n*** \n we have lists too \n  \n - like this \n   - with different indentations \n 1. numbered lists too \n    1. with the same logic \n *** \n we render images too \n \n![walpaper-image](https://blog.hubdodesenvolvedor.com.br/wp-content/uploads/2024/03/capa-linguagens-em-alta.jpg)\n  \n ## This is a simple markdown who i made, i made using pure html, sass and javascript.";
 vizualizer.innerHTML = marked.parse(input.value);

 const code = document.querySelectorAll("code");
  
   const setLanguage = (el) => {

  
    const codeLangHtmlOpenTags = el.textContent.includes("<") && el.textContent.includes(">");
    const codeLangHtmlCloseTags = el.textContent.includes("</") || el.textContent.includes("/>");
    const firstChar = el.textContent.charAt(0)
    const codeTxt = el.textContent;
   

    if(codeTxt.match(regexJs)) {
      el.classList.add("language-javascript");
    }else{
      console.log("I can't understand what the language is.");
    }

    if(codeLangHtmlOpenTags || codeLangHtmlCloseTags) {
      el.classList.add("language-html");
    }else {
      console.error("I can't understand what the language is.");
    }
   
  if(".#-".includes(firstChar) || codeTxt.match(regexCss) || codeTxt.match(regexCssKeyword) && codeTxt.includes("{") && codeTxt.includes("}")) {
    el.classList.add("language-css");
  }else{
    console.error("I can't understand what the language is.");
  }
  }

   code.forEach((el) => {
   console.log(el.textContent);
   setLanguage(el);
}); 

vizualizer.querySelectorAll("pre code").forEach((el) => Prism.highlightElement(el));
});


editorBtn.addEventListener("click", (e) => {
e.preventDefault();

previewContainer.classList.toggle("hidden");
input.classList.toggle("full-view");
input.style.height = "";
editorContainer.classList.toggle("full-view");
firstIcon.classList.toggle("fa-compress");
firstIcon.classList.toggle("fa-arrows-alt");
});

previewBtn.addEventListener("click", (e) => {
e.preventDefault();

editorContainer.classList.toggle("hidden");
editorWrapper.classList.toggle("hidden")
previewContainer.classList.toggle("preview-full");
secondIcon.classList.toggle("fa-compress");
secondIcon.classList.toggle("fa-arrows-alt");
});


input.addEventListener("input", () => {
 vizualizer.innerHTML = marked.parse(input.value);

   const code = document.querySelectorAll("code");

   const setLanguage = (el) => {
     

    const codeLangHtmlOpenTags = el.textContent.includes("<") && el.textContent.includes(">");
    const codeLangHtmlCloseTags = el.textContent.includes("</") || el.textContent.includes("/>");
    const firstChar = el.textContent.charAt(0)
    const codeTxt = el.textContent;
   

    if(codeTxt.match(regexJs)) {
      el.classList.add("language-javascript");
    }else{
      console.log("I can't understand what the language is.");
    }

    if(codeLangHtmlOpenTags || codeLangHtmlCloseTags) {
      el.classList.add("language-html");
    }else {
      console.error("I can't understand what the language is.");
    }
   
  if(".#-".includes(firstChar) || codeTxt.match(regexCss) || codeTxt.match(regexCssKeyword) && codeTxt.includes("{") && codeTxt.includes("}")) {
    el.classList.add("language-css");
  }else{
    console.error("I can't understand what the language is.");
  }
  }

   code.forEach((el) => {
   console.log(el.textContent);
   setLanguage(el);
});   
 vizualizer.querySelectorAll("pre code").forEach((el) => Prism.highlightElement(el));
});


