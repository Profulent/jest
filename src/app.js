import express from 'express';


const app = express();



app.post("/register", (req, res) => {

  const { username, email, password } = req.body
})

export default app;