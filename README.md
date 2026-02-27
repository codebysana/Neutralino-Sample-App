# Neutralinojs GSoC 2026 – Sample Application

This repository contains a small desktop application built with **Neutralinojs** to demonstrate the usage of multiple native APIs as part of the **Google Summer of Code (GSoC) 2026** contributor onboarding process.

---

## Project Purpose

The purpose of this application is to showcase the ability to use Neutralinojs as an application developer, interact with its native APIs, and create a working desktop app.  
This sample app demonstrates:

- Accessing application configuration
- Retrieving OS information and environment variables
- Creating files using the native filesystem API
- Displaying native message dialogs

---

## Implemented Native APIs

This project uses the following **Neutralinojs native APIs**:

- `Neutralino.app.getConfig()` – retrieves app configuration including name and version  
- `Neutralino.os.getEnv("USERNAME")` – retrieves the current user name  
- `Neutralino.filesystem.writeFile()` – creates a file from the app  
- `Neutralino.os.showMessageBox()` – shows a native message dialog

---

## Application Features

1. **Show App & OS Info** – Displays app name, version, OS name, and username  
2. **Create File Using Native API** – Creates a `sample.txt` file in the app directory  
3. **Show Native Notification** – Displays a native message box using the OS API

---

## Project Structure

```
gsoc-neutralino-sample
 ├─ neutralino.config.json
 ├─ resources/
 │    ├─ index.html
 │    └─ js/
 │         └─ main.js
 └─ README.md
 ```
 
## How to Run the Project
Prerequisites

 - Node.js (latest LTS recommended)
 - Neutralinojs CLI

# Install Neutralinojs CLI
```Bash
npm install -g @neutralinojs/neu
```

# Run the Application

From the project root:
```Bash
neu run
```

Click the buttons in the app window to test the features.

# Screens / Usage 
 - Show App & OS Info: Click to display application name, version, OS name, and username

 - Create File Using Native API: Click to create a sample.txt file

 - Show Native Notification: Click to display a native message dialog

# Permissions

The app uses the following native API permissions, defined in neutralino.config.json:

```JSON
"nativeAllowList": [
  "app.getConfig",
  "os.getEnv",
  "filesystem.writeFile",
  "os.showMessageBox"
]
```

# Author:

Sana Younas
GitHub: https://github.com/codebysana

Discord: codebysana

# Notes:

This project is intentionally small and focused to demonstrate usage of multiple Neutralinojs APIs.

It fulfills the GSoC 2026 contributor onboarding requirement to create a sample app using native APIs.

Always restart the app after modifying neutralino.config.json to apply permission changes.