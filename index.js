import express from "express"

const app = express(); // express ko call kr k variable ma store kya ....taky is k features use kr skyn
const Port = 1225


// create server
app.listen(Port,(req,res) => {
    console.log(`Server is running at ${Port}`);
})


// "use" express ka package hy..or ye middle wear hy...hum jo data array ma bhejyn gy ye usko json ma change krta hy
// agr hum ye middle wear use nhi kryn gy to...req.body ka response 'undefined' ayga
app.use(express.json());


let users = []

app.get("/", (req,res) => {
    console.log("Get request is working");
    res.json({
        message : "Successfully Running",
        data : users
    })  
})
// Postman >> http://localhost:1225/
// yaha hamary pass sara data show hoga >> old + new


// Restful API with get method >>> manually hum json ma data get kr rhy hyn response ma
app.get("/about", (req,res) => {
    res.json({
        message : "Successfully rub restful API",
        users : [
            {
                name : "Zainab Noor",
                email : "Zainab@gmail.com"
            }
        ]
    })
})
// Postman >> http://localhost:1225/about


// Post request ma Frontend se data ayga
app.post("/create",(req,res) => {
    console.log("Response in request body -- >>", req.body);
    
    users.push({...req.body , id : Date.now()})
    // push >> ye last ma insert krta hy...new data old data k last ma add krta jata hy
    // unique krny k lye hum ne date.now use kya

    res.json({
        message : "User Created Successfully",
        data : users 
    })
})

// put >> Edit k lye use hota hy
// :id >> ye parameter hy or ye property name hoga jisy edit krna hoga

app.put('/edit/:id', (req,res) => {
    console.log(req.params);
    const data = req.body
    console.log(data);
    res.json({
        message : "User edited Successfully"
    })
})


