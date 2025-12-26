
function addTask() {
    
    const input = document.getElementById('taskInput');
    
    const taskText = input.value.trim();
    
    
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }
    
   
    const taskList = document.getElementById('taskList');
    
  
    const li = document.createElement('li');
    
    
    const span = document.createElement('span');
    span.textContent = taskText;
    
    span.onclick = function() {
        this.classList.toggle('completed');
    };
    
    
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    
    deleteBtn.onclick = function() {
        taskList.removeChild(li);
    };
    
    
    li.appendChild(span);
    li.appendChild(deleteBtn);
    
    
    taskList.appendChild(li);
    
    
    input.value = '';
}


document.getElementById('taskInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});