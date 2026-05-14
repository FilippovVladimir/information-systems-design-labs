/**
 * Демо-данные при первом запуске приложения.
 * После сохранения в localStorage этот массив можно править как «шаблон» для новых установок.
 */

import type { Incident } from '../types/incident'

export const seedIncidents: Incident[] = [
  {
    id: 'seed-1',
    title: 'Задержка трамваев на линии №4',
    type: 'Transport',
    priority: 'Medium',
    status: 'In Progress',
    district: 'Центральный',
    createdAt: '2026-05-12T08:30:00.000Z',
    description: 'Техническая остановка на участке от пл. Мира до ул. Садовой.',
  },
  {
    id: 'seed-2',
    title: 'Прорыв водопровода на ул. Лесной',
    type: 'Utilities',
    priority: 'Critical',
    status: 'New',
    district: 'Северный',
    createdAt: '2026-05-14T05:15:00.000Z',
    description: 'Затопление проезжей части, перекрыт движение в одну сторону.',
  },
  {
    id: 'seed-3',
    title: 'Неисправные светофоры на перекрёстке',
    type: 'Transport',
    priority: 'High',
    status: 'Resolved',
    district: 'Западный',
    createdAt: '2026-05-10T14:00:00.000Z',
    description: 'Ремонт завершён, движение восстановлено.',
  },
  {
    id: 'seed-4',
    title: 'Срабатывание датчиков дыма в ТЦ',
    type: 'Security',
    priority: 'High',
    status: 'New',
    district: 'Центральный',
    createdAt: '2026-05-14T11:45:00.000Z',
    description: 'Проверка помещений службой безопасности и МЧС.',
  },
  {
    id: 'seed-5',
    title: 'Отключение электроснабжения (плановые работы)',
    type: 'Utilities',
    priority: 'Low',
    status: 'Resolved',
    district: 'Восточный',
    createdAt: '2026-05-08T09:00:00.000Z',
    description: 'Работы выполнены в срок, потребители уведомлены заранее.',
  },
  {
    id: 'seed-6',
    title: 'Подозрительный предмет на станции метро',
    type: 'Security',
    priority: 'Critical',
    status: 'In Progress',
    district: 'Центральный',
    createdAt: '2026-05-14T07:20:00.000Z',
    description: 'Ограничен вход на станцию, на месте полиция и кинолог.',
  },
]
