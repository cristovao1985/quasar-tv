<template>
  <q-page class="q-ma-md">
    <h5>Quasar Tv</h5>

    <div class="row q-col-gutter-md">
      <div class="col">
        <q-card
          ref="cards"
          tabindex="0"
          bordered
          flat
          class="text-center card"
          style="min-height: 400px"
          @click="navigate('channels')"
          @keydown.enter.prevent="navigate('channels')"
          @keydown.space.prevent="navigate('channels')"
        >
          <h6>Canais Ao Vivo</h6>
          <q-icon name="live_tv" size="100px" color="primary" />
        </q-card>
      </div>

      <div class="col">
        <q-card
          ref="cards"
          tabindex="0"
          bordered
          flat
          class="text-center card"
          style="min-height: 400px"
        >
          <h6>Séries</h6>
          <q-icon name="connected_tv" size="100px" color="primary" />
        </q-card>
      </div>

      <div class="col">
        <q-card
          ref="cards"
          tabindex="0"
          bordered
          flat
          class="text-center card"
          style="min-height: 400px"
        >
          <h6>Filmes</h6>
          <q-icon name="movie" size="100px" color="primary" />
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
export default {
  name: 'IndexPage',
  data() {
    return {}
  },
  mounted() {
    this.focusFirstCard()
    window.addEventListener('keydown', this.onKey)
  },
  methods: {
    navigate(path) {
      this.$router.push({ name: path })
    },

    focusFirstCard() {
      this.$nextTick(() => {
        const first = this.$refs.cards?.[0]
        if (first?.$el) first.$el.focus()
      })
    },

    onKey(e) {
      const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']
      if (!keys.includes(e.key)) return

      const cards = this.$refs.cards
      if (!cards?.length) return

      const active = document.activeElement
      const index = cards.findIndex((c) => c.$el === active)
      if (index === -1) return

      e.preventDefault()

      let next = index

      // layout horizontal
      if (e.key === 'ArrowRight') next = Math.min(index + 1, cards.length - 1)
      if (e.key === 'ArrowLeft') next = Math.max(index - 1, 0)

      // se quiser tratar ↑ ↓ futuramente
      if (e.key === 'ArrowDown') next = index
      if (e.key === 'ArrowUp') next = index

      cards[next].$el.focus()
    },
  },
}
</script>

<style>
.card {
  cursor: pointer;
}
</style>
