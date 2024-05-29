
<script setup lang="ts">

import { ref } from 'vue'

const {title, description, linkSrc, imageSrc, background, fileType} = defineProps<{
    title: string,
    description: string,
    linkSrc: string,
    imageSrc: string,
    background: {R: number, G: number, B: number},
    fileType: string,
}>()

</script>

<template>
    <div className="projectCard" :style="`background-color: rgb(${background.R}, ${background.G}, ${background.B});`">
        <img
            :src="imageSrc"
        />
        <div className="card-content" :src="title" >
                <h2 className="card-title">
                    {{ title }}
                </h2>

                <p className="card-description">
                    {{ description }}
                </p>

                <div className="card-bottom">
                    <a
                        :href="linkSrc"
                        className="card-button"
                    >
                        Project Link
                    </a>

                   
                </div>

              
        </div>
    </div>
</template>

<style>
    .projectCard {
        position: relative;

        white-space: normal;
        display: inline-block;

        overflow: hidden;
        border-radius: 12px;
        color: white;

        padding: 10em 0 0;

        min-width: 20ch;
        max-width: 42ch;

        height: 21rem;

        isolation: isolate;

        transform: scale(.95);
        transition: transform 500ms ease;

        > img {
            object-fit: cover;
            position: absolute;
            width: 80%;
            aspect-ratio: 1;
            top: 1.5em;
            border-radius: 10px;
            left: 50%;
            transform: translateX(-50%);
            margin: 0 auto;
            z-index: -1;
        }
    }


    @media (max-width: 600px) {
        .projectCard {
       
            min-width: 30ch;
            max-width: 30ch;

            min-height: 14rem;
            max-height: 14rem;
        }
    }

    .card-content {
        position: relative;
        padding: 1.25rem;
    
        transform: translateY(-4em);

      
        background: linear-gradient(
            hsl(0 0% 0% / 0),
            hsl(0 0% 0% / .2) 10%,
            hsl(0 0% 0% / .6)
        );

        p {
            margin-top: .4rem;
            font-size: 1.15rem;
            font-weight: 500;
        }

   
    }

    .card-title {
        position: relative;
        display: inline-block;

        font-size: min(10vw, 1.75rem);

        padding-bottom: .5em;

       
    }

    .card-button {
        position: relative;
        display: inline-block;

        padding: .5em 1em;

        border-radius: 5px;

        text-decoration: none;

        background-color: rgb(10, 177, 255);
        color: white;
        font-weight: bolder;

        margin-top: 1.5rem;

        transition: background-color 500ms ease;

        &:hover {
            background-color: rgb(0, 150, 255);
        }

        &:focus {
            background-color: rgb(0, 150, 255);
        }
    }

    @media (hover) {
        .projectCard {
            transform: scale(.925);
        }

        .projectCard:hover {
            transform: scale(.95);
        }

        .card-content {
            transform: translateY(14em);
            transition: transform 500ms ease;
        }

        .projectCard:hover .card-content {
            transform: translateY(4.5em);
            transition: transform 500ms ease;
        }

    }


</style>
