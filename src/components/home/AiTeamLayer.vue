<script setup lang="ts">
import { computed } from 'vue'
import { AI_ROLES } from '../../data/home'
import GoldIcon from '../GoldIcon.vue'

const activeRole = defineModel<string>('activeRole', { required: true })
const currentRole = computed(() => AI_ROLES.find((r) => r.id === activeRole.value) || AI_ROLES[0])

// 以 400×400 坐标系计算六个席位坐标，保证连线与席位严格对齐
const seats = computed(() =>
  AI_ROLES.map((role, index) => {
    const angle = (Math.PI * 2 * index) / AI_ROLES.length - Math.PI / 2
    const x = 200 + 146 * Math.cos(angle)
    const y = 200 + 146 * Math.sin(angle)
    return { role, x, y, left: `${(x / 400) * 100}%`, top: `${(y / 400) * 100}%` }
  }),
)
</script>

<template>
  <section id="ai-team" class="section team-section">
    <div class="container">
      <div class="team-head">
        <h2 class="section-title">不慌，我们将带您从「AI 对话框的使用者」，<br />转变为「AI 员工的管理者」。</h2>
        <p class="section-lead">我们将根据您的行业、业务和个人工作习惯，通过一对一的指导，帮您搭建一支各司其职、协同工作、随时可以调用的 AI 团队。</p>
      </div>

      <div class="orbit-shell" v-reveal>
        <div class="orbit-head">
          <span>您的私人 AI 团队席位图</span>
          <span class="mono orbit-status">6 SEATS · READY</span>
        </div>

        <div class="orbit-stage">
          <svg class="orbit-svg" viewBox="0 0 400 400" aria-hidden="true">
            <circle cx="200" cy="200" r="146" fill="none" stroke="rgba(198,161,91,0.22)" stroke-width="0.8" />
            <circle cx="200" cy="200" r="112" fill="none" stroke="rgba(198,161,91,0.12)" stroke-width="0.8" stroke-dasharray="3 5" />
            <circle class="pulse-ring" cx="200" cy="200" r="56" fill="none" stroke="rgba(198,161,91,0.35)" stroke-width="0.8" />
            <template v-for="seat in seats" :key="seat.role.id">
              <line
                x1="200"
                y1="200"
                :x2="seat.x"
                :y2="seat.y"
                :stroke="activeRole === seat.role.id ? '#E8CD92' : 'rgba(198,161,91,0.18)'"
                :stroke-width="activeRole === seat.role.id ? '1.4' : '0.8'"
              />
              <circle :cx="seat.x" :cy="seat.y" r="2.4" :fill="activeRole === seat.role.id ? '#E8CD92' : '#8E6D32'" />
            </template>
          </svg>

          <div class="orbit-center">
            <span class="center-kicker">决策者</span>
            <strong>您</strong>
            <span class="center-sub">目标 · 判断 · 拍板</span>
          </div>

          <button
            v-for="seat in seats"
            :key="seat.role.id"
            type="button"
            class="orbit-seat"
            :class="{ 'is-active': activeRole === seat.role.id }"
            :style="{ left: seat.left, top: seat.top }"
            :aria-pressed="activeRole === seat.role.id"
            @click="activeRole = seat.role.id"
            @mouseenter="activeRole = seat.role.id"
          >
            <span class="seat-name">{{ seat.role.shortName }}</span>
          </button>
        </div>

        <div class="seat-pad" aria-label="选择 AI 员工查看详情">
          <button
            v-for="role in AI_ROLES"
            :key="role.id"
            type="button"
            class="seat-card"
            :class="{ 'is-active': activeRole === role.id }"
            :aria-pressed="activeRole === role.id"
            @click="activeRole = role.id"
          >
            <span class="sc-top">
              <span class="sc-icon"><GoldIcon :name="role.icon" :size="17" /></span>
            </span>
            <span class="sc-name">{{ role.shortName }}</span>
          </button>
        </div>

        <div class="orbit-detail" aria-live="polite">
          <Transition name="fade-swap" mode="out-in">
            <div :key="currentRole.id" class="detail-inner">
              <div class="od-top">
                <b>{{ currentRole.name }}</b>
                <span class="mono">{{ currentRole.enTag }}｜{{ currentRole.capability }}</span>
              </div>
              <p>{{ currentRole.description }}</p>
              <div class="od-focus">{{ currentRole.focus }}</div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.team-section {
  background:
    radial-gradient(980px 600px at 50% 36%, rgba(207, 164, 88, 0.11), transparent 68%),
    linear-gradient(180deg, rgba(8, 9, 11, 0.62), rgba(8, 9, 11, 0.48));
  scroll-margin-top: calc(var(--header-h) + 12px);
}

.team-head {
  max-width: 920px;
  margin: 0 auto 44px;
  text-align: center;
}

.team-head .section-lead {
  margin: 0 auto;
}

.orbit-shell {
  position: relative;
  max-width: 780px;
  margin: 0 auto;
  background:
    radial-gradient(520px 320px at 50% 22%, rgba(207, 164, 88, 0.08), transparent 72%),
    linear-gradient(165deg, rgba(36, 33, 27, 0.9), rgba(14, 14, 17, 0.95));
  border: 1px solid rgba(207, 164, 88, 0.3);
  border-radius: 8px 32px 32px 32px;
  padding: 26px 32px 30px;
  box-shadow: 0 44px 100px -44px rgba(0, 0, 0, 0.86), 0 0 90px -48px rgba(207, 164, 88, 0.26), inset 0 1px 0 rgba(233, 208, 154, 0.14);
}

