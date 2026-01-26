import axios from 'axios'
const headers = {
  'XC-TOKEN': 'A_lvztrizMOUyU2WFNYSNGCatVYQ5MJzajiemv8U',
}

export default {
  insertChannel: async (channel) => {
    const data = channel

    return await axios({
      method: 'POST',
      url: `https://nocodb.lineasoft.com.br/api/v2/tables/m9j69n6g5623wmz/records`,
      headers,
      data,
    })
  },
  getAllChannels: async () => {
    return await axios({
      method: 'get',
      url: '',
    })
  },
  getActiveChannels: async (group) => {
    return await axios({
      method: 'GET',
      url: `https://nocodb.lineasoft.com.br/api/v2/tables/m9j69n6g5623wmz/records?where=(active,eq,true)~and(sub_group,like,${group})&sort=name&limit=100`,
      headers,
    })
  },
  getGroupedChannels: async () => {
    return await axios({
      method: 'GET',
      url: `https://nocodb.lineasoft.com.br/api/v2/tables/m9j69n6g5623wmz/records?offset=0&limit=100&where=&viewId=vwfawl90obb9k2no`,
      headers,
    })
  },
  getChannelGroup: async () => {
    return await axios({
      method: 'GET',
      url: `https://nocodb.lineasoft.com.br/api/v2/tables/mjr5qh58ezi0863/records?sort=name`,
      headers,
    })
  },
}
