document.querySelector('button').addEventListener('click', getChar)

function getChar() {
    const character = document.querySelector('input').value
    const url = `/api/${character}`
    fetch(url)
        .then(res => res.json())
        .then(data => {
            console.log(data.img)
            document.querySelector('#name').innerText = data.name
            document.querySelector('#animal').innerText = data.animal
            document.querySelector('#type').innerText = data.type
            document.querySelector('#catchphrase').innerText = data.catchphrase
            document.querySelector('#owner').innerText = data.owner
            document.querySelector('#characterImg').src = data.img;
        })
}
