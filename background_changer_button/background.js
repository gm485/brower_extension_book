console.log("In background");

function injectedFunction() {
    console.log("changing color");
    document.body.style.backgroundColor = "red"
}

chrome.action.onClicked.addListener((tab) => {
    chrome.scripting.executeScript({
        target: {tabId: tab.id},
        func: injectedFunction,
    })
})