<template>
  <div class="motion" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
</template>

<style scoped>
.motion { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
i { position: absolute; top: 12%; right: 9%; width: clamp(36px, 9vw, 132px); aspect-ratio: 1; border: 1px solid #ff666a50; border-radius: 13px; transform: rotate(-14deg); animation: drift 4.5s ease-in-out 1 both; box-shadow: 0 0 24px #ff666a18; }
i:nth-child(2) { top: 72%; right: 4%; width: 54px; animation-delay: .3s; }
i:nth-child(3) { top: 66%; right: 44%; width: 64px; animation-delay: .6s; }
i:nth-child(4) { top: 16%; right: 40%; width: 34px; animation-delay: .15s; }
@keyframes drift { 0%,100% { transform: translate(0,0) rotate(-14deg); } 45% { transform: translate(-18px,19px) rotate(14deg); } }
@media(prefers-reduced-motion: reduce) { i { animation: none; } }
</style>
