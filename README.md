# Meals App

A practice project built with React Native and Expo. Browse meals by category and open a recipe to see its ingredients and cooking steps. Tap the star to add or remove a meal from your favorites. Open **Favorites** from the side menu to see your saved meals.

## What you'll practice

- **React Navigation.** A drawer lets users switch between Categories and Favorites. A native stack opens meal lists and recipe details, using `categoryId` and `mealId` as route parameters.
- **Redux Toolkit and React Redux.** Favorite meal IDs are stored in `state.favoriteMeals.ids`. Screens read them with `useSelector` and update them by dispatching `addFavorite` and `removeFavorite`.
- **React Native.** Reusable components render meal cards, lists, and recipe details.

Categories and recipes come from [data/dummy-data.js](data/dummy-data.js). Favorites are stored in memory and reset when the app restarts.

## Run locally

You'll need Node.js and npm. See the `engines` field in [package.json](package.json) for supported Node.js versions.

```bash
npm ci
npm start
```

To launch on a specific platform, use `npm run android` for an Android emulator or connected device, `npm run ios` for the iOS Simulator on macOS, or `npm run web` for a browser.

## Project structure

- [App.js](App.js) — navigation setup and Redux `Provider`.
- [screens/](screens/) — categories, meal lists, recipe details, and favorites.
- [components/](components/) — reusable UI components.
- [store/redux/](store/redux/) — Redux store and favorites slice.
