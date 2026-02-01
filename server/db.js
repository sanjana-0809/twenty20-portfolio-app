const mongoose = require("mongoose");

mongoose.connect(
 "mongodb+srv://ghatgesanjana0809_db_user:sanz2004@cluster0.tm0vymm.mongodb.net/portfolioDB"
)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));
