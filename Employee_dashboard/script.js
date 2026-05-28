const searchInp = document.querySelector('.n input');
const empCards = document.querySelectorAll('.structure');

searchInp.addEventListener('input',function(event){
    const searchTerm = event.target.value.toLowerCase().trim();

    empCards.forEach(function(card){
        const empName = card.querySelector('.name').innerText.toLowerCase();
        if(empName.includes(searchTerm)){
            card.style.display = 'flex';
        }
        else
        {
            card.style.display = 'none';
        }
    });
});




const deleteButtons = document.querySelectorAll('.delete');

deleteButtons.forEach(function(btn) {
    btn.addEventListener('click', function(event) {
        const individualCard = event.target.closest('.structure');
        
        if (individualCard) {
            individualCard.remove();
        }
    });
});




const addMemberBtn = document.querySelector('.add'); 
const gridContainer = document.querySelector('.grd');


addMemberBtn.addEventListener('click', function() {
    const newName = prompt("Enter employee's full name:");
    const newRole = prompt("Enter employee's role (e.g., UI Designer):");

    if (!newName || !newRole) {
        alert("Both Name and Role are required to add a member, macha!");
        return;
    }

    const initials = newName.split(' ').map(word => word[0]).join('').toUpperCase().substring(0, 2); 

    const newCard = document.createElement('div');
    newCard.className = 'structure'; 

    newCard.innerHTML = `
        <span class="im">${initials}</span>
        <p class="name">${newName}</p>
        <p class="developer">${newRole}</p>
        <div class="bt">
            <button class="msg">[ Message ]</button>
            <button class="delete">Delete</button>
        </div>
    `;

    gridContainer.appendChild(newCard);

    newCard.querySelector('.delete').addEventListener('click', function() {
        newCard.remove();
    });
});
