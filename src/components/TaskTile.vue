<template>
    <div class="flex justify-between group cursor-pointer items-center p-6">
        <div class="">
            <input type="checkbox" class="h-6 w-6 rounded-full" @change="taskStore.toggleTask(task.id)" :checked="task.isCompleted"/>
            <span class="ml-[1em]" :class="[task.isCompleted ? 'text-[var(--gray-300)] line-through' : 'text-[var(--navy-850)]' ]"> {{ task.title }} </span>
        </div>
        <div class="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <img @click="taskStore.removeTask(task.id)" src="./../assets/images/icon-cross.svg"/>
        </div>
    </div>
        <hr class="text-gray">
</template>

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

<script>
    import { useTaskStore } from './../stores/TaskStore.js'
    export default {
        props: ['task'],
        setup(){
           
            const taskStore = useTaskStore();

            return {
                taskStore
            }
           
        }
    }
</script>