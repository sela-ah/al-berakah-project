const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("berakah", {
  load: () => ipcRenderer.invoke("load"),
  save: (txt) => ipcRenderer.invoke("save", txt),
  openFolder: () => ipcRenderer.invoke("openFolder"),
  getAutoStart: () => ipcRenderer.invoke("getAutoStart"),
  setAutoStart: (on) => ipcRenderer.invoke("setAutoStart", on),
  excelFolder: () => ipcRenderer.invoke("excelFolder"),
  excelPick: () => ipcRenderer.invoke("excelPick"),
  excelOff: () => ipcRenderer.invoke("excelOff"),
  excelWrite: (data) => ipcRenderer.invoke("excelWrite", data),
  saveFile: (name, data) => ipcRenderer.invoke("saveFile", name, data)
});
