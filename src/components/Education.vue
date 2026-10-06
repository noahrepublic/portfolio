<template>
  <section id="education" class="container">
    <h2>Education</h2>

    <div class="entry">
      <h3>High School</h3>
      <p class="average"><strong>93.71%</strong> average</p>
    </div>
  </section>
</template>

<style scoped>
#education {
  padding-bottom: 5rem;
}

h2 {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  margin-bottom: 1.5rem;
}

.entry {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  padding: 1.1rem 1.3rem;
  border: 1px solid #e6e6e6;
  border-radius: 12px;
}

h3 {
  font-size: 1.25rem;
}

.average {
  font-size: 1.1rem;
  opacity: 0.65;
}

.average strong {
  opacity: 1;
  color: #000;
}
</style>
