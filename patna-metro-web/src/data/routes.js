export const routes = [
  { from: 'danapur-cantonment', to: 'saguna-more', distance: 1.3, time: 2.6, line: 'Blue Line' },
  { from: 'saguna-more', to: 'rps-more', distance: 1.3, time: 2.6, line: 'Blue Line' },
  { from: 'rps-more', to: 'patliputra', distance: 1.3, time: 2.6, line: 'Blue Line' },
  { from: 'patliputra', to: 'rukanpura', distance: 1.3, time: 2.6, line: 'Blue Line' },
  { from: 'rukanpura', to: 'raja-bazar', distance: 1.3, time: 2.6, line: 'Blue Line' },
  { from: 'raja-bazar', to: 'patna-zoo', distance: 1.3, time: 2.6, line: 'Blue Line' },
  { from: 'patna-zoo', to: 'vikas-bhawan', distance: 1.3, time: 2.6, line: 'Blue Line' },
  { from: 'vikas-bhawan', to: 'vidyut-bhawan', distance: 1.3, time: 2.6, line: 'Blue Line' },
  { from: 'vidyut-bhawan', to: 'akashvani', distance: 1.3, time: 2.6, line: 'Blue Line' },
  { from: 'akashvani', to: 'patna-junction', distance: 1.3, time: 2.6, line: 'Blue Line' },
  { from: 'patna-junction', to: 'mithapur', distance: 1.3, time: 2.6, line: 'Blue Line' },
  { from: 'mithapur', to: 'ramkrishna-nagar', distance: 1.3, time: 2.6, line: 'Blue Line' },
  { from: 'ramkrishna-nagar', to: 'jaganpur', distance: 1.3, time: 2.6, line: 'Blue Line' },
  { from: 'jaganpur', to: 'khemni-chak', distance: 1.3, time: 2.6, line: 'Blue Line' },

  { from: 'patna-junction', to: 'gandhi-maidan', distance: 1.3, time: 2.6, line: 'Orange Line' },
  { from: 'gandhi-maidan', to: 'pmch', distance: 1.3, time: 2.6, line: 'Orange Line' },
  { from: 'pmch', to: 'patna-university', distance: 1.3, time: 2.6, line: 'Orange Line' },
  { from: 'patna-university', to: 'moin-ul-haq-stadium', distance: 1.3, time: 2.6, line: 'Orange Line' },
  { from: 'moin-ul-haq-stadium', to: 'rajendra-nagar', distance: 1.3, time: 2.6, line: 'Orange Line' },
  { from: 'rajendra-nagar', to: 'malahi-pakri', distance: 1.3, time: 2.6, line: 'Orange Line' },
  { from: 'malahi-pakri', to: 'khemni-chak', distance: 1.3, time: 2.6, line: 'Orange Line' },
  { from: 'khemni-chak', to: 'bhoothnath', distance: 1.3, time: 2.6, line: 'Orange Line' },
  { from: 'bhoothnath', to: 'zero-mile', distance: 1.3, time: 2.6, line: 'Orange Line' },
  { from: 'zero-mile', to: 'new-isbt', distance: 1.3, time: 2.6, line: 'Orange Line' },
]

export const routeMap = new Map()

routes.forEach((route) => {
  if (!routeMap.has(route.from)) routeMap.set(route.from, [])
  if (!routeMap.has(route.to)) routeMap.set(route.to, [])

  routeMap.get(route.from).push({ ...route, from: route.from, to: route.to })
  routeMap.get(route.to).push({ ...route, from: route.to, to: route.from })
})
