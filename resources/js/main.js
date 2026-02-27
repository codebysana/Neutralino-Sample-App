console.log("main.js loaded");

let output = null;

Neutralino.init();

Neutralino.events.on("ready", () => {
  output = document.getElementById("output");
});

async function showAppInfo() {
  try {

    if (!output) return;

    const config = await Neutralino.app.getConfig(); // app config
    const username = await Neutralino.os.getEnv("USERNAME"); // env variable

    output.textContent =
      "App Name: " + config.applicationName + "\n" +
      "App Version: " + config.version + "\n\n" +
      "OS Name: " + NL_OS + "\n" +
      "Username: " + username;

  } catch (e) {
    console.error(e);
    output.textContent = e.message || String(e);
  }
}

async function createFile() {
  try {

    if(!output) return;

    const content =
      "This file was created using Neutralino filesystem API.";

    await Neutralino.filesystem.writeFile(
      "sample.txt",
      content
    );

    output.textContent =
      "File 'sample.txt' created successfully.";

  } catch (e) {
    console.error(e);
    output.textContent = e.message || JSON.stringify(e);
  }
}

async function showNotification() {
  try {

    if(!output) return;

    await Neutralino.os.showMessageBox(
      "Neutralino GSoC Sample",
      "This is a native message box created using Neutralino OS API",
      "OK",
      "INFO"
    );

    output.textContent =
      "Native dialog shown successfully.";

  } catch (e) {
    console.error(e);
    output.textContent = e.message || String(e);
  }
}