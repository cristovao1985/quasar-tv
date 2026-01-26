<template>
  <q-layout view="lHh Lpr lFf">
    <!-- <q-header elevated>
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title> Quasar Tv </q-toolbar-title>

        <div>Quasar v{{ $q.version }}</div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header> Essential Links </q-item-label>

        <EssentialLink v-for="link in linksList" :key="link.title" v-bind="link" />
      </q-list>
    </q-drawer> -->

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script>
import { defineComponent, ref } from 'vue'
//import EssentialLink from 'components/EssentialLink.vue'

const linksList = [
  {
    title: 'Tv Ao Vivo',
    caption: 'Canais',
    icon: 'live_tv',
    link: '#/channels',
  },
  // {
  //   title: 'Séries',
  //   caption: 'github.com/quasarframework',
  //   icon: 'code',
  //   link: '#/series',
  // },
  // {
  //   title: 'Filmes',
  //   caption: 'chat.quasar.dev',
  //   icon: 'chat',
  //   link: '#/filmes',
  // },
]

export default defineComponent({
  name: 'MainLayout',

  components: {
    //EssentialLink,
  },

  setup() {
    const leftDrawerOpen = ref(false)

    return {
      linksList,
      leftDrawerOpen,
      toggleLeftDrawer() {
        leftDrawerOpen.value = !leftDrawerOpen.value
      },
    }
  },
})
</script>
