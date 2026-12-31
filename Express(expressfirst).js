const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello, World I am The Get method!');
});

app.post('/', (req, res) => {
  res.send('Hello, World I am The Post method!');
});


const port =3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
