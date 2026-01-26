<template>
  <q-page class="q-ma-md">
    <h5>Quasar Tv</h5>
    <div class="row">
      <div class="col q-mr-md">
        <q-card
          bordered
          flat
          class="text-center card"
          @click="navigate('channels')"
          style="min-height: 400px"
        >
          <h6>Canais Ao Vivo</h6>
          <q-icon name="live_tv" size="100px" color="primary" />
        </q-card>
      </div>
      <div class="col q-mr-md">
        <q-card bordered flat class="text-center card" style="min-height: 400px">
          <h6>Séries</h6>
          <q-icon name="connected_tv" size="100px" color="primary" />
        </q-card>
      </div>
      <div class="col">
        <q-card bordered flat class="text-center card" style="min-height: 400px">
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
  methods: {
    navigate(path) {
      this.$router.push({ name: path })
    },
  },
}
</script>

<style>
.card {
  cursor: pointer;
}
</style>
