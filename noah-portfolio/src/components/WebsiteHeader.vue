
<script setup lang="ts">

import { ref } from 'vue'

const pageTitle = ref('header')

</script>

<template>
  <h1 :class="pageTitle">noahrepublic</h1>
</template>

<style>
.header {
  font-size: 1.5rem;
  white-space: nowrap;

  vertical-align: top;

  margin-left: 1em;
  
  float: left;

  margin-top: .25em;;
  z-index: 1;

  top: 0;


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
</style>
