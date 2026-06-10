const { app, BrowserWindow } = require('electron');


function crearVentana() {
    const ventanaPrincipal = new BrowserWindow({
        width: 1000,
        height: 700,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    ventanaPrincipal.loadFile('index.html');
}
