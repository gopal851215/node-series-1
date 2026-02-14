const express =require('express');
const app =express();
const path =require('path');
const usermodel = require('./models/user');
app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));


app.use(express.static(path.join(__dirname, "public")));

app.get('/',(req,res)=>{
res.render('index');
})
app.post('/create', async (req, res) => {
    const { name, email, image } = req.body;

    await usermodel.create({
        name,
        email,
        image
    });

    res.redirect('/read');   // better redirect to read page
});



app.get('/read',async(req,res)=>{
let users = await usermodel.find();
res.render("read",{users});
})
app.get('/delete/:id',async(req,res)=>{
    let id = req.params.id;
    await usermodel.findByIdAndDelete(id);
    res.redirect('/read');  
})
app.get('/edit/:id',async(req,res)=>{
    let id = req.params.id;
    let user = await usermodel.findById(id);
    res.render("edit",{user});
})
// Update User
app.post('/update/:id', async (req, res) => {
    const { name, email, image } = req.body;

    await usermodel.findByIdAndUpdate(req.params.id, {
        name,
        email,
        image
    });

    res.redirect('/read');
});

app.listen(3000,()=>{
    console.log("Server is running on port 3000" );
})
