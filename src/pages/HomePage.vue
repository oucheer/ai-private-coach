<script setup lang="ts">
import { shallowRef } from 'vue'
import AppHeader from '../components/AppHeader.vue'
import FloatingActions from '../components/FloatingActions.vue'
import HeroLayer from '../components/home/HeroLayer.vue'
import PainLayer from '../components/home/PainLayer.vue'
import AiTeamLayer from '../components/home/AiTeamLayer.vue'
import ScenarioLayer from '../components/home/ScenarioLayer.vue'
import MethodLayer from '../components/home/MethodLayer.vue'
import PricingLayer from '../components/home/PricingLayer.vue'

const activeRoleId = shallowRef('researcher')
</script>

<template>
  <AppHeader mode="home" page-key="home" />
  <main>
    <HeroLayer />
    <PainLayer />
    <AiTeamLayer v-model:active-role="activeRoleId" />
    <ScenarioLayer />
    <MethodLayer />
    <PricingLayer />
  </main>
  <FloatingActions cta-href="#pricing" cta-label="咨询与报名" />
</template>
