
document.getElementById('generate-btn').addEventListener('click', () => {

    fetch('http://localhost:3000/generate/v1?content=HelloWorld')
    .then(res => res.json())
    .then(dat => 
        // console.log(dat)
        document.getElementById('output').innerHTML = dat.content
    )
})