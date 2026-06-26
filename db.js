  
  const mysql = require("mysql2");
  const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "imayaarun@2023",
  database: "college"
});

connection.connect((err) => {
  if (err) {
    console.log("Connection Failed");
    console.log(err);
  } else {
    console.log("MySQL Connected");
  }
});

module.exports = connection;