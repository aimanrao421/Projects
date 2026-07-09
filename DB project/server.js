const oracledb = require('oracledb');
const express = require('express');
const app = express();

async function run() {
  let connection;
  try {
    connection = await oracledb.getConnection({
      user: "school_admin",
      password: "password123",
      connectString: "localhost/xe" // Aapka Oracle connection string
    });
    console.log("Oracle se connection ho gaya!");
  } catch (err) {
    console.error(err);
  }
}
run();

// Yahan aap API banayenge jo frontend ko data degi
app.get('/students', async (req, res) => {
    // SQL Query yahan chalegi: SELECT * FROM Students
});

app.listen(3000, () => console.log("Server running on port 3000"));