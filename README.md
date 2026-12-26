# Blossom E-commerce Frontend

The web application of an online shop. People can find products, fill a cart, place orders and see their old orders.

It uses React 19, TypeScript, Vite, Tailwind CSS 4, React Router and React Hook Form.

The API is in another repository: [blossom-ecommerce-backend](https://github.com/whymvm/blossom-ecommerce-backend).

## Contents

- [Screens](#screens)
- [Run it on your computer](#run-it-on-your-computer)
- [Add the first products](#add-the-first-products)
- [Commands](#commands)
- [Tests](#tests)
- [Project structure](#project-structure)
- [Design decisions](#design-decisions)
- [Challenges](#challenges)
- [Known limits](#known-limits)
- [Credits](#credits)

## Screens

| Path | What it shows | Who can open it |
| --- | --- | --- |
| `/products` | The products, with filters for name, category and price | Everyone |
| `/products/:id` | One product | Everyone |
| `/cart` | The cart. You must sign in to place the order. | Everyone |
| `/sign-up` | The form to create an account | Users who are not signed in |
| `/sign-in` | The form to sign in | Users who are not signed in |
| `/orders` | Your orders, the newest first | Signed-in users |
| `/admin/products` | The products, with buttons to add, edit and delete | Admins |

All the screens work on a phone and on a computer.

## Run it on your computer

You need:

- Node.js 22.22.2 or later
- The backend, running at `http://localhost:8080`. Its [README](https://github.com/whymvm/blossom-ecommerce-backend#readme) explains how to start it.

**1. Get the code**

```bash
git clone https://github.com/whymvm/blossom-ecommerce-frontend.git
cd blossom-ecommerce-frontend
```

**2. Install the packages**

```bash
npm ci
```

**3. Start the application**

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

You do not need a settings file. In development, Vite sends all the `/api` calls to `http://localhost:8080`. You can change this address in `vite.config.ts`.

## Add the first products

A new database has no products. To add some:

1. Create the first admin. The [README of the backend](https://github.com/whymvm/blossom-ecommerce-backend#create-the-first-admin) explains how.
2. Sign in with the admin and click **Admin** in the header.
3. Click **Add product** and fill in the form.

The image is optional. This project has some photos that you can use. For example, write `/images/products/desk-lamp.webp` in the image field. All the photos are in `public/images/products`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the application for development |
| `npm test` | Runs the tests, and runs them again when a file changes |
| `npm run test:coverage` | Runs the tests one time and shows the coverage |
| `npm run lint` | Checks the code with ESLint |
| `npm run build` | Checks the types and creates the production files in `dist` |
| `npm run preview` | Shows the production files on your computer. Run `npm run build` first. |

## Tests

The tests use Vitest and React Testing Library. They use the screens like a person does: they write in the inputs, click the buttons and read the page.

The tests use a fake API, so you do not need the backend to run them.

```bash
npm run test:coverage
```

## Project structure

The code is in `src`:

| Folder | What is inside |
| --- | --- |
| `app` | The routes and the screens. They connect the features. |
| `features` | One folder for each topic: `auth`, `products`, `cart` and `orders` |
| `components` | The shared components, from small to big: `atoms`, `molecules`, `organisms` and `templates` |
| `hooks`, `lib`, `utils` | Shared code, for example the API client |
| `testing` | Help for the tests, for example the fake API |

The imports go in one direction: shared code, then `features`, then `app`. A feature cannot import another feature. ESLint checks these rules.

The structure comes from [bulletproof-react](https://github.com/alan2207/bulletproof-react), and the components follow [atomic design](https://atomicdesign.bradfrost.com/).

To see the shared components on one page, run `npm run dev` and open [http://localhost:5173/design-system.html](http://localhost:5173/design-system.html).

## Design decisions

**Context API, not Redux.** Only two things are shared by many screens: the session and the cart. React Context with `useState` and `useReducer` is enough for them, and it needs no extra package.

**Wrong states do not compile.** A page is `loading`, `error` or `success`, never two at the same time. TypeScript checks that the code shows each case.

**The filters are in the URL.** They stay after a refresh, and you can share the link of a search.

**The token is in `sessionStorage`.** The user stays signed in after a refresh. When the tab closes, the token goes away. The browser code can still read it, so the token works only for 1 hour.

**The cart is in `localStorage`.** It is still there the next day. It keeps only the product ids and the quantities. The prices and the stock always come from the API, so they are never old.

**One function calls the API.** It uses `fetch` and is in `src/lib/apiClient.ts`. It adds the token when it is necessary, and all errors have the same format.

**The application checks the data from the API.** TypeScript checks only our own code. If the data is not correct, the user sees a clear error and not a broken page.

**The forms use the same rules as the API.** The user sees a problem before the form is sent. If the API finds another problem, the message shows next to the field.

**The API protects the admin actions.** The application hides the admin pages from customers, but this is only for comfort. The API checks the role in each request.

## Challenges

**Do not create the same order twice.** The connection can fail after the API saves the order. The user sees an error and tries again. So each order has a key, saved with the cart. A new try sends the same key, also after a refresh, and the API returns the first order. When the cart changes, the next order gets a new key.

**The stock can change while the user shops.** Another person can buy the last unit. In this case, the API does not accept the order. The application shows a clear message and loads the products again, with the new stock.

**The token can end at any moment.** The application signs the user out when the time is over, or when the API does not accept the token. The cart is not lost.

**A user can fill the cart before they sign in.** When they want to place the order, they go to sign in and then come back to the same cart.

## Known limits

- When an admin saves a product, the form sends all its data, also the stock. If a customer buys the product while the form is open, the admin can save an old stock number. The fix needs a change in the API.
- Two open tabs do not share the changes of the cart until you refresh the page.
- There is no payment, so new orders stay as pending.

## Credits

- The photos are from [Unsplash](https://unsplash.com). The authors are in [CREDITS.md](public/images/CREDITS.md).
- Some components come from [Catalyst](https://tailwindcss.com/plus/ui-kit), changed for this shop.
- The font is [Outfit](https://fonts.google.com/specimen/Outfit).
