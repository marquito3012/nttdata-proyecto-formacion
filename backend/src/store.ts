import { Driver, DriverStatus, Delivery } from "./models.js";

const drivers = new Map<string, Driver>();
const deliveries = new Map<string, Delivery>();

export const store = {
  createDriver(driver: Driver): Driver {
    drivers.set(driver.id, driver);
    return driver;
  },

  listDrivers(): Driver[] {
    return Array.from(drivers.values());
  },

  getDriverById(id: string): Driver | undefined {
    return drivers.get(id);
  },

  updateDriverStatus(id: string, status: DriverStatus): Driver | undefined {
    const current = drivers.get(id);
    if (!current) {
      return undefined;
    }

    const updated: Driver = { ...current, status };
    drivers.set(id, updated);
    return updated;
  },

  upsertDelivery(delivery: Delivery): Delivery {
    deliveries.set(delivery.id, delivery);
    return delivery;
  },

  getDeliveryById(id: string): Delivery | undefined {
    return deliveries.get(id);
  },

  listDeliveriesByDriver(driverId: string): Delivery[] {
    return Array.from(deliveries.values())
      .filter((delivery) => delivery.driverId === driverId)
      .sort((a, b) => (a.routeOrder ?? Number.MAX_SAFE_INTEGER) - (b.routeOrder ?? Number.MAX_SAFE_INTEGER));
  },

  listDeliveries(): Delivery[] {
    return Array.from(deliveries.values());
  },
};
