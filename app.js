import 'dotenv/config.js'
import express from 'express'
import path from 'path'

const __dirname = path.resolve()
const PORT = process.env.PORT || 3000
 
const app = express()

app.set('view engine', 'ejs')

app.use(express.json())
app.use(express.static(path.resolve(__dirname, 'static')))

app.get('/', (req, res) => {
  res.render('index', {title: 'LytSer | Home page'})
})

app.get('/about', (req, res) => {
  res.render('about', {title: 'LytSer | About page'})
})

app.listen(PORT, () => {
  console.log(`Сервер стартовал на порту ${PORT}`)
})