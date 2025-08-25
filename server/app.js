import express from "express";

const app = express();

const PORT = 5005;

// Define a simple route.

app.get('/', (req,res) => {
    res.send('Hello world');
});

app.get('/Register', (req,res) => {
    res.send('This is an register page');
});

app.get('/user/:username',(req,res) =>{
    const username = req.params.username;
    res.send(`Welcome ${username}`)
})

// /search ? keyword = epxress
app.get('/search',(req,res) =>{
    const keyword = req.query.keyword;
    res.send(`Searching for ${keyword}`)
})

app.listen (PORT, () => {
    console.log(`server is running on http://localhost:$(PORT)`);
});