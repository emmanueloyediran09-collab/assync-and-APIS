const apiUrl = 'https://dummyjson.com/users'

const getInfo = async () => {
 const response = await fetch(apiUrl)
 const newResponse = await response.json()
    console.log(newResponse);
    
  newResponse.users.map((info, index) =>{
     display.innerHTML += `
       <div class="card text-start">
    <div class="card-body">
        <h4 class="card-title">${index +1}</h4>
        <p class="card-text">${info.firstName}</p>
         <p class="card-text">${info.lastName}</p>
         <p class="card-text">${info.age}</p>
         <p class="card-text">${info.gender}</p>
         <p class="card-text">${info.email}</p>
         <p class="card-text">${info.gender}</p>
         <p class="card-text">${info.phone}</p>
         <img
             src="${info.image}"
             class="img-fluid rounded-top"
             alt=""
         />
    </div>
  </div>
     `
  })
}


getInfo()