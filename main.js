const { Client } = require("pg");
const express = require('express')
const app = express();
app.use(express.json());
const client = new Client({
  host: "localhost",
  user: "postgres",
  port: 5432,
  password: "system",
  database: "learning",
});

async function connectDB() {
  try {
    await client.connect();
    console.log("Connected to PostgreSQL");
  } catch (err) {
    console.error("Connection error", err.stack);
  }
}

connectDB();

 // ADDING NEW DATA TO TABLE
app.post('/add', (req, res) => {
    const { name, id } = req.body;
    
    // console.log( `${name} , ${id} from postman`)
    const insert_query = 'INSERT INTO student (name,id) VALUES($1 ,$2)';
    client.query(insert_query, [name, id], (error, result) => {
        if (error) {
            res.send(err)
        } else {
            console.log(result);
            res.send("added to db");
        }
    })
})
// FETCHING ALL ROWS 
app.get('/tabledata', (req,res) => {
    const fetchQuery = 'SELECT * FROM student';
    client.query(fetchQuery, (err, response) => {
        if (err) {
            res.send(err)
        } else {
            res.send(response.rows)
        }
    })
})


// FETCHING ROWS BY SPECIFIC ID
app.get('/tabledata/:id', (req, res) => {
    const id = req.params.id;
    const fetchQuery = 'SELECT * FROM STUDENT WHERE id = $1';
    client.query(fetchQuery,[id], (err, result) => {
        if (err) {
            res.send(err);
            console.log(err)

        } else {
            if (result.rowCount === 0) {
               res.send('No id found')
            } else {
                res.send(result.rows)
           }
        }
    })
})

app.put('/update', (req, res) => {
    const { name ,id } = req.body;
    const updateQuery = 'UPDATE student  SET name = $1 WHERE id =$2';
    client.query(updateQuery, [name, id], (err,result) => {
        if (err) {
            res.send(err)
        }        
        else {
            res.send('updated');
            
        }
    })
})

app.delete('/delete/:id', (req, res) => {
    const id = req.params.id;
    const deleteQuery = 'DELETE FROM student WHERE id = $1'
    client.query(deleteQuery, [id], (err, result) => {
        if (err) {
            res.send(err)
        } else {
            res.send('Deleted...')
        }
    })
})


const PORT = 3000;
app.listen(PORT, () => {
    console.log('running on 3000')
})