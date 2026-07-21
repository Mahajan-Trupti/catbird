export interface Product {
    id: string;
    name: string;
    brand: string;
    quantity: string;
}

export interface PlatformPrice {
    platform: string;
    price: number;
    in_stock: boolean;
    last_updated: string;
}

export interface Decision {
    decision: "BUY NOW" | "WAIT";
    confidence: "Low" | "Medium" | "High";
    reason: string;
    history_preview: number[];
}

export interface ProductDetailsData {
    product: Product;
    prices: PlatformPrice[];
    decision: Decision;
}
