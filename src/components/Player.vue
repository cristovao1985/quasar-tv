<template>
  <q-page>
    <video :src="url" autoplay controls playsinline ref="video" style="width: 100%; height: 100%" />
  </q-page>
</template>

<script>
export default {
  props: ['url'],
  name: 'PlayerComponent',
  created() {
    //this.playFullscreen()
  },
  methods: {
    playFullscreen() {
      const v = this.$refs.video

      v.play()

      // Fullscreen cross-browser
      if (v.requestFullscreen) v.requestFullscreen()
      else if (v.webkitRequestFullscreen) v.webkitRequestFullscreen()
      else if (v.msRequestFullscreen) v.msRequestFullscreen()
    },
  },
}
</script>
