<template>
  <div class="home">
    <HeroSection />
    <AboutSection />
    <SkillsSection />
    <TimelineSection />
    <LatestPostsSection />
  </div>
</template>

<script setup>
import HeroSection from '@/components/home/HeroSection.vue'
import AboutSection from '@/components/home/AboutSection.vue'
import SkillsSection from '@/components/home/SkillsSection.vue'
import TimelineSection from '@/components/home/TimelineSection.vue'
import LatestPostsSection from '@/components/home/LatestPostsSection.vue'
</script>

<style scoped>
.home {
  background: #0b1021;
}
</style>
