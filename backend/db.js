const mysql = require("mysql2");

const connection = mysql.createConnection({

    host: "localhost",

    user: "root",

    password: "Data@496",

    database: "unieventhub"

});

connection.connect((err) => {

    if (err) {

        console.log("Database Connection Failed");
        console.log(err);

    } else {

        console.log("MySQL Connected");

    }

});

module.exports = connection;