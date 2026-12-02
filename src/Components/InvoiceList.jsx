import React from 'react'
import useFetchUrl from '../Hooks/useFetchUrl';


const InvoiceList = React.memo(function InvoiceList (){  
   
  const {loading, error, invoices} = useFetchUrl('https://dashboard.stripe.com/acct_1UhRoTL8nj8CTS2r/test/invoices/in_1UhcVaL8nj8CTS2r3Oom20yh/edit?customer=cus_Vj4e6C2tMZfr2l');

  if (loading) return <p>Loading...</p>
  if (error) return <p>{error}</p>


  return (
    <>
      <table>
        <thead>
          <tr>
            <th>Invoice #</th>
            <th>Date </th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {/* {invoices.map(invoice => (
            <tr key={invoice.id}>
              <td>{invoice.number}</td>
              <td>{new Date(invoice.date).toLocaleDateString()}</td>
              <td>${invoice.amount_due /100}</td>
              <td><button onClick={() => window.open(invoice.invoice_pdf)}>
                    Download PDF
                </button></td>
            </tr>
          ))} */}
        </tbody>

      </table>
    </>
  )
});

export default InvoiceList