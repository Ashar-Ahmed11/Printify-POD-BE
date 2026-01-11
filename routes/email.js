const express = require('express')
const router = express.Router()
const nodemailer = require('nodemailer')

router.post('/', async(req, res) => {
  const transporter = nodemailer.createTransport({
    host: 'smtpout.secureserver.net',
    port: 465,          // SSL port
    secure: true,       // true for port 465
    auth: {
      user: 'info@metatech-official.com', // your GoDaddy email
      pass: 'karachi2020'  // email password or app password
    }
  });
  
  // Example mail options
  const mailOptions = {
    from: '"Metatech Official" <info@metatech-official.com>',
    to: 'metatech674@gmail.com',
    subject: 'Test Email from Nodemailer',
    text: 'Hello! This is a test email from express server using GoDaddy Professional Email',
    html: '<b>Hello! This is a test email from express server using GoDaddy Professional Email</b>'
  };
  
  // Send email
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      return console.log('Error:', error);
    }
    res.send('Message sent:');
  });


})


module.exports = router