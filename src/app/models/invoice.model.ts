import { InvoiceItem } from "./invoice-item.model";
export class Invoice {
    billNo:string='';
    customerName: string='';
    customerMobile: string='';
    totalAmount: number=0;
    totalcost:number=0;
    totalgst:number=0;
    totalcgst:number=0;
    totalsgst:number=0;
    invoiceDate='';
    items: InvoiceItem[]=[];    
}
