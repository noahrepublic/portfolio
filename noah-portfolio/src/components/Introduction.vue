
<script setup lang="ts">

import { reactive, ref } from 'vue'
import axios from 'axios';

// we need to also use .get on each takes owner, and repo


const introHeader = ref('introHeader')
const introHeader2 = ref('introHeader2')
const introParagraph = ref('introParagraph')
const showOffText = ref('showOffText')

const roughStart = new Date("06/19/2021");
const now = new Date();

const programmingSince = (now.getTime() - roughStart.getTime()) / (1000 * 3600 * 24 * 365.25)

const timeProgramming = ref(programmingSince.toFixed(1))
const githubContributions = ref(0)
const linesWrote = ref(0)


axios.get("https://raw.githubusercontent.com/noahrepublic/contribute-counter/main/contributions.txt").then((response) => {
    const data = response.data

    githubContributions.value = data
})

axios.get("https://raw.githubusercontent.com/noahrepublic/contribute-counter/main/linesWrote.txt").then((response) => {
    const data = response.data

    linesWrote.value = data
})

</script>

<template>
    <section id="intro-container">
        <h1 :class="introHeader">
        Hi. I am,
        <h2 :class="introHeader2">Noah Williams</h2>
        </h1>

    <p :class="introParagraph">
        I'm a Canadian programmer who enjoys messing with computers
    </p>
    </section>
    

    <section id="intro-stats">
        <ul>
            <li>
                <h3>{{ timeProgramming }}</h3>
                <p>years programming</p>
            </li>
        </ul>

        <ul>
            <li>
                <h3>{{ Intl.NumberFormat('en-US', {
  notation: "compact",
  maximumFractionDigits: 1
}).format(githubContributions) }}</h3>
                <p>public contributions</p>
            </li>
        </ul>

        <ul>
            <li>
                <h3>{{ Intl.NumberFormat('en-US', {
  notation: "compact",
  maximumFractionDigits: 1
}).format(linesWrote) }}</h3>
                <p>lines committed</p>
            </li>
        </ul>
    </section>

</template>

<style>

.introHeader {
    font-size: 4rem;

    margin-left: 1em;
    
    float: left;
    margin-top: 4%;

     span {
        position: relative;
        display: flex;
    
        h2 {
            opacity: .5;
            padding-right: .35em;
            margin-top: 2em;
            font-size: min(11.5vw, 3.75rem);
        }
    }
    
    p {
        white-space: normal;
        font-size: min(5vw, 2.15rem);
    }


}

.introHeader2 {
    font-size: 10rem;
    white-space: nowrap;

    margin-top: 0%;
    

     span {
        position: relative;
        display: flex;
    
        h2 {
            opacity: .5;
            padding-right: .35em;
            margin-top: 2em;
            font-size: min(11.5vw, 3.75rem);
        }
    }
    
    p {
        white-space: normal;
        font-size: min(5vw, 2.15rem);
    }
}


.introParagraph {
    font-size: 2.5rem;
    white-space: nowrap;

    margin-right: 50%;

    position: absolute;
    top: 35%;
    left: 5%;
 

     span {
        position: relative;
        display: flex;
    
        h2 {
            opacity: .5;
            padding-right: .35em;
            margin-top: 2em;
            font-size: min(11.5vw, 3.75rem);
        }
    }
    
    p {
        white-space: normal;
        font-size: min(5vw, 2.15rem);
    }


}

#intro-container {
    max-width: clamp(95%, calc(100% - .75rem));

   
}

#intro-stats {

    position: absolute;

    top: 16%;
    right: 5%;
    li {
        list-style: none;
    }

    h3, p {
        text-align: right;
    }

    h3 {
        font-size: clamp(1rem, 9vw, 2.5rem);
    }

    p {
        margin-top: -40px;
        font-size: clamp(.5rem, 4vw, 1.25rem);
        opacity: .8;
    }
}

</style>
