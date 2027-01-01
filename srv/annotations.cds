using { DairyService } from './dairy-service';

annotate DairyService.Orders with @odata.draft.enabled;
annotate DairyService.Products with @cds.odata.valuelist;
annotate DairyService.Customers with @cds.odata.valuelist;

annotate DairyService.Products with @UI.LineItem: [
  { Value: name }, { Value: unit }, { Value: price }, { Value: stock }
];

annotate DairyService.Orders with {
  customer @title: 'Customer' @Common.Text: customer.name @Common.TextArrangement: #TextOnly;
  product  @title: 'Product'  @Common.Text: product.name  @Common.TextArrangement: #TextOnly;
  quantity @title: 'Quantity';
};

annotate DairyService.Orders with @UI: {
  LineItem: [ { Value: customer_ID }, { Value: product_ID }, { Value: quantity } ],
  FieldGroup #Main: { Data: [ { Value: customer_ID }, { Value: product_ID }, { Value: quantity } ] },
  Facets: [ { $Type: 'UI.ReferenceFacet', Label: 'Order', Target: '@UI.FieldGroup#Main' } ]
};
