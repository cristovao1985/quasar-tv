<template>
  <q-page class="q-ma-md">
    <Player :url="currentUrl" v-if="showPlayer" />

    <q-card bordered flat v-else>
      <q-card class="q-ma-md text-center" bordered flat>
        <h5 class="text-h5 text-primary">Tv Ao Vivo</h5>
      </q-card>

      <!-- ROOT focável: captura DPAD aqui -->
      <div
        ref="focusRoot"
        class="tv-root row q-ma-md"
        tabindex="0"
        @keydown="onDpad"
        @blur="restoreRootFocus"
      >
        <!-- COLUNA: GRUPOS -->
        <div class="col q-mr-md text-center">
          <q-scroll-area style="height: 100vh">
            <q-list dark>
              <q-card v-for="(group, index) in groups" :key="index" bordered flat class="q-mb-sm">
                <q-item
                  clickable
                  v-ripple
                  class="tv-item"
                  :class="{ focused: focusCol === 'groups' && focusGroupIndex === index }"
                  @click="selectGroup(index)"
                  @mouseover="setFocus('groups', index)"
                >
                  <q-item-section>
                    <strong class="text-white">{{ group.name }}</strong>
                  </q-item-section>
                </q-item>
              </q-card>
            </q-list>
          </q-scroll-area>
        </div>

        <!-- COLUNA: CANAIS -->
        <div class="col">
          <q-scroll-area style="height: 100vh">
            <q-list>
              <q-card
                v-for="(channel, index) in channels"
                :key="index"
                bordered
                flat
                class="q-mb-sm"
              >
                <q-item
                  clickable
                  v-ripple
                  class="tv-item"
                  :class="{ focused: focusCol === 'channels' && focusChannelIndex === index }"
                  @click="selectChannel(index)"
                  @mouseover="setFocus('channels', index)"
                >
                  <q-item-section avatar>
                    <q-avatar rounded>
                      <img :src="channel.logo" />
                    </q-avatar>
                  </q-item-section>
                  <q-item-section>
                    <strong class="text-primary">{{ channel.name }}</strong>
                  </q-item-section>
                </q-item>
              </q-card>
            </q-list>
          </q-scroll-area>
        </div>

        <!-- COLUNA: MINI PLAYER -->
        <div class="col q-mx-md">
          <strong class="text-white">{{ currentChannelName }}</strong>
          <Player :url="currentUrl" v-if="showMiniPlayer" />
        </div>
      </div>
    </q-card>
  </q-page>
</template>
<script>
import Player from 'src/components/Player'
import chanellsApi from '../api/channels.api'

