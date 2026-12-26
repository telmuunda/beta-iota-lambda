import { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import type { Topic } from '../lib/i18n';

export interface SimInfo {
  id: string;
  topic: Topic;
  title: { en: string; mn: string };
  blurb: { en: string; mn: string };
  Component: LazyExoticComponent<ComponentType>;
}

export const sims: SimInfo[] = [
  {
    id: 'projectile',
    topic: 'mechanics',
    title: { en: 'Projectile with air resistance', mn: 'Агаарын эсэргүүцэлтэй шидэлт' },
    blurb: {
      en: 'Why 45° stops being the best angle, and the parabola no trajectory can cross.',
      mn: 'Яагаад 45° хамгийн сайн өнцөг байхаа болидог, ямар ч траектори давж гарахгүй парабол.',
    },
    Component: lazy(() => import('./ProjectileSim')),
  },
  {
    id: 'pendulum',
    topic: 'oscillations',
    title: { en: 'The pendulum at large amplitude', mn: 'Их далайцтай дүүжин' },
    blurb: {
      en: 'Where sin θ ≈ θ breaks down, and how much the period grows.',
      mn: 'sin θ ≈ θ хаана эвдэрдэг, үе хэр их өсдөг вэ.',
    },
    Component: lazy(() => import('./PendulumSim')),
  },
  {
    id: 'orbit',
    topic: 'gravitation',
    title: { en: 'Orbits and Kepler’s laws', mn: 'Тойрог зам ба Кеплерийн хуулиуд' },
    blurb: {
      en: 'One launch speed decides circle, ellipse, parabola or hyperbola.',
      mn: 'Ганц анхны хурд тойрог, эллипс, парабол эсвэл гиперболыг шийддэг.',
    },
    Component: lazy(() => import('./OrbitSim')),
  },
  {
    id: 'crossed-fields',
    topic: 'electromagnetism',
    title: { en: 'A charge in crossed fields', mn: 'Огтлолцсон орон дахь цэнэг' },
    blurb: {
      en: 'Push a proton up and it drifts sideways: the cycloid, and the frame where it is just a circle.',
      mn: 'Протоныг дээш түлхэхэд хажуу тийш зөөгдөнө: циклоид, мөн түүнийг энгийн тойрог болгодог тооллын систем.',
    },
    Component: lazy(() => import('./CrossedFieldsSim')),
  },
  {
    id: 'gas',
    topic: 'thermo',
    title: { en: 'A gas finds its temperature', mn: 'Хий температураа олох нь' },
    blurb: {
      en: 'Collisions alone turn equal speeds into Maxwell’s distribution and share the energy out fairly.',
      mn: 'Зөвхөн мөргөлтүүд ижил хурдыг Максвеллийн тархалт болгож, энергийг тэнцүү хуваана.',
    },
    Component: lazy(() => import('./GasSim')),
  },
  {
    id: 'interference',
    topic: 'optics',
    title: { en: 'Interference from N slits', mn: 'N ангархайн интерференц' },
    blurb: {
      en: 'From two slits to a grating, with the phasors that explain every bright and dark line.',
      mn: 'Хоёр ангархайгаас дифракцийн тор хүртэл, гэгээтэй харанхуй зурвас бүрийг тайлбарлах фазоруудтай нь.',
    },
    Component: lazy(() => import('./InterferenceSim')),
  },
];

export const simById = (id?: string) => sims.find((s) => s.id === id);
