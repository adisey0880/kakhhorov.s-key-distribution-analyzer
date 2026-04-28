/* Проект разработан: Каххоров Санжар */

// Утилиты
function showStatusMessage(consoleId, message, type = 'info') {
    const consoleEl = document.getElementById(consoleId);
    if (consoleEl) {
        consoleEl.innerHTML = `<div class="output-line ${type}">[${new Date().toLocaleTimeString()}] ${message}</div>` + consoleEl.innerHTML;
    }
}

function clearConsole(consoleId) {
    const consoleEl = document.getElementById(consoleId);
    if (consoleEl) {
        consoleEl.innerHTML = '';
    }
}

function generateRandomKey(length = 16) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

function addResultLog(operation, algorithm, params, statusType) {
    const tableBody = document.getElementById('resultsBody');
    if (!tableBody) return;
    
    let statusText = '';
    let statusColor = '';
    
    switch(statusType) {
        case 'success': statusText = 'Успешно'; statusColor = 'var(--accent-green)'; break;
        case 'warning': statusText = 'Внимание'; statusColor = 'var(--accent-yellow)'; break;
        case 'error': statusText = 'Ошибка'; statusColor = 'var(--accent-red)'; break;
        default: statusText = 'Информация'; statusColor = 'var(--accent-cyan)'; break;
    }
    
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${new Date().toLocaleTimeString()}</td>
        <td>${operation}</td>
        <td>${algorithm}</td>
        <td><pre style="font-size:0.8rem; margin:0;">${params}</pre></td>
        <td style="color: ${statusColor}; font-weight: 500;">${statusText}</td>
    `;
    
    tableBody.insertBefore(row, tableBody.firstChild);
}

function clearResultLog() {
    const tableBody = document.getElementById('resultsBody');
    if (tableBody) {
        tableBody.innerHTML = '';
    }
}

// Симметричное распределение
function transferSymmetricKey() {
    clearConsole('symConsole');
    const sender = document.getElementById('symSender').value || 'Alice';
    const receiver = document.getElementById('symReceiver').value || 'Bob';
    const key = document.getElementById('symKey').value;
    
    if (!key) {
        showStatusMessage('symConsole', 'Ошибка: Секретный ключ не может быть пустым.', 'error');
        addResultLog('Передача ключа', 'Симметричный', `Отправитель: ${sender}\nПолучатель: ${receiver}\nКлюч: (пусто)`, 'error');
        return;
    }
    
    showStatusMessage('symConsole', `Инициализация передачи ключа от ${sender} к ${receiver}...`, 'info');
    
    setTimeout(() => {
        showStatusMessage('symConsole', `Ключ [ ${key} ] успешно передан.`, 'success');
        addResultLog('Передача ключа', 'Симметричный', `Отправитель: ${sender}\nПолучатель: ${receiver}\nКлюч: ${key}`, 'success');
    }, 800);
}

function encryptDemoMessage() {
    const message = document.getElementById('symMessage').value;
    const key = document.getElementById('symKey').value;
    
    if (!message || !key) {
        showStatusMessage('symConsole', 'Ошибка: Сообщение или ключ пусты.', 'error');
        return;
    }
    
    // Простая симуляция шифрования Base64 (для демонстрации)
    const encrypted = btoa(message + ":" + key).substring(0, 20) + "...";
    
    showStatusMessage('symConsole', `Шифрование сообщения "${message}" ключом [ ${key} ]...`, 'info');
    setTimeout(() => {
        showStatusMessage('symConsole', `Сообщение зашифровано: ${encrypted}`, 'success');
        addResultLog('Шифрование', 'Симметричный', `Ключ: ${key}\nОригинал: ${message}\nШифротекст: ${encrypted}`, 'success');
    }, 500);
}

function showInterceptionRisk() {
    const key = document.getElementById('symKey').value;
    showStatusMessage('symConsole', `ВНИМАНИЕ: Канал передачи ключа прослушивается!`, 'warning');
    setTimeout(() => {
        showStatusMessage('symConsole', `Злоумышленник перехватил секретный ключ: [ ${key} ]`, 'error');
        showStatusMessage('symConsole', `Если канал передачи ключа небезопасен, злоумышленник может перехватить секретный ключ.`, 'warning');
        addResultLog('Проверка уязвимости', 'Симметричный', `Ключ перехвачен: ${key}`, 'error');
    }, 600);
}

// Алгоритм Диффи–Хеллмана
function modPow(base, exp, mod) {
    if (mod === 1n) return 0n;
    let result = 1n;
    base = base % mod;
    while (exp > 0n) {
        if (exp % 2n === 1n) result = (result * base) % mod;
        exp = exp / 2n;
        base = (base * base) % mod;
    }
    return result;
}

function calculateDiffieHellman() {
    clearConsole('dhConsole');
    try {
        const pStr = document.getElementById('dhP').value;
        const gStr = document.getElementById('dhG').value;
        const aStr = document.getElementById('dhA').value;
        const bStr = document.getElementById('dhB').value;
        
        if (!pStr || !gStr || !aStr || !bStr) {
            showStatusMessage('dhConsole', 'Ошибка: Заполните все поля параметров.', 'error');
            return;
        }
        
        const p = BigInt(pStr);
        const g = BigInt(gStr);
        const a = BigInt(aStr);
        const b = BigInt(bStr);
        
        showStatusMessage('dhConsole', `Инициализация параметров: p=${p}, g=${g}`, 'info');
        
        // Alice вычисляет A
        const A = modPow(g, a, p);
        showStatusMessage('dhConsole', `Alice вычисляет публичный ключ A = g^a mod p = ${g}^${a} mod ${p} = ${A}`, 'info');
        
        // Bob вычисляет B
        const B = modPow(g, b, p);
        showStatusMessage('dhConsole', `Bob вычисляет публичный ключ B = g^b mod p = ${g}^${b} mod ${p} = ${B}`, 'info');
        
        // Alice вычисляет общий ключ
        const keyAlice = modPow(B, a, p);
        
        // Bob вычисляет общий ключ
        const keyBob = modPow(A, b, p);
        
        setTimeout(() => {
            showStatusMessage('dhConsole', `Alice получает B и вычисляет K = B^a mod p = ${B}^${a} mod ${p} = ${keyAlice}`, 'success');
            showStatusMessage('dhConsole', `Bob получает A и вычисляет K = A^b mod p = ${A}^${b} mod ${p} = ${keyBob}`, 'success');
            
            if (keyAlice === keyBob) {
                showStatusMessage('dhConsole', `СТАТУС: Общий ключ (${keyAlice}) успешно согласован!`, 'success');
                addResultLog('Вычисление ключа', 'Диффи–Хеллман', `p=${p}, g=${g}\na=${a}, b=${b}\nA=${A}, B=${B}\nКлюч=${keyAlice}`, 'success');
            } else {
                showStatusMessage('dhConsole', `ОШИБКА: Ключи не совпадают! Alice=${keyAlice}, Bob=${keyBob}`, 'error');
                addResultLog('Вычисление ключа', 'Диффи–Хеллман', `Несовпадение ключей`, 'error');
            }
        }, 1000);
        
    } catch (e) {
        showStatusMessage('dhConsole', 'Ошибка вычислений: проверьте корректность чисел.', 'error');
        addResultLog('Вычисление ключа', 'Диффи–Хеллман', `Ошибка: ${e.message}`, 'error');
    }
}

// Симуляция KDC
let currentSessionKey = null;
let currentSessionExpiry = 0;

function requestSessionKey() {
    clearConsole('kdcConsole');
    const userA = document.getElementById('kdcUserA').value || 'Alice';
    const userB = document.getElementById('kdcUserB').value || 'Bob';
    const service = document.getElementById('kdcService').value || 'Service';
    
    showStatusMessage('kdcConsole', `[${userA}] отправляет запрос в KDC для связи с [${userB}] (Сервис: ${service})...`, 'info');
    
    setTimeout(() => {
        showStatusMessage('kdcConsole', `KDC получил запрос. Идет аутентификация участников...`, 'info');
        addResultLog('Запрос ключа', 'KDC', `A: ${userA}\nB: ${userB}\nService: ${service}`, 'info');
    }, 800);
}

function issueSessionKey() {
    const userA = document.getElementById('kdcUserA').value || 'Alice';
    const userB = document.getElementById('kdcUserB').value || 'Bob';
    const validitySec = parseInt(document.getElementById('kdcValidity').value) || 60;
    
    currentSessionKey = generateRandomKey(24);
    currentSessionExpiry = Date.now() + (validitySec * 1000);
    
    showStatusMessage('kdcConsole', `KDC генерирует сеансовый ключ: [ ${currentSessionKey} ]`, 'success');
    showStatusMessage('kdcConsole', `Ключ зашифрован мастер-ключами участников и отправлен ${userA} и ${userB}.`, 'info');
    showStatusMessage('kdcConsole', `СТАТУС: Сеансовый ключ выдан центром доверия (Действителен: ${validitySec} сек).`, 'success');
    
    addResultLog('Выдача ключа', 'KDC', `Session Key: ${currentSessionKey}\nДействителен: ${validitySec}s`, 'success');
}

function checkSessionKeyValidity() {
    if (!currentSessionKey) {
        showStatusMessage('kdcConsole', `Ошибка: Сеансовый ключ еще не был выдан.`, 'error');
        return;
    }
    
    const now = Date.now();
    const remaining = Math.max(0, Math.floor((currentSessionExpiry - now) / 1000));
    
    if (remaining > 0) {
        showStatusMessage('kdcConsole', `Проверка: Ключ действителен. Осталось времени: ${remaining} секунд.`, 'success');
        addResultLog('Проверка валидности', 'KDC', `Осталось: ${remaining}s`, 'success');
    } else {
        showStatusMessage('kdcConsole', `Проверка: Срок действия сеансового ключа ИСТЕК! Требуется новый ключ.`, 'error');
        currentSessionKey = null;
        addResultLog('Проверка валидности', 'KDC', `Ключ истек`, 'error');
    }
}

// Привязка событий
document.addEventListener('DOMContentLoaded', () => {
    // Симметричный
    document.getElementById('btnSymTransfer').addEventListener('click', transferSymmetricKey);
    document.getElementById('btnSymEncrypt').addEventListener('click', encryptDemoMessage);
    document.getElementById('btnSymRisk').addEventListener('click', showInterceptionRisk);
    
    // Диффи-Хеллман
    document.getElementById('btnDhCalc').addEventListener('click', calculateDiffieHellman);
    
    // KDC
    document.getElementById('btnKdcRequest').addEventListener('click', requestSessionKey);
    document.getElementById('btnKdcIssue').addEventListener('click', issueSessionKey);
    document.getElementById('btnKdcCheck').addEventListener('click', checkSessionKeyValidity);
    
    // Результаты
    document.getElementById('btnClearLogs').addEventListener('click', clearResultLog);
});
