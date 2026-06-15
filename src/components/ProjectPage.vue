
<script setup lang="ts">

import { ref } from 'vue'

import ProjectCard from './ProjectCard.vue'

const projects = [
    {
        title: "Draw Tower Race",
        description: "A game I created & maintained under the employer Serunite. Peak CCU: 350K",
        imageSrc:"https://i.imgur.com/xK5Mu6H.png",
        fileType: "lua",
        background: {R: 87, G: 122, B: 255},
        linkSrc: "https://www.roblox.com/games/73956553001240/Volleyball-Legends",
    },
    {
        title: "Draw Tower Race",
        description: "A game I created under the employer Serunite",
        imageSrc:"https://i.imgur.com/fPYFkiE.png",
        fileType: "lua",
        background: {R: 87, G: 122, B: 255},
        linkSrc: "https://www.roblox.com/games/18756924020/Draw-Tower-Race",
    },

    {
        title: "Drive and Crash",
        description: "A game I created under the employer Serunite",
        imageSrc:"https://i.imgur.com/TPzRXyJ.png",
        fileType: "lua",
        background: {R: 255, G: 122, B: 158},
        linkSrc: "https://www.roblox.com/games/18372257158/Drive-and-Crash-Into-People",
    },

    {
        title: "Chromatic Sync",
        description: "3rd place in the Roblox Connect 2023 Game Jam, theme 'Parallelism'",
        imageSrc:"https://i.imgur.com/CnqbpMn.png",
        fileType: "lua",
        background: {R: 66, G: 86, B: 158},
        linkSrc: "https://www.roblox.com/games/14231965598/Chromatic-Sync",
    },

    {
        title: "Total Chaos",
        description: "Roblox Connect 2024 Game Jam,'Unexpected Development'",
        imageSrc:"https://i.imgur.com/09BJSJ8.png",
        fileType: "lua",
        background: {R: 212, G: 158, B: 148},
        linkSrc: "https://www.roblox.com/games/16127165234/Total-Chaos",
    },

    {
        title: "DataKeep",
        description: "A Promise-based DataStore library in Lua, using Roblox's DatastoreService",
        imageSrc:"https://i.imgur.com/u5nF2jN.png",
        fileType: "lua",
        background: {R: 53, G: 53, B: 53},
        linkSrc: "https://noahrepublic.github.io/DataKeep/",
    },
    
    {
        title: "This Website",
        description: "Created in JS with Vue and CSS deployed with Github Pages",
        imageSrc:"https://i.imgur.com/92XUWY4.jpeg",
        fileType: "lua",
        background: {R: 212, G: 212, B: 212},
        linkSrc: "https://github.com/noahrepublic/portfolio",
    },

    

]

</script>

<template>
    <section id="resume-page">
        <div className="resume-page-container">
            <ProjectCard
                v-for="project in projects"
                :title="project.title"
                :description="project.description"
                :imageSrc="project.imageSrc"
                :fileType="project.fileType"
                :linkSrc="project.linkSrc"
                :background="project.background"
            />
        </div>
    </section>

    
</template>

<style>

   
    #resume-page {
        max-width: min(95%, 100% - 0.75rem);

        position: relative;
        top: 55%;
    }

    .resume-header {
        white-space: nowrap;
        overflow: auto;

        margin-left: 2%;
        margin-top: 4%;

        font-size: 2.5rem;
    }

    .resume-page-container {
        white-space: nowrap;
        overflow: auto;
   
        margin-left: 2.5rem;
        margin-right: 2.5rem;

        top: 7rem;
        position: relative;

        width: 100%;
    }


    @media (max-width: 600px) {
   

        .resume-page-container {
            white-space: nowrap;
            overflow: auto;
    
            margin-left: .1rem;
            margin-right: .1rem;

            position: relative;
            top: 14rem;

            width: 100%;
        }
    }

</style>
