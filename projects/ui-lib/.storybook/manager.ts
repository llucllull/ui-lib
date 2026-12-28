import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'UI Kit · @lluc_llull/ui-lib',
    brandUrl: 'https://llucllull.dev',
    brandImage: '/assets/storybook/mark-dark.svg',
    brandTarget: '_blank',
  }),
});