.orbit-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: var(--gold-200);
  letter-spacing: 0.06em;
}

.orbit-status {
  font-size: 10.5px;
  color: var(--text-muted);
}

.orbit-stage {
  position: relative;
  width: 100%;
  max-width: 470px;
  aspect-ratio: 1;
  margin: 14px auto 20px;
}

.orbit-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.pulse-ring {
  animation: ringBreath 4.5s ease-in-out infinite;
  transform-origin: 200px 200px;
}

@keyframes ringBreath {
  0%, 100% { transform: scale(1); opacity: 0.45; }
  50% { transform: scale(1.08); opacity: 0.12; }
}

.orbit-center {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 118px;
  height: 118px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #4d3f26, #262019 72%);
  border: 1px solid var(--gold-line-strong);
  box-shadow: 0 0 44px rgba(223, 185, 110, 0.24), inset 0 0 20px rgba(223, 185, 110, 0.12);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.orbit-center strong {
  font-family: var(--font-serif);
  font-size: 36px;
  color: var(--gold-200);
  line-height: 1.05;
}

.center-kicker,
.center-sub {
  font-size: 9.5px;
  color: var(--text-muted);
  letter-spacing: 0.08em;
}

.orbit-seat {
  position: absolute;
  transform: translate(-50%, -50%);
  min-width: 122px;
  padding: 9px 12px;
  background: rgba(36, 33, 28, 0.95);
  border: 1px solid rgba(198, 161, 91, 0.24);
  border-radius: 6px 14px 14px 14px;
  color: var(--text-body);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  transition: transform 0.22s var(--ease-standard), background-color 0.2s, border-color 0.2s, color 0.2s;
  z-index: 2;
}

.orbit-seat:hover,
.orbit-seat.is-active {
  background: linear-gradient(150deg, rgba(223, 185, 110, 0.28), rgba(52, 43, 27, 0.96));
  border-color: var(--gold-400);
  color: var(--text-main);
  transform: translate(-50%, -50%) scale(1.05);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45);
}

.seat-name {
  font-family: var(--font-serif);
  font-size: 13.5px;
  white-space: nowrap;
}

/* 与席位图席位同款的可选角色卡 */
.seat-pad {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 16px;
}

.seat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 15px 12px 17px;
  background: linear-gradient(150deg, rgba(40, 36, 29, 0.92), rgba(22, 21, 20, 0.95));
  border: 1px solid rgba(207, 164, 88, 0.22);
  border-radius: 6px 16px 16px 16px;
  box-shadow: inset 0 1px 0 rgba(233, 208, 154, 0.08);
  color: var(--text-body);
  text-align: center;
  transition: border-color 0.24s ease, background-color 0.24s ease, transform 0.28s var(--ease-out), box-shadow 0.28s ease;
}

.seat-card:hover {
  border-color: rgba(233, 208, 154, 0.42);
  transform: translateY(-3px);
  box-shadow: 0 18px 36px -22px rgba(0, 0, 0, 0.85);
}

.seat-card.is-active {
  background: linear-gradient(150deg, rgba(223, 185, 110, 0.26), rgba(44, 35, 21, 0.96));
  border-color: var(--gold-400);
  color: var(--text-main);
  box-shadow: 0 16px 34px -20px rgba(207, 164, 88, 0.4), inset 0 1px 0 rgba(255, 238, 196, 0.2);
}

.sc-top {
  display: flex;
  align-items: center;
  justify-content: center;
}

.sc-icon {
  color: var(--gold-400);
  display: inline-flex;
}

.sc-name {
  font-family: var(--font-serif);
  font-size: 16px;
  color: var(--text-main);
}

.orbit-detail {
  min-height: 150px;
  padding: 20px 22px;
  background: rgba(198, 161, 91, 0.05);
  border: 1px solid rgba(198, 161, 91, 0.16);
  border-radius: 12px;
}

.od-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 8px;
}

.od-top b {
  font-family: var(--font-serif);
  font-size: 18px;
  color: var(--gold-200);
}

.od-top span {
  font-size: 11px;
  color: var(--text-muted);
}

.orbit-detail p {
  font-size: 14px;
  line-height: 1.8;
  color: var(--text-body);
}

.od-focus {
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid rgba(198, 161, 91, 0.12);
  font-size: 12px;
  color: var(--gold-300);
}

@media (max-width: 640px) {
  .team-head {
    text-align: left;
    margin-bottom: 32px;
  }
  .orbit-shell {
    padding: 18px 14px 20px;
  }
  .orbit-stage {
    margin: 10px auto 16px;
  }
  .orbit-seat {
    min-width: 88px;
    padding: 6px 6px;
  }
  .seat-name {
    font-size: 11px;
  }
  .orbit-center {
    width: 84px;
    height: 84px;
  }
  .orbit-center strong {
    font-size: 27px;
  }
  .center-sub {
    font-size: 8.5px;
  }
  .seat-pad {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .sc-name {
    font-size: 14.5px;
  }
  .orbit-detail {
    min-height: 0;
    padding: 16px;
  }
}
</style>
