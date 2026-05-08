import db from "../databases/db.js";


export function getTasks(req, res) {
    const tasks = db.prepare(`
        SELECT * FROM tasks
    `).all();
    const formattedTasks = tasks.map(task => ({
        id: task.id,
        title: task.name,
        completed: task.completed === 1
    }))
    console.log(formattedTasks);
    res.json({ tasks: formattedTasks });
}

export function createTask(req, res) {
    const { title } = req.body;
    const createTask = db.prepare(`

        INSERT INTO tasks (name) VALUES (?)
    `);
    createTask.run(title);
    res.json({ message: 'Task created successfully' });
}

export function deleteTask(req, res) {
    const { id } = req.params;
    const deleteTask = db.prepare(`
        DELETE FROM tasks WHERE id = ?
    `);
    deleteTask.run(id);
    res.json({ message: `Task with id ${id} deleted successfully` });
}

export function markTask(req, res) {
    const { id } = req.params;
    const markTask = db.prepare(`
        UPDATE tasks SET completed = 1 WHERE id = ?
    `);
    markTask.run(id);
    res.json({ message: `Task with id ${id} marked as completed` });
}