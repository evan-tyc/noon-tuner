export const INITIAL_PARAMS = {
  inertia: 50,
  lipid: 66,
  budget: 50,
}

export const SLIDER_CONFIGS = [
  {
    key: 'inertia',
    indexLabel: '01',
    title: '想走多遠',
    watermark: 'DISTANCE',
    presets: [
      { label: '願意散步', value: 15 },
      { label: '附近就好', value: 50 },
      { label: '足不出戶', value: 90 },
    ],
  },
  {
    key: 'lipid',
    indexLabel: '02',
    title: '想吃多罪惡',
    watermark: 'CRAVING',
    presets: [
      { label: '清淡贖罪', value: 15 },
      { label: '家常均衡', value: 50 },
      { label: '爆卡放縱', value: 90 },
    ],
  },
  {
    key: 'budget',
    indexLabel: '03',
    title: '荷包防線',
    watermark: 'BUDGET',
    presets: [
      { label: '銅板求生', value: 15 },
      { label: '百元合理', value: 50 },
      { label: '發薪放縱', value: 90 },
    ],
  },
]
