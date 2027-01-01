using { dairy } from '../db/schema';

service DairyService {
  entity Products  as projection on dairy.Products;
  entity Customers as projection on dairy.Customers;
  entity Orders    as projection on dairy.Orders;
}
