document.addEventListener('DOMContentLoaded', () => {

    const API_BASE_URL = 'http://localhost:8080/api';

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Lógica de autenticação com o backend viria aqui
            // Ex: const response = await fetch(`${API_BASE_URL}/auth/login`, { ... });
            console.log("Login simulado com sucesso!");
            window.location.href = 'dashboard.html';
        });
    }

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            window.location.href = 'login.html';
        });
    }

    if (window.location.pathname.endsWith('coristas.html')) {
        const modal = document.getElementById('corista-modal');
        const addBtn = document.getElementById('add-corista-btn');
        const closeBtn = document.querySelector('.close-btn');

        addBtn.onclick = () => {
            document.getElementById('modal-title').innerText = 'Adicionar Novo Corista';
            document.getElementById('corista-form').reset();
            modal.style.display = 'flex';
        }
        closeBtn.onclick = () => modal.style.display = 'none';
        window.onclick = (event) => {
            if (event.target == modal) {
                modal.style.display = 'none';
            }
        }

        loadCoristas();
    }

});

/**
 * SIMULAÇÃO DE CHAMADAS À API
 * Substitua o conteúdo dessas funções pelas chamadas reais usando `fetch`
 * para se comunicar com seu backend Spring Boot.
 */

async function loadCoristas() {
    const tableBody = document.getElementById('coristas-table-body');
    if (!tableBody) return;

    const mockData = [
        { id: 1, nome: 'Ana Clara', email: 'ana.c@email.com', naipe: 'Soprano' },
        { id: 2, nome: 'Bruno Costa', email: 'bruno.c@email.com', naipe: 'Tenor' },
        { id: 3, nome: 'Carlos Dias', email: 'carlos.d@email.com', naipe: 'Baixo' },
        { id: 4, nome: 'Daniela Faria', email: 'daniela.f@email.com', naipe: 'Contralto' }
    ];
    // ----- FIM DA SIMULAÇÃO -----

    // Exemplo de como seria a chamada real à API:
    // try {
    //     const response = await fetch(`${API_BASE_URL}/coristas`);
    //     const data = await response.json();
    //     renderCoristas(data);
    // } catch (error) {
    //     console.error("Erro ao buscar coristas:", error);
    // }

    renderCoristas(mockData);
}

function renderCoristas(coristas) {
    const tableBody = document.getElementById('coristas-table-body');
    tableBody.innerHTML = '';
    coristas.forEach(corista => {
        const row = `
            <tr>
                <td>${corista.nome}</td>
                <td>${corista.email}</td>
                <td>${corista.naipe}</td>
                <td>
                    <button class="edit-btn" onclick="editCorista(${corista.id})">Editar</button>
                    <button class="delete-btn" onclick="deleteCorista(${corista.id})">Excluir</button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

function editCorista(id) {
    alert(`Editar corista com ID: ${id}. Esta função precisa ser implementada para buscar os dados na API e preencher o modal.`);
    // 1. Buscar dados do corista na API (`GET /api/coristas/{id}`)
    // 2. Preencher e abrir o modal com os dados retornados
}

function deleteCorista(id) {
    if (confirm(`Tem certeza que deseja excluir o corista com ID: ${id}?`)) {
        alert(`Excluir corista com ID: ${id}. Esta função precisa ser implementada para chamar a API.`);
        // Chamar a API para deletar (`DELETE /api/coristas/{id}`)
        // Após o sucesso, recarregar a lista `loadCoristas()`
    }
}