export default {
  name: 'ChannelsPage',
  components: { Player },

  data() {
    return {
      channels: [],
      currentUrl: '',
      showPlayer: false,
      showMiniPlayer: false,
      groups: [],
      currentGroup: '',
      currentChannelName: '',

      // TV focus state
      focusCol: 'groups', // 'groups' | 'channels'
      focusGroupIndex: 0,
      focusChannelIndex: 0,
    }
  },

  created() {
    this.addExitListeners()
    this.getGroups()
  },

  mounted() {
    this.$nextTick(() => this.focusRoot())
  },

  methods: {
    // ---------- API ----------
    getGroups() {
      chanellsApi
        .getChannelGroup()
        .then((res) => {
          this.groups = res.data.list || []
          // garante foco inicial
          this.focusCol = 'groups'
          this.focusGroupIndex = 0
          this.$nextTick(() => this.focusRoot())
        })
        .catch((error) => {
          alert('Houve um erro ao listar grupos')
          console.log(error)
        })
    },

    getActiveChannels(groupName) {
      this.channels = []
      return chanellsApi
        .getActiveChannels(groupName)
        .then((res) => {
          this.channels = res.data.list || []
          if (this.channels.length) {
            this.focusChannelIndex = 0
            // inicia preview do primeiro canal automaticamente
            this.startMiniPlayer(this.channels[0])
          } else {
            this.showMiniPlayer = false
            this.currentUrl = ''
            this.currentChannelName = ''
          }
        })
        .catch((error) => {
          alert('Houve um erro ao listar canais')
          console.log(error)
        })
    },

    // ---------- Player actions ----------
    startPlayer(url) {
      this.currentUrl = (url || '').replace(/\.ts(\?.*)?$/, '.m3u8$1').replace('ts', 'm3u8')
      this.showPlayer = true
    },

    startMiniPlayer(channel) {
      if (!channel) return
      this.currentChannelName = channel.name || ''
      this.currentUrl = (channel.url || '').replace(/\.ts(\?.*)?$/, '.m3u8$1').replace('ts', 'm3u8')
      this.showMiniPlayer = true
    },

    stopPlayer() {
      this.showPlayer = false
      // volta o foco pro root após fechar player
      this.$nextTick(() => this.focusRoot())
    },

    // ---------- TV Focus helpers ----------
    focusRoot() {
      const el = this.$refs.focusRoot
      if (el && el.focus) el.focus()
    },

    restoreRootFocus() {
      // se perder foco (TV/webview), recupera
      this.$nextTick(() => this.focusRoot())
    },

    setFocus(col, idx) {
      this.focusCol = col
      if (col === 'groups') this.focusGroupIndex = idx
      if (col === 'channels') this.focusChannelIndex = idx
    },

    // selecionar grupo pelo índice (OK/click)
    async selectGroup(idx) {
      this.focusCol = 'groups'
      this.focusGroupIndex = idx
      const group = this.groups[idx]
      if (!group) return

      this.currentGroup = group.name
      await this.getActiveChannels(group.name)

      // depois de carregar canais, muda para coluna canais
      if (this.channels.length) {
        this.focusCol = 'channels'
        this.focusChannelIndex = 0
      }
    },

    // selecionar canal pelo índice (OK/click)
    selectChannel(idx) {
      this.focusCol = 'channels'
      this.focusChannelIndex = idx
      const ch = this.channels[idx]
      if (!ch) return
      this.startMiniPlayer(ch) // preview ao focar/selecionar
      // se OK/Enter -> abre player full
      // (a chamada do OK está no onDpad)
    },

    // ---------- DPAD handler ----------
    onDpad(e) {
      const code = e.keyCode
      const key = e.key

      // DPAD + teclado
      const LEFT = key === 'ArrowLeft' || code === 37 || code === 21
      const RIGHT = key === 'ArrowRight' || code === 39 || code === 22
      const UP = key === 'ArrowUp' || code === 38 || code === 19
      const DOWN = key === 'ArrowDown' || code === 40 || code === 20
      const OK = key === 'Enter' || code === 13 || code === 66 || code === 23
      const BACK = key === 'Escape' || code === 27 || code === 4 || code === 461

      if (!(LEFT || RIGHT || UP || DOWN || OK || BACK)) return

      e.preventDefault()
      e.stopPropagation()

      // Back/Esc: fecha player se aberto
      if (BACK) {
        if (this.showPlayer) this.stopPlayer()
        else this.$router.back()
        return
      }

      // Mover entre colunas
      if (LEFT) {
        if (this.focusCol === 'channels') this.focusCol = 'groups'
        return
      }
      if (RIGHT) {
        if (this.focusCol === 'groups' && this.channels.length) this.focusCol = 'channels'
        return
      }

      // Navegação vertical
      if (UP) {
        if (this.focusCol === 'groups') {
          this.focusGroupIndex = Math.max(this.focusGroupIndex - 1, 0)
        } else {
          this.focusChannelIndex = Math.max(this.focusChannelIndex - 1, 0)
          const ch = this.channels[this.focusChannelIndex]
          if (ch) this.startMiniPlayer(ch)
        }
        return
      }

      if (DOWN) {
        if (this.focusCol === 'groups') {
          this.focusGroupIndex = Math.min(
            this.focusGroupIndex + 1,
            Math.max(this.groups.length - 1, 0),
          )
        } else {
          this.focusChannelIndex = Math.min(
            this.focusChannelIndex + 1,
            Math.max(this.channels.length - 1, 0),
          )
          const ch = this.channels[this.focusChannelIndex]
          if (ch) this.startMiniPlayer(ch)
        }
        return
      }

      // OK / Enter
      if (OK) {
        if (this.focusCol === 'groups') {
          this.selectGroup(this.focusGroupIndex)
        } else {
          const ch = this.channels[this.focusChannelIndex]
          if (ch) this.startPlayer(ch.url)
        }
      }
    },

    onBack() {
      this.stopPlayer()
    },

    onFullscreenChange() {
      // opcional: se quiser parar ao sair do fullscreen
    },
    addExitListeners() {
      // ESC/BACK global (teclado + controle)
      window.addEventListener('keydown', this.onGlobalKeyDown, true)

      // botão voltar do browser (quando existir)
      window.addEventListener('popstate', this.onBack)

      // (opcional) fullscreen
      document.addEventListener('fullscreenchange', this.onFullscreenChange)
      document.addEventListener('webkitfullscreenchange', this.onFullscreenChange)

      // garante popstate
      try {
        history.pushState({ player: true }, '')
      } catch (e) {
        console.log(e)
      }
    },

    removeExitListeners() {
      window.removeEventListener('keydown', this.onGlobalKeyDown, true)
      window.removeEventListener('popstate', this.onBack)
      document.removeEventListener('fullscreenchange', this.onFullscreenChange)
      document.removeEventListener('webkitfullscreenchange', this.onFullscreenChange)
    },

    onGlobalKeyDown(e) {
      const code = e.keyCode
      const key = e.key

      // ESC (teclado) e BACK (Android/TV)
      const BACK = key === 'Escape' || code === 27 || code === 4 || code === 461

      if (!BACK) return

      // se estiver tocando player, fecha
      if (this.showPlayer) {
        e.preventDefault()
        e.stopPropagation()
        this.stopPlayer()
        return
      }
    },
  },
}
</script>
<style>
.tv-root {
  outline: none;
}

/* item com foco (TV) */
.tv-item {
  transition:
    transform 0.12s ease,
    box-shadow 0.12s ease,
    background 0.12s ease;
  border-radius: 10px;
}

.tv-item.focused {
  transform: scale(1.02);
  box-shadow: 0 0 0 3px #1976d2;
  background: rgba(25, 118, 210, 0.12);
}
</style>
