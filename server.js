const express = require('express')

const adminRoutes = require('./routes/admin')
const studentRoutes = require('./routes/student')
//const userRoutes = require('./routes/user')
const videoRoutes = require('./routes/video')

const app = express()

app.use(express.json())

//app.use('/user', userRoutes)
app.use('/admin', adminRoutes)
app.use('/student', studentRoutes)
app.use('/video', videoRoutes)

app.listen(4000, () => {
  console.log('Server running on port 4000')
})
