from datetime import datetime
import numpy as np

def analyze_buy_or_wait(product_id, price_history, current_prices):
    """
    Decides whether to BUY NOW or WAIT.
    
    Logic:
    1. Compare current average price vs 3-hour moving average.
    2. Check time-of-day trends (heuristic: evening surge vs morning calm).
    """
    
    # 1. Price Trend Analysis
    all_current_prices = [p['price'] for p in current_prices if p['in_stock']]
    if not all_current_prices:
        return {
            "decision": "WAIT",
            "confidence": "Low",
            "reason": "Product currently out of stock on all platforms."
        }
    
    avg_current = sum(all_current_prices) / len(all_current_prices)
    
    # Calculate simple moving average of the last 3 hours (approx 3 data points per platform)
    # Flatten history for all platforms
    recent_prices = []
    for platform, history in price_history[product_id].items():
        # Get last 3 entries
        recent = [h['price'] for h in history[-3:]]
        recent_prices.extend(recent)
        
    avg_recent = sum(recent_prices) / len(recent_prices) if recent_prices else avg_current
    
    # 2. Time of Day Analysis
    now = datetime.now()
    hour = now.hour
    
    # Heuristics
    is_evening_peak = 17 <= hour <= 21
    is_late_night = hour >= 22 or hour < 6
    
    decision = "BUY NOW"
    confidence = "Medium"
    reason = "Prices are stable."
    
    if avg_current < avg_recent * 0.98:
        decision = "BUY NOW"
        confidence = "High"
        reason = "Prices are currently lower than average."
    elif avg_current > avg_recent * 1.05:
        decision = "WAIT"
        confidence = "High"
        reason = "Prices are currently elevated. They typically drop in the next few hours."
    elif is_evening_peak:
         decision = "WAIT"
         confidence = "Medium"
         reason = "Evening demand often spikes prices. Consider waiting until later tonight."
    elif is_late_night:
        decision = "BUY NOW"
        confidence = "High"
        reason = "Off-peak hours usually offer the best availability and pricing."
        
    return {
        "decision": decision,
        "confidence": confidence,
        "reason": reason,
        "history_preview": [h['price'] for h in price_history[product_id]['Blinkit'][-5:]] # Simple preview
    }
