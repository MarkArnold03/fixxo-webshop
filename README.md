# Fixxo Webshop

An e-commerce front end built in React during my .NET developer programme at KYH (2023).

![Fixxo start page](docs/screenshot.png)

Live demo: [markarnold03.github.io/fixxo-webshop](https://markarnold03.github.io/fixxo-webshop) _(link goes live after the first deploy)_

## Tech stack

- React 18 (Create React App)
- React Router 6
- React Context for product state
- SCSS with variables, mixins and one partial per component
- Bootstrap 5 and Font Awesome (from CDN)

## Features

- Start page with a hero banner, featured products, an offer section, and new and popular product lists
- Product cards showing category, name, star rating and price
- Products page listing the full catalogue
- Contact page with an embedded Google Map and a contact form that validates name, email and comment as you type, then posts to an API
- Header with a menu toggle for small screens
- Products are fetched from a REST API by category (featured, new, popular, all)

## About the product data

The app was built against a course API (`kyh-net22.azurewebsites.net`) that is no longer online. If the API can't be reached, the app falls back to local sample products in `src/data/products.js`. Their names match the product images; categories, prices and ratings are placeholders. The contact form still posts to the old API, so it won't submit successfully.

## Run locally

Tested with Node.js 22.

```bash
git clone https://github.com/markarnold03/fixxo-webshop.git
cd fixxo-webshop
npm install
npm start
```

The app opens at http://localhost:3000/fixxo-webshop.

## Deploy

```bash
npm run deploy
```

This builds the app and publishes the `build` folder to the `gh-pages` branch.
