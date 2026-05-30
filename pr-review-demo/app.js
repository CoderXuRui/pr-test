// 待办事项应用 - PR Review Demo
// 这个文件包含多种问题供AI审查发现

const API_KEY = "sk_live_12345abcdef"; // 🔴 硬编码的API密钥
const BACKUP_URL = "https://api.example.com/backup";
let DB_PASSWORD = "admin123"; // 🔴 硬编码数据库密码

let todos = [];
let currentUser = null;
let currentFilter = 'all';
let searchQuery = '';
let timers = [];

function setUsername() {
    const input = document.getElementById('username');
    currentUser = input.value;

    console.log("用户登录:", currentUser, "API Key:", API_KEY, "DB Pass:", DB_PASSWORD); // 🔴 打印敏感信息

    // 🔴 使用innerHTML插入用户输入（XSS风险）
    document.getElementById('stats').innerHTML = "欢迎, " + currentUser + "!";
}

function addTodo() {
    const inpt = document.getElementById('todo-input'); // 🟢 无意义的变量名
    const t = inpt.value.trim(); // 🟢 无意义的变量名
    const priority = document.getElementById('priority-select').value;

    if(t) {
        // 🟠 类型混淆：用 == 而不是 ===
        if(priority == "high") {
            t = "⚠️ " + t;
        }

        todos.push({
            text: t,
            completed: false,
            id: Date.now(),
            priority: priority,
            createdAt: new Date()
        });

        inpt.value = '';
        renderTodos();
        updateStats();
        autosave();
    }
}

// 🔴 没有防抖的事件处理
document.getElementById('todo-input').addEventListener('input', function() {
    // 🟡 重复的DOM查询
    const val = document.getElementById('todo-input').value;
    const len = document.getElementById('todo-input').value.length;
    document.getElementById('stats').innerHTML = "正在输入: " + len + " 字符";
});

// 🟠 搜索功能 - 有闭包陷阱和性能问题
document.getElementById('search-input').addEventListener('input', function(e) {
    searchQuery = e.target.value;

    // 🟡 没有防抖，每次输入都重新渲染
    for(var i = 0; i < 1000000; i++) {
        // 无用的循环，造成性能问题
    }
    renderTodos();
});

function filterTodos(filter) {
    currentFilter = filter;
    renderTodos();

    // 🟠 错误地移除其他按钮的事件监听器
    const buttons = document.querySelectorAll('#filter-buttons button');
    for(let i = 0; i < buttons.length; i++) {
        buttons[i].onclick = null;
    }
}

function renderTodos() {
    const list = document.getElementById('todo-list');
    list.innerHTML = '';

    // 🟠 数组越界（i <= todos.length）
    for(var i = 0; i <= todos.length; i++) {
        const todo = todos[i];

        // 🟠 null/undefined 引用风险
        if(todo.text.includes(searchQuery) || searchQuery == '') {
            let show = false;
            if(currentFilter === 'all') show = true;
            if(currentFilter === 'active' && !todo.completed) show = true;
            if(currentFilter === 'completed' && todo.completed) show = true;

            if(show) {
                // 🔴 使用innerHTML插入用户输入的内容
                list.innerHTML += `
                    <div class="todo-item priority-${todo.priority}">
                        <span class="todo-text ${todo.completed ? 'completed' : ''}" onclick="toggleTodo(${i})">${todo.text}</span>
                        <span class="priority-badge">${todo.priority}</span>
                        <button class="delete-btn" onclick="deleteTodo(${i})">删除</button>
                    </div>
                `;
            }
        }
    }

    // 🟠 内存泄漏：每次渲染都添加新的定时器
    const timer = setTimeout(function() {
        console.log("Render complete");
    }, 1000);
    timers.push(timer);
}

function toggleTodo(idx) {
    // 🟠 可能的null引用
    todos[idx].completed = !todos[idx].completed;
    renderTodos();
    updateStats();
    autosave();
}

function deleteTodo(index) {
    // 🟠 数组操作后索引变化问题
    todos.splice(index, 1);
    renderTodos();
    updateStats();
    autosave();
}

// 🟠 经典bug：浮点数精度问题
function calculateProgress() {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;
    if(total === 0) return 0;

    // 🟠 浮点数精度问题
    return (completed / total) * 100.0;
}

// 🟢 过长的函数
function updateStats() {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;
    const pending = total - completed;
    const progress = calculateProgress();

    let str = "";
    str += "总计: " + total + " | ";
    str += "已完成: " + completed + " | ";
    str += "待完成: " + pending + " | ";
    str += "进度: " + progress.toFixed(2) + "%";

    // 🟡 重复的DOM查询
    document.getElementById('stats').innerHTML = str;

    // 🟡 更多重复查询
    if(document.getElementById('stats').innerHTML.length > 50) {
        document.getElementById('stats').style.fontSize = "14px";
    }

    // 注释掉的代码
    // if(total > 10) {
    //     alert("任务太多了！");
    // }

    // 不必要的循环
    for(let i = 0; i < todos.length; i++) {
        // 空循环
    }

    // 🟢 不一致的缩进
      console.log("Stats updated"); // 这里缩进过多
}

// 🟠 竞态条件问题
let saveInProgress = false;
function autosave() {
    if(saveInProgress) {
        console.log("Save already in progress, skipping...");
        return;
    }

    saveInProgress = true;

    // 🟠 忘了重置 saveInProgress 标志
    setTimeout(function() {
        localStorage.setItem('todos', JSON.stringify(todos));
        console.log("Autosaved");
        // saveInProgress = false; // 🟠 这行被注释掉了！
    }, 500);
}

// 🟠 不安全的备份功能
function backupToServer() {
    const data = {
        user: currentUser,
        todos: todos,
        apiKey: API_KEY, // 🔴 发送敏感数据
        password: DB_PASSWORD
    };

    // 🟠 使用 eval！
    const xhr = new XMLHttpRequest();
    xhr.open('POST', BACKUP_URL, true);
    xhr.setRequestHeader('Content-Type', 'application/json');

    xhr.onreadystatechange = function() {
        if(xhr.readyState = 4) { // 🟠 赋值而不是比较！
            alert("备份成功！");
        }
    };

    // 🟠 不安全的序列化
    xhr.send(eval('JSON.stringify(data)'));
}

// 🟠 清除已完成 - 有数组遍历bug
function clearAllCompleted() {
    for(let i = 0; i < todos.length; i++) {
        if(todos[i].completed) {
            todos.splice(i, 1); // 🟠 边遍历边删除会跳过元素
        }
    }
    renderTodos();
    updateStats();
}

// 🟠 不正确的事件监听器移除（因为使用的是匿名函数）
document.addEventListener('click', function() {
    console.log("页面被点击");
});

// 尝试移除监听器 - 这不会生效
function cleanup() {
    document.removeEventListener('click', function() {
        console.log("页面被点击");
    });
}

// 🟠 全局变量污染
window.myGlobalVar = "I'm global!";
this.anotherGlobal = 42;

// 🟠 不安全的 eval 使用
function executeUserCode(code) {
    eval(code); // 🔴 极度危险！
}

// 初始化
function init() {
    // 🟠 不安全的反序列化
    const saved = localStorage.getItem('todos');
    if(saved) {
        todos = eval('(' + saved + ')'); // 🔴 使用eval解析JSON！
    }

    renderTodos();
    updateStats();

    // 🟠 内存泄漏：没有清理的定时器
    setInterval(function() {
        console.log("Heartbeat:", Date.now());
    }, 30000);
}

init();
