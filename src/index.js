const express = require('express');
const bodyParser = require('body-parser');

const {PORT} = require('./config/serverConfig');

const {sendBasicEmail} = require('./services/email-services');

const setUpAndStartServer = () => {
    const app = express();
    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({extended: true}));

    app.listen(PORT, () => {
        console.log(`Server started on ${PORT}`);

        sendBasicEmail(
            'support@admin.com',
            'abc@email.com',
            'This is a testing email',
            'Hey, how are you, I hope you like the support'
        );
    });
}

setUpAndStartServer();