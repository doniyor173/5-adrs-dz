
let users = [];
let nextId = 1;


const nameInput = document.getElementById('nameInput');
const ageInput = document.getElementById('ageInput');
const addBtn = document.getElementById('addBtn');
const usersList = document.getElementById('usersList');
const emptyMessage = document.getElementById('emptyMessage');


addBtn.addEventListener('click', addUser);
nameInput.addEventListener('keypress', handleKeyPress);
ageInput.addEventListener('keypress', handleKeyPress);


function handleKeyPress(event) {
    if (event.key === 'Enter') {
        addUser();
    }
}

function addUser() {
    const name = nameInput.value.trim();
    const age = ageInput.value.trim();
    
   
    if (!name || !age) {
        alert('Iltimos, barcha maydonlarni to\'ldiring!');
        return;
    }
    
   
    const newUser = {
        id: nextId++,
        name: name,
        age: age
    };
    
   
    users.push(newUser);
    
  
    nameInput.value = '';
    ageInput.value = '';
    
   
    renderUsers();
    
   
    nameInput.focus();
}

function deleteUser(userId) {
    
    if (confirm('Haqiqatan ham bu foydalanuvchini o\'chirmoqchimisiz?')) {
      
        users = users.filter(user => user.id !== userId);
        
       
        renderUsers();
    }
}

function renderUsers() {
   
    usersList.innerHTML = '';
    
    if (users.length === 0) {
        
        emptyMessage.classList.remove('hidden');
        return;
    }
    
    
    emptyMessage.classList.add('hidden');
    
    
    users.forEach(user => {
        const userCard = createUserCard(user);
        usersList.appendChild(userCard);
    });
}

function createUserCard(user) {
   
    const card = document.createElement('div');
    card.className = 'user-card';
    
   
    const userInfo = document.createElement('div');
    userInfo.className = 'user-info';
    
    
    const userName = document.createElement('div');
    userName.className = 'user-name';
    userName.textContent = user.name;
    

    const userAge = document.createElement('div');
    userAge.className = 'user-age';
    userAge.textContent = user.age;
    
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteUser(user.id));
    

    userInfo.appendChild(userName);
    userInfo.appendChild(userAge);
    card.appendChild(userInfo);
    card.appendChild(deleteBtn);
    
    return card;
}


function init() {
    renderUsers();
    nameInput.focus();
}


init();