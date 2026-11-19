import { lazy } from 'react';

export const loadExecutivePresentationView = () =>
  import('./ExecutivePresentationView').then((module) => ({
    default: module.ExecutivePresentationView
  }));

export const LazyExecutivePresentationView = lazy(loadExecutivePresentationView);
