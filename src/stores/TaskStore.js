import { defineStore } from 'pinia'

export const useTaskStore = defineStore('tasks', {
    state: () => ({
        tasks: []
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
        async fetchTasks(){
            const response  = await fetch("http://localhost:3000/tasks")
            const data = await response.json()
            this.tasks = data
        },

        async addTask(task) {
            const response = await fetch("http://localhost:3000/tasks", {
                method: 'POST',
                body: JSON.stringify(task),
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            this.tasks.push(task)
            if(response.error){
                console.log(response.error)
            }
        },

        async removeTask(id) {
            try {
                    const response = await fetch(`http://localhost:3000/tasks/${id}`, {
                        method: 'DELETE'
                    })
                    if(!response.ok){
                        throw new Error("Impossible de supprimer la tâche sur le serveur")
                    }
                    this.tasks = this.tasks.filter((t) => t.id !== id)
            }catch(error){
                console.error("erreur lors de la suppression: " + error.message)
            } 
        },

        async toggleTask(id) {
            const task = this.tasks.find((t) => t.id === id)
            if (task) {
                try {
                    const response = await fetch(`http://localhost:3000/tasks/${id}`, {
                        method: 'PATCH',
                        body: JSON.stringify({isCompleted: !task.isCompleted}),
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    })

                    if(!response.ok){
                        throw new Error("Impossible de modifier le toggle sur le serveur")
                    }

                    task.isCompleted = !task.isCompleted

                }catch(error) {
                    console.error("Erreur lors de la modification du statut: " + error)
                }
                
            }
        },

        async clearCompleted() {
            const completedTasks = this.getCompletedTasks
            await Promise.all(completedTasks.map((task) => {
                fetch(`http://localhost:3000/tasks/${task.id}`, {
                    method: 'DELETE'
                })
            }))
            this.tasks = this.getActiveTasks
        }
    }
})