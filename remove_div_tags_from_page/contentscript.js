console.log("in contentscript.js");

console.log("attemtping to remove element");
const ad = document.querySelector("#dfp-ad-top");

console.log(ad);
if (ad){
    ad.remove()
    console.log("ad removed ");
}else {
    console.log("ad not found");
}

const newTop = document.querySelector("#masthead-bar-one");

if (newTop){
    newTop.appendChild(
        document.createTextNode("we got rid of the ad")
    );
}
