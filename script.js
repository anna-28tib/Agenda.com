// Carrega os contatos salvos do localStorage ao iniciar a página
window.onload = function() {
    loadContacts();
};

// Função para adicionar um novo contato
function addContact() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;

    if (name && email && phone) {
        const contact = { name, email, phone };

        // Obter contatos do LocalStorage ou inicializar como um array vazio
        let contacts = JSON.parse(localStorage.getItem('contacts')) || [];

        // Adicionar o novo contato
        contacts.push(contact);

        // Salvar os contatos no LocalStorage
        localStorage.setItem('contacts', JSON.stringify(contacts));

        // Limpar os campos de entrada
        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('phone').value = '';

        // Recarregar a tabela de contatos
        loadContacts();
    } else {
        alert('Por favor, preencha todos os campos.');
    }
}

// Função para carregar e exibir os contatos
function loadContacts() {
    const contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    const contactCount = document.getElementById('contactCount');
    const tableBody = document.querySelector('#contactTable tbody');

    // Atualiza a contagem de contatos
    contactCount.textContent = contacts.length;

    // Limpa a tabela
    tableBody.innerHTML = '';

    // Preenche a tabela com os contatos
    contacts.forEach((contact, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${contact.name}</td>
            <td>${contact.email}</td>
            <td>${contact.phone}</td>
            <td class="actions">
                <button onclick="deleteContact(${index})">Excluir</button>
                <button onclick="editContact(${index})">Editar</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Função para excluir um contato
function deleteContact(index) {
    const contacts = JSON.parse(localStorage.getItem('contacts')) || [];

    // Remove o contato da lista
    contacts.splice(index, 1);

    // Salva os contatos atualizados no LocalStorage
    localStorage.setItem('contacts', JSON.stringify(contacts));

    // Recarrega a tabela de contatos
    loadContacts();
}

// Função para editar um contato
function editContact(index) {
    const contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    const contact = contacts[index];

    // Preenche os campos de entrada com os dados do contato
    document.getElementById('name').value = contact.name;
    document.getElementById('email').value = contact.email;
    document.getElementById('phone').value = contact.phone;

    // Remove o contato atual e permite que o usuário edite
    deleteContact(index);
}

// Função para filtrar contatos
function filterContacts() {
    const filter = document.getElementById('filter').value.toLowerCase();
    const rows = document.querySelectorAll('#contactTable tbody tr');

    rows.forEach(row => {
        const nameCell = row.querySelector('td').textContent.toLowerCase();
        if (nameCell.includes(filter)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}