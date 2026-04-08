const drivers = new Map();
const deliveries = new Map();
export const store = {
    createDriver(driver) {
        drivers.set(driver.id, driver);
        return driver;
    },
    listDrivers() {
        return Array.from(drivers.values());
    },
    getDriverById(id) {
        return drivers.get(id);
    },
    updateDriverStatus(id, status) {
        const current = drivers.get(id);
        if (!current) {
            return undefined;
        }
        const updated = { ...current, status };
        drivers.set(id, updated);
        return updated;
    },
    upsertDelivery(delivery) {
        deliveries.set(delivery.id, delivery);
        return delivery;
    },
    getDeliveryById(id) {
        return deliveries.get(id);
    },
    listDeliveriesByDriver(driverId) {
        return Array.from(deliveries.values())
            .filter((delivery) => delivery.driverId === driverId)
            .sort((a, b) => (a.routeOrder ?? Number.MAX_SAFE_INTEGER) - (b.routeOrder ?? Number.MAX_SAFE_INTEGER));
    },
    listDeliveries() {
        return Array.from(deliveries.values());
    },
};
