 let istatus = document.querySelector("h5")
 let btn = document.querySelector("#add")
 let bharosa = 0

 btn.addEventListener("click", function() {
  if ( bharosa == 0) {
    istatus.innerHTML = "Friends"
    istatus.style.color = "green"
    btn.innerHTML = "Remove Friend"
    bharosa = 1
  } else {
    istatus.innerHTML = "stranger"
    istatus.style.color = "red"
    btn.innerHTML = "Add Friend"
    bharosa = 0 
  }
 })

 