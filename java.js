function toggleTheme(){
  document.body.classList.toggle("dark");
}

/* reaction increase */
function react(btn){
  let span = btn.querySelector("span");
  span.innerText = parseInt(span.innerText) + 1;
}

/* search mock */
function search(){
  let val = document.getElementById("searchInput").value;
  alert("Search: " + val);
}

/* login mock */
function openLogin(){
  alert("Login form coming soon 🚀");
}