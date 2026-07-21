from datetime import datetime, timedelta
import random

PRODUCTS = [
    {"id": "milk", "name": "Fresh Toned Milk", "brand": "Amul", "quantity": "500ml", "keywords": ["milk", "dairy"]},
    {"id": "bread", "name": "White Sandwich Bread", "brand": "Britannia", "quantity": "400g", "keywords": ["bread", "toast"]},
    {"id": "eggs", "name": "Farm Fresh Eggs", "brand": "BestEgg", "quantity": "6 pcs", "keywords": ["eggs", "egg"]},
    {"id": "coke", "name": "Coca-Cola", "brand": "Coca-Cola", "quantity": "750ml", "keywords": ["coke", "soda", "drink"]},
    {"id": "chips", "name": "Classic Salted Chips", "brand": "Lays", "quantity": "50g", "keywords": ["chips", "snack"]},
]

PLATFORMS = ["Blinkit", "Zepto", "Swiggy Instamart"]

# Simulation parameters
BASE_PRICES = {
    "milk": 28,
    "bread": 40,
    "eggs": 55,
    "coke": 45,
    "chips": 20
}

def generate_mock_history():
    """Generates price history for the last 24 hours."""
    history = {}
    now = datetime.now()
    
    for product in PRODUCTS:
        pid = product["id"]
        base = BASE_PRICES[pid]
        history[pid] = {}
        
        for platform in PLATFORMS:
            # Create a 24-hour price curve
            prices = []
            for hour in range(24):
                # Simple logic: higher prices in evening (17-21), lower in morning
                time_factor = 1.0
                h = (now - timedelta(hours=hour)).hour
                if 17 <= h <= 21:
                    time_factor = 1.15 # Surge pricing
                elif 6 <= h <= 10:
                    time_factor = 0.95 # Morning discount
                
                # Random noise
                noise = random.uniform(0.95, 1.05)
                
                price = int(base * time_factor * noise)
                prices.append({
                    "timestamp": (now - timedelta(hours=hour)).isoformat(),
                    "price": price,
                    "in_stock": random.choice([True, True, True, False]) # Mostly in stock
                })
            
            history[pid][platform] = prices[::-1] # Oldest to newest
            
    return history

# Global in-memory 'database'
PRICE_HISTORY = generate_mock_history()

def get_current_prices(product_id):
    if product_id not in PRICE_HISTORY:
        return None
        
    result = []
    for platform in PLATFORMS:
        latest = PRICE_HISTORY[product_id][platform][-1]
        result.append({
            "platform": platform,
            "price": latest["price"],
            "in_stock": latest["in_stock"],
            "last_updated": latest["timestamp"]
        })
    return result
