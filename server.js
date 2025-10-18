const express = require('express')
const app = express()
const cors = require('cors')
const PORT = 8000

app.use(cors())

const characters = {
    'tweety': {
        'name': "Tweety",
        'animal': 'bird',
        'type': 'canary',
        'catchphrase': '“I tawt I taw a puddy tat!”',
        'owner': 'Granny',
        'img': 'img/Tweety.svg.png'
    },  
    
    'bugs bunny': {
        'name': "Bugs",
        'animal': 'Rabbit',
        'type': 'Gray hare',
        'catchphrase': "What's up, Doc?",
        'owner': 'None (Bugs is independent)',
           'img': 'img/Bugs_Bunny.svg.png'
    },

    'sylvester': {
        'name': "Sylvester",
        'animal': 'cat',
        'type': 'Tuxedo cat',
        'catchphrase': '“Sufferin’ succotash!”',
        'owner:': 'Granny',
           'img': 'img/Sylvester_the_Cat.svg.png'

    },
    'daffy duck': {
        'name': "Daffy Duck",
        'animal': 'Duck',
        'type': 'Black duck',
        'catchphrase': "You're despicable!",
        'owner': 'None',
         'img': 'img/Daffy_Duck.svg.png'
    },

    'taz': {
        'name': "Tasmanian Devil",
        'animal': 'Tasmanian devil',
        'type': 'Whirlwind predator',
        'catchphrase': "Rrrrr...blblblblbl!",
        'owner': 'None',
         'img': 'img/Taz-Looney_Tunes.svg.png'
    },


    'road runner': {
        'name': "Road Runner",
        'animal': 'Bird',
        'type': 'Greater roadrunner',
        'catchphrase': "Beep beep!",
        'owner': 'None',
         'img': 'img/Road-runner.webp'
    },





    'unknown': {
        'animal': 'N/A',
        'type': 'N/A',
        'owner:': 'N/A'
    },


}
// Serve static images
app.use('/img', express.static(__dirname + '/img'))



app.get('/', (request, response) => {
    response.sendFile(__dirname + '/index.html')
})

app.get('/main.js', (request, response) => {
    response.sendFile(__dirname + '/main.js')
})

app.get('/style.css', (request, response) => {
    response.sendFile(__dirname + '/style.css')
})

app.get('/api/:name', (request, response) => {
    const charName = request.params.name.toLowerCase()

    if (characters[charName]) {
        response.json(characters[charName])
    } else {
        response.json(characters['unknown'])
    }

})

app.listen(process.env.PORT || PORT, () => {
    console.log(`The server is now running on port ${PORT}! Betta Go Catch It!`)
})

