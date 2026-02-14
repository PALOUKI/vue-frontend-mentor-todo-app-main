import { defineStore } from 'pinia'

export const useTaskStore = defineStore('tasks', {
    state: () => ({
                tasks: [
                    {
                        id: 1,
                        title: "Complete online JavaScript course",
                        isCompleted: true
                    },
                    {
                        id: 2,
                        title: "Jog around the park 3x",
                        isCompleted: false
                    },
                    {
                        id: 3,
                        title: "10 minutes mediation",
                        isCompleted: false
                    },
                    {
                        id: 4,
                        title: "Read for one our",
                        isCompleted: false
                    },            
                    {
                        id: 5,
                        title: "Pick up groceries",
                        isCompleted: false
                    },
                    {
                        id: 6,
                        title: "Complete Todo App on Frontend Mentor",
                        isCompleted: false
                    }
        ]

    }),
    getters: {
        getActiveTasks(){
            return this.tasks.filter((t) => t.isCompleted === false)
        },
        getCompletedTasks(){
            return this.tasks.filter((t) => t.isCompleted === true)
        }
    },
    actions: {
        addTask(task) {
            this.tasks.push(task)
        },
        removeTask(id) {
            this.tasks = this.tasks.filter((t) => t.id !== id)
        },
        toggleTask(id) {
            const task = this.tasks.find((t) => t.id === id)
            if (task) {
                task.isCompleted = !task.isCompleted
            }
        },
        clearCompleted() {
            this.tasks = this.tasks.filter((t) => t.isCompleted === false)
        }
    }
})