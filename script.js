function addTask() {
    const titleInput = document.getElementById('taskTitle');
    const descriptionInput = document.getElementById('taskDescription');
    
    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();
    
    if (!title) {
        alert('Please enter a task title');
        return;
    }
    
    const taskList = document.getElementById('taskList');
    
    const emptyState = taskList.querySelector('.empty-state');
    if (emptyState) {
        emptyState.remove();
    }
    
    const taskDiv = document.createElement('div');
    taskDiv.className = 'task';
    
    const taskContent = document.createElement('div');
    taskContent.className = 'task-content';
    
    const taskTitle = document.createElement('div');
    taskTitle.className = 'task-title';
    taskTitle.textContent = title;
    
    const taskDescription = document.createElement('div');
    taskDescription.className = 'task-description';
    taskDescription.textContent = description;
    
    taskContent.appendChild(taskTitle);
    taskContent.appendChild(taskDescription);
    
    const taskActions = document.createElement('div');
    taskActions.className = 'task-actions';
    
    const completeBtn = document.createElement('button');
    completeBtn.className = 'btn btn-complete';
    completeBtn.textContent = 'Mark as Completed';
    completeBtn.onclick = function() {
        toggleComplete(taskTitle, taskDescription, completeBtn);
    };
    
    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn-edit';
    editBtn.textContent = 'Edit';
    editBtn.onclick = function() {
        editTask(taskContent, taskTitle, taskDescription, editBtn);
    };
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-delete';
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = function() {
        deleteTask(taskDiv);
    };
    
    taskActions.appendChild(completeBtn);
    taskActions.appendChild(editBtn);
    taskActions.appendChild(deleteBtn);
    
    taskDiv.appendChild(taskContent);
    taskDiv.appendChild(taskActions);
    
    taskList.appendChild(taskDiv);
    
    titleInput.value = '';
    descriptionInput.value = '';
}
 
function toggleComplete(titleEl, descriptionEl, btn) {
    titleEl.classList.toggle('completed');
    descriptionEl.classList.toggle('completed');
    
    if (titleEl.classList.contains('completed')) {
        btn.textContent = 'Mark as Incomplete';
    } else {
        btn.textContent = 'Mark as Completed';
    }
}
 
function editTask(contentDiv, titleEl, descriptionEl, editBtn) {
    if (editBtn.textContent === 'Edit') {
        const currentTitle = titleEl.textContent;
        const currentDescription = descriptionEl.textContent;
        
        contentDiv.innerHTML = '';
        
        const titleInput = document.createElement('input');
        titleInput.type = 'text';
        titleInput.className = 'edit-input';
        titleInput.value = currentTitle;
        
        const descriptionTextarea = document.createElement('textarea');
        descriptionTextarea.className = 'edit-textarea';
        descriptionTextarea.value = currentDescription;
        
        contentDiv.appendChild(titleInput);
        contentDiv.appendChild(descriptionTextarea);
        
        editBtn.textContent = 'Save';
        editBtn.className = 'btn btn-save';
    } else {
        const titleInput = contentDiv.querySelector('.edit-input');
        const descriptionTextarea = contentDiv.querySelector('.edit-textarea');
        
        const newTitle = titleInput.value.trim();
        const newDescription = descriptionTextarea.value.trim();
        
        if (!newTitle) {
            alert('Task title cannot be empty');
            return;
        }
        
        contentDiv.innerHTML = '';
        
        titleEl.textContent = newTitle;
        descriptionEl.textContent = newDescription;
        
        contentDiv.appendChild(titleEl);
        contentDiv.appendChild(descriptionEl);
        
        editBtn.textContent = 'Edit';
        editBtn.className = 'btn btn-edit';
    }
}
 
function deleteTask(taskDiv) {
    const taskList = document.getElementById('taskList');
    taskDiv.remove();
    
    if (taskList.children.length === 0) {
        const emptyState = document.createElement('div');
        emptyState.className = 'empty-state';
        emptyState.textContent = 'No tasks yet. Create one to get started.';
        taskList.appendChild(emptyState);
    }
}
 
document.getElementById('taskTitle').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});
