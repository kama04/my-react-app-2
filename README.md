# my-react-app

A small frontend application built with React (Vite) that demonstrates a product list and a simple counter inside each product card.

## Short description

- The project uses React + Vite and Bootstrap for quick styling.
- `src/App.jsx` renders the header and a grid of product cards.
- Each card (`Card`) contains a counter component (`Counter`) that displays price and quantity.

## Project structure (important files)

- `index.html` — entry HTML file
- `src/main.jsx` — React bootstrapping and global styles
- `src/App.jsx` — main application component
- `src/components/Header.jsx` — header component
- `src/components/Card.jsx` — product card component
- `src/components/Counter.jsx` — local counter inside the card

## Components: which are stateful and which are stateless

- `Header.jsx` — stateless: a pure presentational component that accepts `name` via props and renders markup; it does not use local state or hooks.
- `Card.jsx` — stateless (compositional): it does not hold state itself — it accepts `title`/`price` and renders `Counter`.
- `Counter.jsx` — stateful: uses `useState` to keep local `count` state and provides buttons to change it.
- `App.jsx` — stateless in the current implementation: it only defines a local `products` array (no `useState` is used). If you add cart logic or aggregation, `App` can become stateful and hold shared state.

## Recommendations

- If you need to calculate total quantity or sum across all products — lift the state up to `App.jsx` or use a context/custom hook. Then `Counter` would become a controlled (stateless) component and state management would be centralized.
- To notify a parent about changes, add an `onChange` (or similar) callback prop to `Counter` and call it when the count changes.
- Bootstrap setup: import `import 'bootstrap/dist/css/bootstrap.min.css'` in `src/main.jsx` (and optionally the JS bundle if needed).

## How to run

In PowerShell (Windows):

```powershell
npm install
npm run dev
```

If you want, I can automatically:
- lift counters' state into `App` and show the total in `Header`;
- or add a controlled version of `Counter` (`CounterControlled.jsx`) and an example of using it.

# my-react-app

Небольшое фронтенд-приложение на React (Vite) для демонстрации списка товаров и простого счётчика в карточке товара.

## Краткое описание

- Проект использует React + Vite и Bootstrap для быстрой верстки.
- В `src/App.jsx` рендерится заголовок и сетка карточек товаров.
- Каждая карточка (`Card`) содержит компонент счётчика (`Counter`), который показывает цену и количество.

## Файловая структура (важные файлы)

- `index.html` — точка входа
- `src/main.jsx` — подключение React и стилей
- `src/App.jsx` — главный компонент приложения
- `src/components/Header.jsx` — заголовок
- `src/components/Card.jsx` — карточка товара
- `src/components/Counter.jsx` — локальный счётчик в карточке

## Компоненты: какие stateful, какие stateless

- `Header.jsx` — stateless: чистый presentational-компонент, принимает `name` через пропсы и рендерит разметку, не использует локальное состояние или хуки.
- `Card.jsx` — stateless (композиционный): сам по себе не хранит состояние — принимает `title`/`price` и рендерит `Counter`.
- `Counter.jsx` — stateful: использует `useState` для локального состояния `count` и имеет кнопки для изменения этого состояния.
- `App.jsx` — в текущей реализации stateless: содержит только локальный массив `products` (в коде не используется `useState`). При добавлении логики корзины или суммирования `App` может стать stateful и держать общее состояние.

## Рекомендации

- Если нужно подсчитывать общее количество или сумму по всем товарам — вынесите состояние вверх (lift state) в `App.jsx` или в отдельный контекст/хук. Тогда `Counter` станет контролируемым компонентом (stateless), а управление будет в одном месте.
- Для уведомления родителя об изменениях добавьте `onChange` или похожий callback в `Counter`.
- Подключение Bootstrap: в `src/main.jsx` импортируйте `import 'bootstrap/dist/css/bootstrap.min.css'` (JS-бандл — при необходимости).

## Как запустить


```powershell
npm install
npm run dev


