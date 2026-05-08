import db from "../databases/db.js";


export function getTasks(req, res) {
    const tasks = db.prepare(`
        SELECT * FROM tasks
    `).all();
    console.log("Loaded tasks:", tasks);
    const formattedTasks = tasks.map(task => ({
        ID: task.id,
        Name: task.name,
        Completed: task.completed == 1
    }))
    console.log(formattedTasks);
    res.json({ tasks: formattedTasks });
}

export function createTask(req, res) {
    const { Name } = req.body;
    const createTask = db.prepare(`
        INSERT INTO tasks (name) VALUES (?)
    `);
    createTask.run(Name);
    res.json({ message: 'Task created successfully' });
}

export function deleteTask(req, res) {
    const { Id } = req.body;
    const deleteTask = db.prepare(`
        DELETE FROM tasks WHERE id = ?
    `);
    deleteTask.run(Id);
    res.json({ message: `Task with id ${Id} deleted successfully` });
}

export function markTask(req, res) {
    const { Id } = req.body;
    const markTask = db.prepare(`
        UPDATE tasks SET completed = 1 WHERE id = ?
    `);
    markTask.run(Id);
    console.log(`Task with id ${Id} marked as completed`, markTask);
    res.json({ message: `Task with id ${Id} marked as completed` });
}