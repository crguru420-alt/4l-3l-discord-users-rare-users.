/*
 * Script for the Username Marketplace website.
 *
 * This file defines the available product categories along with their
 * descriptions, prices and current stock levels. To adjust a price or
 * quantity, simply edit the corresponding value in the `products` array
 * below. Each entry consists of a category code, a human‑friendly
 * description, a numeric price (USD) and a stock count.
 *
 * The script populates the product table dynamically and binds the
 * appropriate Discord link to the purchase buttons and call‑to‑action.
 */

// Replace this with your actual Discord server invite link.
// Users will be directed to this Discord invite when clicking the checkout buttons
// or the call‑to‑action. Provide the full invite URL (including the channel if needed).
const discordLink = "https://discord.gg/EtP4Zbt4rQ";

// Product catalogue. Each entry represents a unique 4‑letter username along with its
// price and current stock level. Prices range from $5 to $10 depending on rarity.
// List of product entries. Each object defines the username, its price and
// how many are available (stock). To add more names, append another
// object to this array with the desired price and stock. Prices are
// rounded to two decimals and should fall between $5 and $10.
const products = [
  { username: 'apb4', price: 6.50, stock: 1 },
  { username: 'xuqg', price: 5.75, stock: 1 },
  { username: 'zdbv', price: 7.00, stock: 1 },
  { username: 'xqbu', price: 8.25, stock: 1 },
  { username: 'kbyb', price: 7.50, stock: 1 },
  { username: 'cqup', price: 6.25, stock: 1 },
  { username: 'oqhc', price: 9.00, stock: 1 },
  { username: 'zprw', price: 8.75, stock: 1 },
  { username: 'srsk', price: 9.50, stock: 1 },
  { username: 'unxr', price: 10.00, stock: 1 },
  { username: 'jnqd', price: 7.25, stock: 1 },
  // Newly added usernames
  { username: 'ammv', price: 6.50, stock: 1 },
  { username: 'at0t', price: 6.00, stock: 1 },
  { username: 'gmwv', price: 7.25, stock: 1 },
  { username: 'tcia', price: 5.75, stock: 1 },
  // New stock additions requested by the user. Prices reflect
  // relative rarity: 3‑letter names (with punctuation) are more expensive.
  { username: 'eanr', price: 7.50, stock: 1 },
  { username: 'pdrn', price: 6.75, stock: 1 },
  { username: 'ct_x', price: 7.25, stock: 1 },
  { username: 'jmgs', price: 6.75, stock: 1 },
  { username: 'kwhz', price: 8.00, stock: 1 },
  { username: 'idft', price: 6.50, stock: 1 },
  { username: 'y.dh', price: 9.50, stock: 1 },
  { username: 'xe.i', price: 9.75, stock: 1 }
];

/**
 * Renders the product table using the global `products` array.
 */
function renderProducts() {
  const tbody = document.querySelector('#product-table tbody');
  if (!tbody) return;
  tbody.innerHTML = '';
  products.forEach((item) => {
    const row = document.createElement('tr');
    // Build each cell for username products (no use‑case column)
    row.innerHTML = `
      <td>${item.username}</td>
      <td>$${item.price.toFixed(2)}</td>
      <td>${item.stock}</td>
      <td><a href="${discordLink}" class="btn" target="_blank" rel="noopener noreferrer">Purchase</a></td>
    `;
    tbody.appendChild(row);
  });
}

/**
 * Assigns the Discord link to the call‑to‑action anchor and updates the
 * copyright year.
 */
function init() {
  // Set Discord link on CTA
  const ctaLink = document.getElementById('discord-link');
  if (ctaLink) {
    ctaLink.href = discordLink;
  }
  // Populate the current year in the footer
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
  // Render the product table
  renderProducts();
}

// Initialise after DOM content is fully loaded
document.addEventListener('DOMContentLoaded', init);