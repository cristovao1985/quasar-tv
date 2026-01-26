<template>
  <q-page class="q-ma-md">
    <Player :url="currentUrl" v-if="showPlayer" />
    <q-card bordered flat v-else>
      <q-card class="q-ma-md text-center" bordered flat>
        <h5 class="text-h5 text-primary">Tv Ao Vivo</h5>
      </q-card>
      <div class="row q-ma-md">
        <div class="col q-mr-md text-center">
          <q-scroll-area style="height: 100vh">
            <q-list v-for="(group, index) in groups" :key="index" dark>
              <q-card bordered flat class="q-mb-sm">
                <q-item
                  clickable
                  v-ripple
                  @click="getActiveChannels(group.name)"
                  tabindex="0"
                  ref="groupItems"
                >
                  <q-item-section>
                    <strong class="text-white">
                      {{ group.name }}
                    </strong>
                  </q-item-section>
                </q-item>
              </q-card>
            </q-list>
          </q-scroll-area>
        </div>
        <div class="col">
          <q-scroll-area style="height: 100vh">
            <q-list v-for="(channel, index) in channels" :key="index">
              <q-card bordered flat class="q-mb-sm">
                <q-item
                  clickable
                  v-ripple
                  @click="startPlayer(channel.url)"
                  @mouseover="startMiniPlayer(channel)"
                  @focus="startMiniPlayer(channel)"
                >
                  <q-item-section avatar>
                    <q-avatar rounded>
                      <img :src="channel.logo" />
                    </q-avatar>
                  </q-item-section>
                  <q-item-section>
                    <strong class="text-primary">
                      {{ channel.name }}
                    </strong>
                  </q-item-section>
                </q-item>
              </q-card>
            </q-list>
          </q-scroll-area>
        </div>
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
    }
  },
  created() {
    this.addExitListeners()
    this.getGroups()
  },
  mounted() {
    this.focusFirstGroup()
  },
  watch: {
    groups() {
      this.focusFirstGroup()
    },
  },
  methods: {
    getGroups() {
      chanellsApi
        .getChannelGroup()
        .then((res) => {
          this.groups = res.data.list
        })
        .catch((error) => {
          alert('Houve um erro ao listar grupos')
          console.log(error)
        })
    },
    getActiveChannels(group) {
      this.channels = []
      chanellsApi
        .getActiveChannels(group)
        .then((res) => {
          this.channels = res.data.list
          this.currentUrl = this.channels[0].url
          this.currentChannelName = this.channels[0].name
          this.showMiniPlayer = true
        })
        .catch((error) => {
          alert('Houve um erro ao listar canais')
          console.log(error)
        })
    },
    startPlayer(url) {
      this.currentUrl = url.replace('ts', 'm3u8')
      this.showPlayer = true
    },
    startMiniPlayer(channel) {
      this.currentChannelName = channel.name
      this.currentUrl = channel.url.replace('ts', 'm3u8')
      this.showMiniPlayer = true
    },
    stopPlayer() {
      this.showPlayer = false
    },
    addExitListeners() {
      // ESC
      window.addEventListener('keydown', this.onKeyDown)

      // Botão voltar (browser / Android)
      window.addEventListener('popstate', this.onBack)

      // Saída de fullscreen (controle do player ou ESC)
      document.addEventListener('fullscreenchange', this.onFullscreenChange)
      document.addEventListener('webkitfullscreenchange', this.onFullscreenChange)

      // Garante que o "voltar" dispare
      history.pushState({ player: true }, '')
    },
    onKeyDown(e) {
      if (e.key === 'Escape') {
        this.stopPlayer()
      }
    },
    onBack() {
      this.stopPlayer()
    },
    onExit(reason) {
      console.log('reason', reason)

      this.stopPlayer()
    },
    focusFirstGroup() {
      this.$nextTick(() => {
        const first = this.$refs.groupItems?.[0]
        if (first?.$el) {
          first.$el.focus()
        }
      })
    },
  },
}
</script>

<style></style>
