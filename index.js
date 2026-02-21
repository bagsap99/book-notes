import express from "express";
import pg from "pg";
import env from "dotenv";

const app = express();
const port = 3000;
// Middleware
app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));
app.set("view engine", "ejs");

env.config();

// Database connection
const db = new pg.Client({
    user: "postgres",
    host: "localhost",
    database: "book_notes",
    password: process.env.DB_PASSWORD,
    port: 5432,
});
db.connect();

// GET all books and sorting
app.get("/", async (req, res) => {
    const sort = req.query.sort || "date_read";
    try{
        const result = await db.query(`SELECT * FROM books ORDER BY ${sort} DESC`);
        res.render("index", { books: result.rows, sort });
    }catch(err){
        console.log(err);
        next(err);
    }
});
// GET add form
app.get("/add", (req, res) => {
    res.render("add");
});
// POST add new book
app.post("/add", async (req, res)=>{
    const { title, author, rating, date_read, notes, isbn } = req.body;
    try{
        await db.query("INSERT INTO books (title, author, rating, date_read, notes, isbn) VALUES ($1, $2, $3, $4, $5, $6)", [title, author, rating, date_read, notes, isbn]);
        res.redirect("/");
    }catch(err){
        console.log(err);
        next(err);
    }
});
// GET edit form
app.get("/edit/:id", async (req, res) => {
    try{
        const result = await db.query("SELECT * FROM books WHERE id = $1", [req.params.id]);
        res.render("edit", {book: result.rows[0]});
    }catch(err){
        console.log(err);
        next(err);
    }
});
// POST edit book
app.post("/edit/:id", async (req, res)=>{
    const { title, author, rating, date_read, notes, isbn } = req.body;
    try{
        await db.query(
        "UPDATE books SET title=$1, author=$2, rating=$3, date_read=$4, notes=$5, isbn=$6 WHERE id=$7",
        [title, author, rating, date_read, notes, isbn, req.params.id]
        );
        res.redirect("/");
    }catch(err){
        console.log(err);
        next(err);
    }
});
// POST delete book
app.post("/delete/:id", async (req, res)=>{
    try{
        await db.query("DELETE FROM books WHERE id = $1", [req.params.id]);
        res.redirect("/");
    }catch(err){
        console.log(err);
        next(err);
    }
});

// 404 handler
app.use((req, res) => {
  res.status(404).send("Page not found");
});

// Global error handler
app.use((err, req, res, next)=>{
    console.error(err.catch);
    res.status(500).send("Something went wrong");
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});