export type InventoryStatus='Available'|'Reserved'|'Sold'|'Draft';
export type VehicleStatus=InventoryStatus;
export type Vehicle={id:string;slug:string;manufacturer:string;model:string;generation?:string;year:number;price:number;mileage:number;fuel:string;transmission:string;engine:string;power:number;bodyType:string;color:string;vin?:string;inspection?:string;description:string;features:string[];preparation:string;status:VehicleStatus;published:boolean;images:string[];coverIndex:number;createdAt:string};
export type PartCondition='New'|'Used'|'Refurbished';
export type Part={id:string;slug:string;name:string;category:string;subcategory:string;price:number;condition:PartCondition;partBrand?:string;oemNumber?:string;partNumber?:string;donorVehicle?:string;compatibleMakes:string[];compatibleModels:string[];yearFrom?:number;yearTo?:number;side?:string;quantity:number;description:string;compatibilityNotes?:string;status:InventoryStatus;published:boolean;images:string[];coverIndex:number;createdAt:string};
export type Lead={id:string;vehicleId:string;customer:string;phone:string;email?:string;message:string;createdAt:string;status:'New'|'Contacted'|'Closed'};
