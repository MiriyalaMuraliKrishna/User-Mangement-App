const express = require('express');
const cors = require('cors');
const fs = require('fs')
const path = require('path');
const {profile} = require('./profile')


const port = 5002;
const app = express();

app.use(express.json())
app.use(cors())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


const pathname = path.join(__dirname, 'JSON/users.json');


// Reading response from client
app.post('/', function (req, res) {
    const { name, email, statusme, joined, role } = req.body ?? {};
 
    if (!name || !email || !statusme || !joined || !role) {
        return res.status(400).send('fields are required')
    }
    const user = { id: Date.now(), name, email, statusme, joined, role }
    console.log(user, 'tes1')
    // Reading existing users
    fs.readFile(pathname, 'utf-8', function (err, data) {
         if (err) {
            return res.status(500).send('File reading failed');
         }
        const users = JSON.parse(data);


        users.unshift(user)
        // unshift means adding new user at begining of the array
        // write new users at top most level
        
        fs.writeFile(pathname, JSON.stringify(users, null, 2), function (err) {
             if (err) {
               return res.status(500).send('File writing failed');
           }
           res.status(200).json(users)
       })
    })
})

// sending response to client
app.get('/', function (req, res) {
    fs.readFile(pathname, 'utf-8', function (err, data) {
        if(err) return
        res.status(200).send(JSON.parse(data))
    })
})

// deleting a user by id
app.delete('/:id', function (req, res) {
    const id = Number(req.params.id);
  
    fs.readFile(pathname, 'utf-8', function (err, data) {
        if (err) return res.status(500).send('File reading failed');
        const users = JSON.parse(data);
        const remaining = users.filter((u) => u.id !== id);
        if (remaining.length === users.length) {
            return res.status(404).send('User not found');
        }
        fs.writeFile(pathname, JSON.stringify(remaining, null, 2), function (err) {
            if (err) return res.status(500).send('File writing failed');
            res.status(200).json(remaining);
        })
    })
})

profile(app, port)
console.log(profile)

app.listen(port, () => {
    console.log(`Server is runnig on ${port}`)
})


