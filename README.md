# Keurig Coffee Maker Store

Keurig is a responsive storefront concept for exploring coffee makers. The home
page introduces the collection, highlights featured products, and lets visitors
add items to a shopping cart. Visitors can also open the cart and use the sign-in
or account-creation pages.

## Why I made it

I made this site to practice building a complete front-end shopping experience
while learning to organize JavaScript with the Model-View-Controller (MVC)
pattern. It brings together product data, interactive pages, navigation, and
saved cart state in one project. I also wanted the storefront to feel welcoming
and easy to browse, like a place where someone could find a coffee maker for
their daily routine.

## What you can do

- Browse ten sample coffee makers and view their categories and prices.
- Add products to the cart, remove them, or empty the cart.
- Keep cart contents in the browser with `localStorage`.
- Navigate between the home, cart, sign-in, and registration pages.
- Use Firebase Email/Password Authentication after configuring a Firebase
  project.

This is a front-end demonstration, not a live store. Checkout and payment
processing are not implemented. Product information and illustrations are
sample storefront content.

## Built with

- HTML and CSS (with Sass source files)
- JavaScript ES modules
- JSON product data
- Firebase Authentication
- Browser `localStorage`

## Run locally

The site uses JavaScript modules and fetches product data, so serve it over
HTTP rather than opening `index.html` directly.

1. Open the project folder in Visual Studio Code.
2. Start a local server with the Live Server extension.
3. Open the served `index.html` in your browser.

The storefront and cart work without Firebase configuration. Account features
require the setup below.

## Configure Firebase Authentication

1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Add a Web App to the Firebase project.
3. Enable **Email/Password** under **Authentication → Sign-in method**.
4. Add the web app configuration values to `js/firebase-config.js`, replacing
   the `YOUR_...` placeholders.
5. Reload the site through the local server and try creating an account or
   signing in.

## Project structure

```text
├── index.html
├── data/
│   └── products.json
├── images/
├── js/
│   ├── app.js
│   ├── models/
│   ├── views/
│   └── controllers/
├── scss/
└── css/
```

Models manage product, cart, and authentication data. Views render the page
content, and controllers connect user actions to the models and views. The
application injects the selected view into the `#app` element and uses the URL
hash to navigate between pages.
WEB 4
https://in-info-web4.luddy.indianapolis.iu.edu/~aadesaki/n315/Final-n315/#home
