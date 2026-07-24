const fs = require('fs');

async function globalSetup() {

    if (!fs.existsSync('auth')) {
        fs.mkdirSync('auth');
    }

    const storageState = {
        cookies: [],
        origins: []
    };

    fs.writeFileSync('auth/storageState.json',JSON.stringify(storageState, null, 2));
    console.log('Storage state placeholder created');
}

module.exports = globalSetup;