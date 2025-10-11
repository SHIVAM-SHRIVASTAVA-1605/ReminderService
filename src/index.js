const express = require('express');
const bodyParser = require('body-parser');

const jobs = require('./utils/job');

const TicketController = require('./controllers/ticket-controller');

const {PORT} = require('./config/serverConfig');

const { createChannel } = require('./utils/messageQueue');

// const {sendBasicEmail} = require('./services/email-services');

const setUpAndStartServer = async () => {
    const app = express();
    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({extended: true}));

    app.post('/api/v1/tickets', TicketController.create);

    // const channel = await createChannel();

    app.listen(PORT, () => {
        console.log(`Server started on ${PORT}`);
        // jobs();
        // sendBasicEmail(
        //     'support@admin.com',
        //     'abc@email.com',
        //     'This is a testing email',
        //     'Hey, how are you, I hope you like the support'
        // );
        
    });
}

setUpAndStartServer();