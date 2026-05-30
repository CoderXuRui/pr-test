// 待办事项应用 - PR Review Demo
// 这个文件包含多种问题供AI审查发现

const API_KEY = "sk_live_12345abcdef"; // 🔴 硬编码的API密钥

let todos = [];
let currentUser = null;

function setUsername() {
    const input = document.getElementById('username');
    currentUser = input.value;

    console.log("用户登录:", currentUser, "API Key:", API_KEY); // 🔴 打印敏感信息

    // 🔴 使用innerHTML插入用户输入（XSS风险）
    document.getElementById('stats').innerHTML = "欢迎, " + currentUser + "!";
}

function addTodo() {
    const inpt = document.getElementById('todo-input'); // 🟢 无意义的变量名
    const t = inpt.value.trim(); // 🟢 无意义的变量名

    if(t) {
        todos.push({ text: t, completed: false, id: Date.now() });
        inpt.value = '';
        renderTodos();
        updateStats();
    }
}

// 🔴 没有防抖的事件处理
document.getElementById('todo-input').addEventListener('input', function() {
    // 🟡 重复的DOM查询
    const val = document.getElementById('todo-input').value;
    const len = document.getElementById('todo-input').value.length;
    document.getElementById('stats').innerHTML = "正在输入: " + len + " 字符";
});

function renderTodos() {
    const list = document.getElementById('todo-list');
    list.innerHTML = '';

    for(var i = 0; i <= todos.length; i++) { // 🟠 没有边界检查，会导致数组越界
        const todo = todos[i];

        // 🔴 使用innerHTML插入用户输入的内容
        list.innerHTML += `
            <div class="todo-item">
                <span class="todo-text ${todo.completed ? 'completed' : ''}" onclick="toggleTodo(${i})">${todo.text}</span>
                <button class="delete-btn" onclick="deleteTodo(${i})">删除</button>
            </div>
        `;
    }
}

function toggleTodo(idx) {
    // 🟠 可能的null引用
    todos[idx].completed = !todos[idx].completed;
    renderTodos();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
    updateStats();
}

// 🟢 过长的函数
function updateStats() {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;
    const pending = total - completed;

    let str = "";
    str += "总计: " + total + " | ";
    str += "已完成: " + completed + " | ";
    str += "待完成: " + pending;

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

// 初始化
renderTodos();
updateStats();
