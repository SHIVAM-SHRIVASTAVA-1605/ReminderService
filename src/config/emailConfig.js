const nodemailer = require('nodemailer');

const { EMAIL_ID, EMAIl_PASS } = require('./serverConfig');

const sender =  nodemailer.createTransport({
    service: 'Gmail',
    auth: {
        user: EMAIL_ID,
        pass: EMAIl_PASS,
    }
});

module.exports = sender;