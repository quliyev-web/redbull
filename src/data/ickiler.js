// Bütün içkilər bir yerdə. Həm yan menyudakı slayder, həm də səhifələr buradan oxuyur.
// "to" = içkinin səhifəsinin ünvanı (App.jsx-dəki Route ilə eyni olmalıdır).

const ickiler = [
  {
    id: 1,
    title: 'Energy Drink',
    to: '/ickiler/klassik',
    img: 'https://www.redbull.com/energydrink/v1/resources/storyblok/images/f/287059/528x1348/984132afdf/az_ed_250ml_energy-drink_country_rgb__cold_closed_front_com_full.png/m/310x0',
    text: 'Klassik Red Bull Enerji İçkisi.',
  },
  {
    id: 2,
    title: 'Sugarfree',
    to: '/ickiler/sekersiz',
    img: 'https://www.redbull.com/energydrink/v1/resources/storyblok/images/f/287059/528x1348/c6d9b624fd/az_sf_250ml_sugarfree_country_rgb__cold_closed_front_com_full.png/m/750x0',
    text: 'Şəkərsiz Red Bull.',
  },
  {
    id: 3,
    title: 'Blue Edition',
    to: '/ickiler/cesidler/blue',
    img: 'https://www.redbull.com/energydrink/v1/resources/storyblok/images/f/287059/528x1348/88aaa5f928/az_jb_250ml_ac_the-blue-edition_country_rgb_packrq-4253_cold_closed_front_com_full.png/m/750x0',
    text: 'Albalı və meşə meyvələri dadı.',
    edition: true,
  },
  {
    id: 4,
    title: 'Apricot Edition',
    to: '/ickiler/cesidler/apricot',
    img: 'https://www.redbull.com/energydrink/v1/resources/storyblok/images/f/287059/528x1348/5d86909884/az_as_250ml_ac_the-apricot-edition_country_rgb_packrq-4264_cold_closed_front_com_full.png/m/750x0',
    text: 'Ərik və çiyələk dadı.',
    edition: true,
  },
  {
    id: 5,
    title: 'Yellow Edition',
    to: '/ickiler/cesidler/yellow',
    img: 'https://www.redbull.com/energydrink/v1/resources/storyblok/images/f/287059/528x1348/4d1d9e304d/az_yl_250ml_the-yellow-edition_country_rgb_do242905_cold_closed_front_com_full.png/m/750x0',
    text: 'Tropik meyvələr dadı.',
    edition: true,
  },
]

export default ickiler
