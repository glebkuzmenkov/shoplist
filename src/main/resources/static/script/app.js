const API_URL = '/shoplist';
document.addEventListener('DOMContentLoaded', loadItems);
async function loadItems() {
    try {
        showLoading();
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Ошибка загрузки данных');
        const items = await response.json();
        renderItems(items);
        hideError();
    } catch (error) {
        showError('Не удалось загрузить список покупок');
        console.error('Error:', error);
    }
}
async function addItem() {
    const nameInput = document.getElementById('itemName');
    const countInput = document.getElementById('itemCount');
    const name = nameInput.value.trim();
    const count = countInput.value;
    if (!name || !count) {
        showError('Пожалуйста, введите название товара');
        return;
    }
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name: name, count: count})
        });
        if (!response.ok) throw new Error('Ошибка добавления товара');
        nameInput.value = '';
        countInput.value = 1;
        await loadItems();
        hideError();
    } catch (error) {
        showError('Не удалось добавить товар');
        console.error('Error:', error);
    }
}
async function deleteItem(id) {
    if (!confirm('Вы уверены, что хотите удалить этот товар?')) return;
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Ошибка удаления товара');
        await loadItems();
        hideError();
    } catch (error) {
        showError('Не удалось удалить товар');
        console.error('Error:', error);
    }
}
async function toggleBought(id) {
    try {
        const response = await fetch(`${API_URL}/${id}/mark`, {
            method: 'PUT'
        });
        if (!response.ok) throw new Error('Ошибка обновления статуса');
        await loadItems();
        hideError();
    } catch (error) {
        showError('Не удалось обновить статус товара');
        console.error('Error:', error);
    }
}
function renderItems(items) {
    const container = document.getElementById('shopList');
    if (!items || items.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>Список пуст</p>
            </div>
        `;
        return;
    }
    container.innerHTML = items.map(item => `
        <div data-id="${item.id}">
            <div class="item-info">
                <div id="name">
                    ${escapeHtml(item.name)}
                </div>
                <div id="count">
                    ${escapeHtml(item.count)}
                </div>
                <span>
                    ${item.bought ? 'Куплено' : 'Ожидает'}
                </span>
            </div>
            <div class="item-actions">
                <button onclick="toggleBought(${item.id})">
                    ${item.purchased ? 'Отменить' : 'Отметить'}
                </button>
                <button onclick="deleteItem(${item.id})">
                    Удалить
                </button>
            </div>
        </div>
    `).join('');
}
function showLoading() {
    document.getElementById('shopList').innerHTML = '<div>Ждёмс...</div>';
}
function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    setTimeout(() => {
        errorDiv.style.display = 'none';
    }, 3000);
}
function hideError() {
    document.getElementById('errorMessage').style.display = 'none';
}
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}