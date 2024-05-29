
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
        <div>
            <h1 :class="introHeader">
                Hi. I am,
                <h2 :class="introHeader2">Noah Williams</h2>
            </h1>

            <p :class="introParagraph">
                I'm a Canadian programmer who enjoys messing with computers
            </p>
        </div>
    </section>
    

    <section id="intro-stats">
        <ul>
            <li>``
                <h3>{{ timeProgramming }}</h3>
                <p>years programming</p>
            </li>
        </ul>

        <ul>
            <li>
                <h3>{{ Intl.NumberFormat('en-US', {
                    notation: "compact",
                    maximumFractionDigits: 1
                    }).format(githubContributions) }}
                </h3>
                <p>public contributions</p>
            </li>
        </ul>

        <ul>
            <li>
                <h3>{{ Intl.NumberFormat('en-US', {
                    notation: "compact",
                    maximumFractionDigits: 1
                    }).format(linesWrote) }}
                </h3>
                <p>lines committed</p>
            </li>
        </ul>
    </section>

</template>

<style>

.introHeader {
    font-size: 4rem;

    position: absolute;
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
    position: absolute;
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
        font-size: min(10vw, 7.15rem);
    }
}
.introParagraph {
    position: relative;

    float: left;

    text-wrap: wrap;
    inline-size: 60vw;

    top: 20rem;
    left: 5rem;
}


#intro-container {
    max-width: clamp(95%, calc(100% - .75rem));

   position: relative;
   margin-top: 2rem;

   > div {
        > h1 {
            font-size: clamp(1.1rem, 5.25vw, 3.75rem);

            > h2 {
                font-size: clamp(1rem, 12.5vw, 7.75rem);
            }
        }

        > p {
            font-size: clamp(1.015rem, 3.125vw, 2rem);
            font-weight: 400;
            max-width: 70rem;
        }
        margin-bottom: 3rem;
   }

   
}

#intro-stats {

    position: relative;

    top: 16%;
    right: 5%;
  
    li {
        list-style: none;
    }

    h3, p {
        text-align: right;
    }

    h3 {
        font-size: clamp(1rem, 5vw, 2.5rem);
        margin-bottom: -1rem;
    }

    p {
     
        font-size: clamp(.5rem, 4vw, 1.25rem);
        opacity: .8;
    }
}

@media (max-width: 600px) {
    .introParagraph {
        position: relative;

        float: left;

        text-wrap: wrap;
        inline-size: 60vw;

        top: 7rem;
        left: 2rem;
    }

    #intro-stats {

        position: relative;

        top: 10rem;
        right: 5%;

    }


}


</style>
