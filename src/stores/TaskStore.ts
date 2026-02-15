import { defineStore } from 'pinia'
import type{ Task } from '../Type'

export const useTaskStore = defineStore('tasks', {
    state: () => ({
        tasks: [] as Task[]
    }),
    getters: {
        getActiveTasks(state): Task[] {
            return state.tasks.filter((t) => t.isCompleted === false)
        },
        getCompletedTasks(state): Task[] {
            return state.tasks.filter((t) => t.isCompleted === true)
        }
    },
    actions: {
        async fetchTasks(){
            const response  = await fetch("http://localhost:3000/tasks")
            const data: Task[] = await response.json()
            this.tasks = data
        },

        async addTask(task: Task) {
            try{
                const response = await fetch("http://localhost:3000/tasks", {
                    method: 'POST',
                    body: JSON.stringify(task),
                    headers: {
                    'Content-Type': 'application/json'
                    }
                })
                if(!response.ok){
                    throw new Error("Impossible d'ajouter sur le serveur")
                }
                this.tasks.push(task)
            }catch(error) {
                console.error("Erreur lors de l'ajout: " + error)
            }
            
        },

        async removeTask(id: string) {
            try {
                    const response = await fetch(`http://localhost:3000/tasks/${id}`, {
                        method: 'DELETE'
                    })
                    if(!response.ok){
                        throw new Error("Impossible de supprimer la tâche sur le serveur")
                    }
                    this.tasks = this.tasks.filter((t) => t.id !== id)
            }catch(error){
                console.error("Erreur lors de la suppression: " + error)
            } 
        },

        async toggleTask(id: string) {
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
                    console.error("Erreur lors de la modification du statut: ", error instanceof Error ? error.message : error)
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