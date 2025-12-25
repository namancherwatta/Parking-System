import {VehicleType } from "./enum";

export class Vehicle {
  constructor(
    public vehicleNumber: string,
    public type: VehicleType
  ) {}
}
