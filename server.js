const exp = require('express');
const path = require('path');

const app = exp();
const port = 3001;

app.use(exp.urlencoded({ extended: true }));
app.use(exp.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "welcome.html"));
});

app.post("/submit", (req, res) => {
    const name = req.body.username;
    res.redirect(`/greeting.html?name=${encodeURIComponent(name)}`);
});

app.listen(port, () => {
    console.log(`Server Start At Port: ${port} http://localhost:${port}`);
});