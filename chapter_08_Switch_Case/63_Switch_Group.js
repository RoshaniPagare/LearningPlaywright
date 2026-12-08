let browser = "Brave";

switch (browser) {
    case "chrome":
    case "Opera":
    case "Edge":
    case "Brave":
        console.log("Chromium Project!");
        break;

    case "Firefox":
        console.log("Mozilla Browser");
        break;

    case "Safari":
        console.log("Apple Browser- uses JavaScriptcore Engine");
        break;

    default:
        console.log("Unknown browser - Manual Testing needed");


}