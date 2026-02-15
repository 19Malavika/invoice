import React, { useState } from "react";

export default function InvoiceForm() {
  const [items, setItems] = useState([{ description: "", quantity: 1, price: 0 }]);

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const addItem = () => {
    setItems([...items, { description: "", quantity: 1, price: 0 }]);
  };

  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0);

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white shadow-lg rounded-lg">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div className="border border-dashed border-gray-400 p-8 w-40 h-40 flex items-center justify-center text-gray-500">
          + Add Your Logo
        </div>
        <div className="text-right mt-4 md:mt-0">
          <h1 className="text-3xl font-bold">INVOICE</h1>
          <div className="flex items-center mt-2">
            <span className="mr-2">#</span>
            <input
              type="number"
              className="border rounded px-2 py-1 w-20"
              defaultValue={1}
            />
          </div>
        </div>
      </div>

      {/* From / Bill To / Ship To */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <input placeholder="Who is this from?" className="border rounded px-3 py-2 w-full" />
        <div className="grid grid-cols-2 gap-2">
          <input placeholder="Date" type="date" className="border rounded px-3 py-2" />
          <input placeholder="Payment Terms" className="border rounded px-3 py-2" />
          <input placeholder="Due Date" type="date" className="border rounded px-3 py-2" />
          <input placeholder="PO Number" className="border rounded px-3 py-2" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <input placeholder="Bill To" className="border rounded px-3 py-2 w-full" />
        <input placeholder="Ship To" className="border rounded px-3 py-2 w-full" />
      </div>

      {/* Items Table */}
      <div className="overflow-x-auto mb-4">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-900 text-white">
              <th className="p-2 text-left">Item</th>
              <th className="p-2 text-left">Quantity</th>
              <th className="p-2 text-left">Price</th>
              <th className="p-2 text-left">Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="p-2">
                  <input
                    type="text"
                    placeholder="Description of item/service..."
                    value={item.description}
                    onChange={(e) => handleItemChange(index, "description", e.target.value)}
                    className="border rounded px-2 py-1 w-full"
                  />
                </td>
                <td className="p-2">
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => handleItemChange(index, "quantity", parseInt(e.target.value))}
                    className="border rounded px-2 py-1 w-20"
                  />
                </td>
                <td className="p-2">
                  <input
                    type="number"
                    value={item.price}
                    onChange={(e) => handleItemChange(index, "price", parseFloat(e.target.value))}
                    className="border rounded px-2 py-1 w-28"
                  />
                </td>
                <td className="p-2">${(item.quantity * item.price).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Item Button */}
      <button
        onClick={addItem}
        className="border border-green-500 text-green-500 px-4 py-2 rounded hover:bg-green-50"
      >
        + Line Item
      </button>

      {/* Totals */}
      <div className="mt-6 flex flex-col items-end">
        <div className="flex justify-between w-64">
          <span>Subtotal:</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between w-64 font-bold mt-2">
          <span>Total:</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
