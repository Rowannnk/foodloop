# FoodLoop

### A Surplus Food Donation Platform

FoodLoop is a web application that connects food businesses with charities and community organizations. It helps businesses share surplus food that is still safe to eat instead of throwing it away.

Restaurants, cafes, bakeries, and supermarkets can publish available food listings. Charities and community organizations can browse the listings and find food that they may need.

The main goal of FoodLoop is to reduce food waste and make it easier for surplus food to reach people who need it.

## Features

### Organization Management

- Create, view, update, and delete organizations.
- Support different organization types, including restaurants, cafes, bakeries, supermarkets, and charities.
- Organization owners can manage their own organizations.
- Administrators can manage all organizations.

### Food Listing Management

- Donors can publish surplus food listings.
- Add food details, categories, quantities, and pickup information.
- Edit and delete food listings.
- Track total and available quantities.
- Recipients can browse available food listings.

### User Roles and Access Control

| Role          | Description                                                                            |
| ------------- | -------------------------------------------------------------------------------------- |
| **ADMIN**     | Manages the platform and can access all organizations and food listings.               |
| **DONOR**     | Represents a food business and manages its own organizations and food listings.        |
| **RECIPIENT** | Represents a charity or community organization and can browse available food listings. |

Access to pages and actions is controlled based on the user's role and ownership.

## Technology Stack

| Technology   | Purpose                             |
| ------------ | ----------------------------------- |
| Laravel 13   | Backend framework                   |
| PHP          | Backend programming language        |
| React        | Frontend user interface             |
| TypeScript   | Frontend type safety                |
| Inertia.js   | Connects Laravel and React          |
| SQLite       | Database                            |
| Tailwind CSS | Styling                             |
| shadcn/ui    | UI components                       |
| Lucide React | Icons                               |
| Vite         | Frontend development and build tool |
| Pest         | Backend testing                     |

## Database Structure

The main application models include:

- **User** – Stores user accounts and roles.
- **Organization** – Stores donor businesses and recipient organizations.
- **FoodCategory** – Stores food categories.
- **FoodListing** – Stores surplus food information and available quantities.
- **Reservation** – Stores food reservation records.
- **Pickup** – Stores pickup confirmation records.

The application uses one-to-many relationships between users and organizations, organizations and food listings, food categories and food listings, and food listings and reservations.

## Installation and Setup

### Requirements

Make sure you have installed:

- PHP 8.3 or later
- Composer
- Node.js and npm
- SQLite

### 1. Clone the Repository

```bash
git clone https://github.com/Rowannnk/foodloop.git
cd foodloop
```
