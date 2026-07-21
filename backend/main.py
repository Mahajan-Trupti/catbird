from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
    
from .data import PRODUCTS, get_current_prices, PRICE_HISTORY
from .logic import analyze_buy_or_wait

app = FastAPI(title="Catbird API")

# CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Catbird API is running"}

@app.get("/search")
def search_products(q: str):
    """
    Search for products by name or keywords.
    """
    q = q.lower()
    results = []
    for p in PRODUCTS:
        if q in p["name"].lower() or q in p["id"] or any(k in q for k in p["keywords"]):
            # Get current price overview (lowest price)
            prices = get_current_prices(p["id"])
            min_price = min([x['price'] for x in prices]) if prices else 0
            
            results.append({
                **p,
                "min_price": min_price
            })
            
    return {"results": results}

@app.get("/products/{product_id}")
def get_product_details(product_id: str):
    """
    Get full product details, prices across platforms, and the Decision.
    """
    product = next((p for p in PRODUCTS if p["id"] == product_id), None)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
        
    current_prices = get_current_prices(product_id)
    decision_data = analyze_buy_or_wait(product_id, PRICE_HISTORY, current_prices)
    
    return {
        "product": product,
        "prices": current_prices,
        "decision": decision_data
    }
