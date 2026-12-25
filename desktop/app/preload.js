const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("desk", {
  print: () => ipcRenderer.invoke("desk:print")
});
