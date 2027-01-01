namespace dairy;
using { cuid, managed } from '@sap/cds/common';

entity Products : cuid, managed {
  name  : String(100);
  unit  : String(10);
  price : Decimal(9,2);
  stock : Integer;
}

entity Customers : cuid, managed {
  name  : String(100);
  phone : String(20);
}

entity Orders : cuid, managed {
  customer : Association to Customers;
  product  : Association to Products;
  quantity : Integer;
}
