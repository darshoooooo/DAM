// Assignment 1
document.getElementById('user-name').textContent = "Alex Johnson";
const bio = document.getElementById('user-bio');
bio.textContent = "Front-end Developer & UI Designer.";
const profilePic = document.getElementById('profile-pic');
profilePic.src = "https://via.placeholder.com/150/blue";
profilePic.alt = "Alex's Profile Picture";
profilePic.style.borderRadius = "50%";
document.getElementById('status-light').style.backgroundColor = "limegreen";
const profileCard = document.getElementById('profile-card');
profileCard.style.border = "2px solid #333";
document.getElementById('user-name').style.color = "darkblue";
bio.style.fontStyle = "italic";
profileCard.setAttribute('title', 'Verified User');

// Assignment 2
const list = document.getElementById('grocery-list');
const item1 = document.createElement('li');
item1.textContent = "Apples";
list.appendChild(item1);
const item2 = document.createElement('li');
item2.textContent = "Bananas";
list.appendChild(item2);
const item3 = document.createElement('li');
item3.innerHTML = "<strong>Organic Milk</strong>";
list.appendChild(item3);
document.getElementById('item-count').textContent = "3";
list.style.padding = "20px";
item1.style.color = "crimson";
document.getElementById('assignment-2').style.backgroundColor = "#f0fff0";
const urgentSpan = document.createElement('span');
urgentSpan.textContent = " (Urgent)";
item1.appendChild(urgentSpan);

// Assignment 3
const posts = document.querySelectorAll('.post');
posts.forEach(post => {
    post.style.fontFamily = "Arial";
    post.style.padding = "10px";
    post.style.borderLeft = "5px solid blue";
});
posts[1].style.backgroundColor = "lightyellow";
posts[0].querySelector('h4').textContent = "Main Story: JS is Awesome";
const ad = document.getElementById('advertisement');
if (ad) ad.remove();
document.querySelectorAll('h4').forEach(header => {
    header.style.textTransform = "uppercase";
});
console.log(posts.length);
posts[posts.length - 1].style.opacity = "0.5";

// Assignment 4
const nav = document.getElementById('navbar');
nav.style.display = "flex";
nav.style.justifyContent = "space-around";
const links = nav.querySelectorAll('a');
links[0].textContent = "Home";
links[1].textContent = "Services";
links[2].textContent = "Contact";
links.forEach(link => {
    link.style.color = "orange";
    link.style.fontWeight = "bold";
    link.setAttribute('target', '_blank');
});
const hero = document.getElementById('hero-banner');
hero.style.height = "150px";
hero.textContent = "Welcome to our New Portal";
hero.style.fontSize = "24px";

// Assignment 5
const mainInput = document.getElementById('main-input');
mainInput.value = "New Admin";
mainInput.style.backgroundColor = "#e8f0fe";
const actionBtn = document.getElementById('action-btn');
actionBtn.textContent = "Save Changes";
actionBtn.disabled = true;
const widget = document.getElementById('widget-box');
widget.classList.add('active');
widget.textContent = "System Active";
const errorMsg = document.querySelector('.error-msg');
errorMsg.style.display = "block";
errorMsg.style.textAlign = "center";
const section5 = document.getElementById('assignment-5');
section5.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";
const label = document.createElement('label');
label.textContent = "Username: ";
section5.insertBefore(label, mainInput);