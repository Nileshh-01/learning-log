document.querySelector("#submit").addEventListener("click",sendData);


async function sendData(e){
    e.preventDefault();


    const username = document.querySelector("#username").value;
    const pass = document.querySelector("#password").value;

    const data = {
        username: username,
        password: pass
    }

    console.log(data)

    const response = await fetch("http://localhost:3001/login",
        {
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(data)
        })

    const content = await response.text();
    console.log(content);
}