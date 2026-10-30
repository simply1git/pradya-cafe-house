---
name: cafe-system-architecture
description: Use this skill when designing, implementing, or modifying features for Pradya Cafe House, including menu items, order processing, table management, billing, and inventory tracking.
---

# Pradya Cafe House Domain Architecture

This skill defines the operational domain models and business workflows for Pradya Cafe House.

## Core Domain Models

### 1. Menu & Inventory
- **Category**: e.g., Hot Brews, Cold Brews, Artisanal Teas, Bakery & Pastries, Savory Snacks, Desserts.
- **Menu Item**:
  - `id`: Unique identifier (e.g., `item_espresso_01`)
  - `name`: Display name
  - `category`: Category reference
  - `price`: Unit price (base currency)
  - `taxRate`: Applicable tax percentage (e.g., 5% GST/VAT)
  - `isAvailable`: Current availability toggle
  - `preparationTimeMinutes`: Estimated preparation duration
  - `ingredients`: List of inventory items consumed per serving

### 2. Tables & Seating
- **Table**:
  - `tableNumber`: Numeric or alphanumeric identifier
  - `capacity`: Maximum seated guests
  - `status`: `AVAILABLE`, `OCCUPIED`, `RESERVED`, `MAINTENANCE`
  - `currentOrderId`: Associated active order ID if occupied

### 3. Order Processing Flow
1. **Order Creation**:
   - Order types: `DINE_IN`, `TAKEAWAY`, `ONLINE_DELIVERY`
   - Assign order to a table (for `DINE_IN`) or customer reference.
2. **Kitchen Order Ticket (KOT)**:
   - Generate KOT for the kitchen/barista station with item specifics and special instructions.
3. **Billing & Settlement**:
   - Subtotal = Sum(Item Price * Quantity)
   - Discount = Applied promo code or loyalty discount
   - Tax = Calculated per statutory rules
   - Total Amount = Subtotal - Discount + Tax + Service Charges (if any)
   - Payment Methods: Cash, Card, UPI, Digital Wallet
4. **Inventory Deduction**:
   - Automatically deduct recipe ingredients upon order confirmation.
   - Trigger low-stock alerts when inventory thresholds are breached.

