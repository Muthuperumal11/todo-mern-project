const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()
app.use(cors())

// Middlewar
app.use(express.json())

//MongoDB connecting
mongoose.connect('mongodb://127.0.0.1:27017/mern-app')
.then(()=>{
    console.log("DB connected")
})
.catch((err)=> {
    console.log(err)
})

// Create Schema
const todoSchema = mongoose.Schema({
    title : {
        type : String,
        required : true
    },
    description : {
        type : String,
        required : true
    }
})

// Create Model
const todoModel = mongoose.model("Todo" , todoSchema)

// create todo item
app.post('/api/todo' , async (req , res)=> {
    const {title , description} = req.body
    try {
        const newTodo = new todoModel({title , description})
        await newTodo.save()
        res.status(201).json(newTodo)
    } catch (error) {
        console.log(error)
        res.status(500).json({message : error.message})
    }  
})

// Get all Items
app.get('/api/todo' , async (req , res)=> {
    try {
        const todoLists = await todoModel.find()
        res.json(todoLists)
    } catch (error) {
        console.log(error)
        res.status(500).json({message : error.message})
    }   
})

// Update todo items
app.put('/api/todo/:id' , async (req , res)=> {
    try {
        const {title , description} = req.body
        const id = req.params.id

        const updatedTodo = await todoModel.findByIdAndUpdate(
            id,
            {title , description},
            {new : true}
        )

        if (!updatedTodo) {
            return res.status(400).json({message : "Todo not defined"})
        }

        res.json(updatedTodo)
    } catch (error) {
        console.log(error)
        res.status(500).json({message : error.message})
    }
})

// Deleted Item
app.delete('/api/todo/:id' , async (req , res)=> {
    try {
        const id = req.params.id
        await todoModel.findByIdAndDelete(id)
        res.status(204).end()
    } catch (error) {
        console.log(error)
        res.send(500).json({message : error.message})
    }
})


app.get('/api' , (req , res)=> {
    res.send("server created")
})

app.listen('5000' , ()=>{
    console.log("server created successfully")
})