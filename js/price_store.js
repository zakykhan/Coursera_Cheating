class PriceStore {
    constructor() {
        this.priceMap = {};
    }

    get(courseId) {
        return this.priceMap[courseId];
    }

    set(courseId, price) {
        this.priceMap[courseId] = price;
    }
}