const express=require("express");


const app = express();
const PORT = 8000;

app.use(express.json());

let users = [
    {
        id: 1,
        name: "ashif",
        email: "ashifh@gmail.com"
    },
     {
        id: 2,
        name: "saif",
        email: "saif@gmail.com"
    }
    

];




app.get('/',(req,res) => {
    res.send("welcome to my home page  CRUD API is running")
});

// view all user
app.get("/api/users", (req, res) => {
    res.json(users)
});
//view one user

app.get("/api/users/:id", (req,res) =>{
    const id = Number(req.params.id);

    const user = users.find(user => user.id ===id);

    if (!user){
        return res.status(404).json({
            message: "user not found"
        });
    }
    res.json(user);
});
//create user
app.post("/api/users", (req, res) =>{
    const {name, email}  = req.body;
    const newUser = {
        id: users.length +1,
        name: name,
        email: email
    };
    users.push(newUser);
    res.status(201).json({
        message: "User created successfully",
        user: newUser
    });

});
//update user

app.put("/api/users/:id", (req, res) => {
    const id = Number(req.params.id);

    const user = users.find(user => user.id ===id);
    if(!user){
        return res.status(404).json({
            message: "user not found"
        });
    }
    user.name = req.body.name;
    user.email = req.body.email;

    res.json(user)
});
//delete
app.delete("/api/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const userIndex = users.findIndex(user => 
        user.id ===id
    );
    if(userIndex === -1) {
        return res.status(404).json({
            message: "user not found"
        });
    }
    users.splice(userIndex, 1);
    res.json({
        message: "user deleted successfully"
    });
});


 app.listen(PORT, () => {
        console.log(`Server runing at http://localhost:${PORT}`);
    });
