<style>
    :root{
        --primary-blue-500:  hsl(220, 98%, 61%);
        --check-background: linear-gradient hsl(192, 100%, 67%) to hsl(280, 87%, 65%);

        /*Light Theme*/
        --gray-50: hsl(0, 0%, 98%);
        --purple-300: hsl(234, 39%, 85%);
        --gray-300: hsl(233, 11%, 84%);
        --gray-600: hsl(236, 9%, 61%);
        --navy-850: hsl(235, 19%, 35%);

        /*Dark Theme*/
        --navy-950: hsl(235, 21%, 11%);
        --navy-900: hsl(235, 24%, 19%);
        --purple-300: hsl(234, 39%, 85%);
        --purple-100: hsl(236, 33%, 92%);
        --purple-600: hsl(235, 16%, 43%);
        --purple-700: hsl(233, 14%, 35%);
        --purple-800: hsl(237, 14%, 26%);
        --gray-600: hsl(236, 9%, 61%);
    }
</style>
<template>
    <main>
        <section class="relative">

            <div class="header h-63  w-full">
                <img src="./assets/images/bg-desktop-light.jpg" class="w-full h-full"/>
            </div>

            <div class="content-center absolute top-15 left-[22%] w-[50%] flex flex-col justify-center">

                <div class="title-and-action flex flex-row justify-between w-full">
                    <span class="text-4xl text-white font-bold">TODO</span>
                    <img src="./assets/images/icon-moon.svg"/>
                </div>

                <div class="create-new-todo p-4 h-16 flex items-center rounded-md mt-6 mb-6 rounded-mg bg-white w-full">
                    <input type="radio"  class="h-6 w-6"/>
                    <input type="text" @keyup.enter="addTask" v-model="taskTitle" placeholder="Create a new todo" class="ml-4 border-none placeholder-[var(--gray-300)] placeholder:font-bold focus:ring-0 w-full"></input>
                </div>

                <!-- List of todos -->  
                <div v-for="task in filteredTasks" :key="task.id" class="todo-list rounded-md w-full bg-white">
                        <TaskTile :task="task" />
                </div>

                <!-- actions and filters -->
                <div class="actions-and-filters bg-white rounded-md p-6 text-[var(--gray-300)] flex justify-between ">

                    <div class="items-number">
                        <span>{{ filteredTasks.length }} items left</span>
                    </div>

                    <div v-for="filter in filters" class="filters font-bold">
                        <span @click="updateFilter(filter)" class="filter cursor-pointer" :class="[currentFilter === filter ? 'text-[var(--primary-blue-500)]': 'text-[hsl(233, 11%, 84%)]' ]">{{ filter }}</span>
                    </div>

                    <div class="clear-completed">
                        <span @click="taskStore.clearCompleted" class="hover:text-[var(--navy-850)] cursor-pointer">Clear Completed</span>
                    </div>
                </div>

            </div>
        </section>
    </main>
</template>

<script>
    import { ref, computed } from 'vue';
    import TaskTile from "./components/TaskTile.vue"
    import { useTaskStore } from "./stores/TaskStore.js"

    export default {
        components: {
            TaskTile
        },
        setup() {
            const taskStore = useTaskStore();
            const currentFilter = ref('All')
            const taskTitle = ref('')
           
            taskStore.fetchTasks()

            const filters = [
                "All",
                "Active",
                "Completed"
            ];


            const filteredTasks = computed(() => {
                if(currentFilter.value === "All"){
                    return taskStore.tasks
                } else if (currentFilter.value === "Active"){
                    return taskStore.getActiveTasks
                } else if( currentFilter.value === "Completed") {
                    return taskStore.getCompletedTasks
                }
            })

            const updateFilter = (filter) => {
                currentFilter.value = filter
            }

            const addTask = () => {
                if(taskTitle.value.trim().length > 0){
                    taskStore.addTask({
                        id: Math.floor(Math.random() * 10000),
                        title: taskTitle.value,
                        isCompleted: false
                    });
                }
                taskTitle.value = ''
            }


            return {
                taskStore,
                filters,
                filteredTasks,
                updateFilter,
                currentFilter,
                taskTitle,
                addTask
                
            }
        }

    }
</script>
