const express = require('express') 
   const app = express() 
   const PORT = 3000 
   const students = [ 
    { id: 1, name: 'Andrei Linus Saclao', course: 'BSIT' }, 
    { id: 2, name: 'Maria Santos', course: 'BSIT' }, 
    ] 
 
   // Middleware to parse JSON request bodies 
   app.use(express.json()) 
 
   // Route 1: GET / - Welcome message 
   app.get('/', (req, res) => { 
      res.json({ 
         message: 'Hello from Express.js!', 
         timestamp: new Date().toISOString() 
      }) 
   })
   // Route 2: GET /api/students - Returns a list of students 
app.get('/api/students', (req, res) => { 
res.json({ data: students, count: students.length }) 
}) 

    //Route 3:Post /api/students - Add a new student
app.post('/api/students', (req, res) => {
    const student = {id: 3, name: 'Caskia Camero', course: 'BSCE'} 
    students.push(student) // In a real application, you would typically get the student data from req.body and validate it before adding to the array
res.json({ data: students, count: students.length, message: 'Student added successfully' })})
// Start server 
app.listen(PORT, () => { 
console.log(`Server running at http://localhost:${PORT}`) 
})