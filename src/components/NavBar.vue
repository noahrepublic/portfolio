
<script setup lang="ts">

import { ref } from 'vue'


</script>

<template>
  <header id='primary-header'>
            <h1>noahrepublic</h1>

            <button
                id='mobile-nav-toggle'
                aria-controls='primary-navigation'
                aria-expanded='false'
            >
                <span className='sr-only'>Menu</span>
            </button>

            <nav>
                <ul id='primary-navigation' data-visible='false'>

                    <li>
                        <RouterLink to="/" id="button">Home</RouterLink>
                    </li>
                    <li>
                        <RouterLink to="/socials" id="button">Socials</RouterLink>
                    </li>
                </ul>
            </nav>
        </header>
    )
</template>

<style>

#primary-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: white;

    position: fixed;
    top: .2em;
    left: 1.25em;
   
    z-index: 2;

 
    width: 100%;
    padding: .25em 1.5em;

    > h1 {
        font-size: min(4.5vw, 1.5rem);
    }
}

#primary-navigation {
    display: flex;
    list-style: none;

    position: relative;

    right: 3rem;

    > li {
        margin-inline-end: 1.25em;

        > #button {
            color: black;
            text-decoration: none;

            font-weight: bold;

            font-size: min(2.75vw, 1.5rem);

            transform: scale(0.95)
        }

        :hover {
            cursor: pointer;
            opacity: .5;

            transition: 0.05s;
            transform: scale(1);
        }
    }
}

#mobile-nav-toggle {
    display: none;
}

@media (max-width: 35em) {

    #primary-navigation {
        position: fixed;
        inset: 0 0 0 45%;
        gap: 1.25em;

        flex-direction: column;
        padding: clamp(5em, 20vh, 10em) 2em;
        background: rgb(250,250,250);
        transform: translateX(100%);
        transition: transform 200ms ease-out;

        > li {
            > button {
                font-weight: bold;
                font-size: 1.25rem;
            }
        }
    }

    #primary-header {
        left: .15em;
    }

    #primary-navigation[data-visible="true"] {
        transform: translateX(0%);
    }

    #mobile-nav-toggle[aria-expanded='true'] {
        background-image: url("https://icones.pro/wp-content/uploads/2022/05/icone-fermer-et-x-noir.png");
        width: 1.5rem;
    }
}
</style>
