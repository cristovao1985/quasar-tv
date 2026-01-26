<template>
  <q-page class="q-pa-md">
    <h5 class="q-mb-md text-white">Quasar TV</h5>

    <!-- Root que fica sempre com foco para capturar DPAD -->
    <div ref="focusRoot" class="focus-root" tabindex="0" @keydown="onKeyDown" @blur="restoreFocus">
      <div class="row q-col-gutter-md">
        <div class="col">
          <div
            class="tv-card-wrap"
            :class="{ focused: focusIndex === 0 }"
            @click="activate(0)"
            @mouseover="setFocus(0)"
          >
            <q-card bordered flat class="text-center tv-card-inner">
              <h6 class="text-white">Canais Ao Vivo</h6>
              <q-icon name="live_tv" size="90px" color="primary" />
            </q-card>
          </div>
        </div>

        <div class="col">
          <div
            class="tv-card-wrap"
            :class="{ focused: focusIndex === 1 }"
            @click="activate(1)"
            @mouseover="setFocus(1)"
          >
            <q-card bordered flat class="text-center tv-card-inner">
              <h6 class="text-white">Séries</h6>
              <q-icon name="connected_tv" size="90px" color="primary" />
            </q-card>
          </div>
        </div>

        <div class="col">
          <div
            class="tv-card-wrap"
            :class="{ focused: focusIndex === 2 }"
            @click="activate(2)"
            @mouseover="setFocus(2)"
          >
            <q-card bordered flat class="text-center tv-card-inner">
              <h6 class="text-white">Filmes</h6>
              <q-icon name="movie" size="90px" color="primary" />
            </q-card>
          </div>
        </div>
      </div>

      <!-- Ajuda visual (opcional) -->
      <div class="q-mt-md text-grey-4">Use ◀ ▶ e OK no controle.</div>
    </div>
  </q-page>
</template>

<script>
export default {
  name: 'IndexPage',

  data() {
    return {
      focusIndex: 0,
      // Ajuste se no futuro virar grid:
      cols: 3,
    }
  },

  mounted() {
    // em TV, é essencial garantir foco no root
    this.$nextTick(() => this.focusRoot())
  },

  activated() {
    // se usar <keep-alive>, volta foco quando retornar
    this.$nextTick(() => this.focusRoot())
  },

  methods: {
    focusRoot() {
      const el = this.$refs.focusRoot
      if (el && el.focus) el.focus()
    },

    restoreFocus() {
      // se perder foco por algum motivo, recupera
      this.$nextTick(() => this.focusRoot())
    },

    setFocus(idx) {
      this.focusIndex = idx
    },

    activate(idx) {
      // OK/Enter ou clique
      if (idx === 0) this.$router.push({ name: 'channels' })
      if (idx === 1) this.$router.push({ name: 'series' })
      if (idx === 2) this.$router.push({ name: 'movies' })
    },

    goBack() {
      // botão BACK do controle
      if (this.$router && this.$router.history) this.$router.back()
    },

    onKeyDown(e) {
      // Muitos controles usam keyCode (Android TV / WebView):
      // DPAD: Left 21, Right 22, Up 19, Down 20, Center 23
      // Enter: 66 (Android), 13 (teclado)
      // Back: 4 (Android), 461 (algumas TVs), Escape 27
      const code = e.keyCode
      const key = e.key

      const LEFT = key === 'ArrowLeft' || code === 37 || code === 21
      const RIGHT = key === 'ArrowRight' || code === 39 || code === 22
      const UP = key === 'ArrowUp' || code === 38 || code === 19
      const DOWN = key === 'ArrowDown' || code === 40 || code === 20

      const OK = key === 'Enter' || code === 13 || code === 66 || code === 23
      const BACK = key === 'Escape' || code === 27 || code === 4 || code === 461

      if (!(LEFT || RIGHT || UP || DOWN || OK || BACK)) return

      // evita scroll / comportamento padrão
      e.preventDefault()
      e.stopPropagation()

      if (BACK) return this.goBack()

      // Layout atual: 1 linha com 3 colunas
      if (RIGHT) this.focusIndex = Math.min(this.focusIndex + 1, 2)
      if (LEFT) this.focusIndex = Math.max(this.focusIndex - 1, 0)

      // Se no futuro tiver mais linhas (grid), já fica pronto:
      if (DOWN) this.focusIndex = Math.min(this.focusIndex + this.cols, 2)
      if (UP) this.focusIndex = Math.max(this.focusIndex - this.cols, 0)

      if (OK) this.activate(this.focusIndex)
    },
  },
}
</script>

<style scoped>
/* Fundo e foco estilo TV */
.focus-root {
  outline: none;
}

/* “Card clicável” externo (não depende do foco do q-card) */
.tv-card-wrap {
  border-radius: 14px;
  transition:
    transform 0.12s ease,
    box-shadow 0.12s ease,
    outline-color 0.12s ease;
}

/* Foco: borda e zoom, estilo TV */
.tv-card-wrap.focused {
  transform: scale(1.04);
  box-shadow: 0 0 0 4px #1976d2;
}

/* Card interno ocupa tudo bonitinho */
.tv-card-inner {
  min-height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;
}

/* Em TV, sempre bom aumentar “hit area” */
.tv-card-wrap:hover {
  transform: scale(1.02);
}
</style>
