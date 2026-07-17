const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(bodyParser.json());

mongoose.connect(
  "mongodb://sangeetha:devopslab1234@ac-y3hwr1j-shard-00-00.1wkfyyr.mongodb.net:27017,ac-y3hwr1j-shard-00-01.1wkfyyr.mongodb.net:27017,ac-y3hwr1j-shard-00-02.1wkfyyr.mongodb.net:27017/?ssl=true&replicaSet=atlas-tdhald-shard-0&authSource=admin&appName=Cluster0"
)
.then(() => console.log("MongoDB Atlas Connected"))
.catch(err => {
  console.error("MongoDB Error:");
  console.error(err);
});

const itemRoutes = require('./routes/itemRoutes');

app.use('/api/items', itemRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));